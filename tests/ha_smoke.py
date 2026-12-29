"""Exercise the actual HA config flow, HTTP server and authenticated WS API."""

import asyncio
import base64
import json
from datetime import datetime, timedelta, timezone
from pathlib import Path
import shutil
from tempfile import TemporaryDirectory

from aiohttp import ClientSession, WSMsgType
from homeassistant import bootstrap, loader
from homeassistant.auth.const import GROUP_ID_USER
from homeassistant.core import HomeAssistant
from homeassistant.helpers.recorder import get_instance

DOMAIN = "headache_insights"
ROOT = Path(__file__).resolve().parents[1]
TODAY = datetime.now(timezone.utc).date()
PERIOD = {"from": TODAY.isoformat(), "until": (TODAY + timedelta(days=1)).isoformat(), "timezone": "UTC"}


async def call(ws, request_id, command, **kwargs):
    await ws.send_json({"id": request_id, "type": command, **kwargs})
    result = await ws.receive_json(timeout=10)
    assert result["id"] == request_id, result
    return result


async def login(client, token):
    ws = await client.ws_connect("http://127.0.0.1:8123/api/websocket")
    assert (await ws.receive_json())["type"] == "auth_required"
    await ws.send_json({"type": "auth", "access_token": token})
    assert (await ws.receive_json())["type"] == "auth_ok"
    return ws


async def verify(hass, tokens: dict[str, str]):
    async with ClientSession() as client:
        base_url = "http://127.0.0.1:8123"
        async with client.get(base_url + "/headache_insights/loader.js") as loader:
            assert loader.status == 200 and loader.headers["Cache-Control"] == "no-store"
            version = json.loads((ROOT / "custom_components" / DOMAIN / "manifest.json").read_text())["version"]
            bundle = f"/headache_insights/headache_insights.js?v={version}"
            assert await loader.text() == f'import "{bundle}";\n'
        async with client.get(base_url + "/headache_insights/card.js") as legacy:
            assert await legacy.text() == await loader.text()
        response = await client.get(base_url + bundle)
        assert response.status == 200 and b"headache-insights-card" in await response.read()
        async with (
            await login(client, tokens["a"]) as a,
            await login(client, tokens["b"]) as b,
        ):
            added = await call(a, 1, DOMAIN + "/start")
            assert added["success"], added
            record = added["result"]
            rejected = await call(b, 1, DOMAIN + "/stop", episode_id=record["id"], version=1)
            assert rejected["error"]["code"] == "not_found", rejected
            missing = await call(b, 4, DOMAIN + "/add", episode={"status": "unknown"})
            assert not missing["success"], missing
            forged = await call(b, 5, DOMAIN + "/start", user_id="a")
            assert not forged["success"], forged
            own = await call(b, 6, DOMAIN + "/dashboard", **PERIOD)
            assert own["success"] and own["result"]["active"] == [], own
            assert own["result"]["analysis"]["periods"][0]["records"] == 0, own
            own = await call(a, 2, DOMAIN + "/dashboard", **PERIOD)
            assert own["result"]["active"][0]["id"] == record["id"], own
            analysis = own["result"]["analysis"]
            assert len(analysis["months"]) == 12 and analysis["months"][-1]["starts"] == 1, own
            assert analysis["periods"][0]["starts"] == 1 and analysis["changes"] == [None, None], own
            stopped = await call(a, 3, DOMAIN + "/stop", episode_id=record["id"], version=1)
            assert stopped["success"], stopped
            csv_a = await call(a, 4, DOMAIN + "/export_csv")
            assert csv_a["result"]["count"] == 1 and record["id"] in csv_a["result"]["csv"], csv_a
            csv_b = await call(b, 7, DOMAIN + "/export_csv")
            assert csv_b["result"]["count"] == 0 and record["id"] not in csv_b["result"]["csv"], csv_b
            override = await call(b, 8, DOMAIN + "/export_csv", user_id="a")
            assert not override["success"], override
            await verify_import(a, b)
            month = TODAY.isoformat()[:7]
            days = await call(a, 20, DOMAIN + "/calendar", month=month, timezone="UTC")
            assert days["result"] == {TODAY.isoformat(): {"count": 1, "max_pain": None}}, days
            private = await call(b, 20, DOMAIN + "/calendar", month=month, timezone="UTC")
            assert private["result"] == {}, private
            history = await call(a, 21, DOMAIN + "/dashboard", **PERIOD, all_time=True)
            assert history["result"]["stats"]["records"] == 1, history
            assert not [state for state in hass.states.async_all() if DOMAIN in state.entity_id]
            return record["id"]


async def verify_import(a, b):
    payload = {
        "file": base64.b64encode(b"Started;Duration;Pain Score\n2025-02-01T10:00;30;0\n").decode(),
        "rules": {"mapping": {"start": 0, "duration": 1, "pain": 2}, "timezone": "UTC"},
    }
    inspected = await call(a, 5, DOMAIN + "/import_inspect", **payload)
    assert inspected["result"]["delimiter"] == ";", inspected
    saved = await call(a, 6, DOMAIN + "/import_mapping_save", **payload, name="Synthetic")
    assert saved["success"], saved
    hidden = await call(b, 9, DOMAIN + "/import_mapping_read", name="Synthetic")
    assert hidden["error"]["code"] == "not_found", hidden
    preview = await call(a, 7, DOMAIN + "/import_preview", **payload)
    assert preview["result"]["counts"] == {"new": 1}, preview
    token = preview["result"]["token"]
    unconfirmed = await call(a, 8, DOMAIN + "/import_commit", **payload, token=token)
    assert not unconfirmed["success"], unconfirmed
    forged = await call(b, 10, DOMAIN + "/import_commit", **payload, token=token, confirmed=True)
    assert forged["error"]["code"] == "csv_preview_changed", forged
    committed = await call(a, 9, DOMAIN + "/import_commit", **payload, token=token, confirmed=True)
    assert committed["result"]["created"] == 1, committed
    batch_id = committed["result"]["batch_id"]
    duplicate = await call(a, 10, DOMAIN + "/import_preview", **payload)
    assert duplicate["result"]["counts"] == {"duplicate": 1}, duplicate
    hidden = await call(b, 11, DOMAIN + "/import_batches")
    assert hidden["result"] == [], hidden
    rejected = await call(b, 12, DOMAIN + "/import_rollback", batch_id=batch_id, confirmed=True)
    assert rejected["error"]["code"] == "not_found", rejected
    rolled_back = await call(a, 11, DOMAIN + "/import_rollback", batch_id=batch_id, confirmed=True)
    assert rolled_back["result"] == {"undone": 1, "conflicts": []}, rolled_back


async def verify_sources(hass, tokens):
    prefix = DOMAIN + "/sources_"
    state_id = "sensor.synthetic_duration"
    weather_id = "weather.synthetic_atmosphere"
    hass.states.async_set(state_id, "0", {"unit_of_measurement": "h"})
    hass.states.async_set(weather_id, "clear", {"pressure": 1014, "pressure_unit": "hPa", "label": "text"})
    async with ClientSession() as client:
        async with (
            await login(client, tokens["a"]) as a,
            await login(client, tokens["b"]) as b,
            await login(client, tokens["limited"]) as limited,
        ):
            found = await call(a, 1, prefix + "search", query="synthetic")
            assert {item["id"] for item in found["result"]["entities"]} == {state_id, weather_id}, found
            denied = await call(limited, 1, prefix + "search", query="synthetic")
            assert denied["result"]["entities"] == [], denied
            denied = await call(limited, 2, prefix + "preview", entity_id=state_id)
            assert denied["error"]["code"] == "source_forbidden", denied
            denied = await call(limited, 3, prefix + "save", entity_id=state_id, category="Sleep")
            assert denied["error"]["code"] == "source_forbidden", denied
            value = await call(a, 2, prefix + "preview", entity_id=state_id)
            assert value["result"]["reading"]["value"] == 0, value
            value = await call(a, 3, prefix + "preview", entity_id=weather_id, attribute="pressure")
            assert value["result"]["attributes"] == ["pressure"], value
            assert value["result"]["reading"]["unit"] == "hPa", value
            saved = await call(a, 4, prefix + "save", entity_id=weather_id, attribute="pressure", category="Pressure")
            key = saved["result"]["source_id"]
            independent = await call(b, 1, prefix + "list")
            assert independent["result"] == [], independent
            independent = await call(b, 2, prefix + "save", entity_id=weather_id, attribute="pressure", category="Other")
            assert independent["success"], independent
            forged = await call(b, 3, prefix + "delete", source_id=key)
            assert forged["error"]["code"] == "not_found", forged
            hass.states.async_set(weather_id, "clear", {"pressure": 100100, "pressure_unit": "Pa"})
            mismatch = await call(a, 5, prefix + "list")
            measure = mismatch["result"][0]["reading"]
            assert measure["status"] == "unit_mismatch" and measure["value"] is None, mismatch
            hass.states.async_set(weather_id, "unavailable", {"pressure": 0})
            unavailable = await call(a, 6, prefix + "list")
            assert unavailable["result"][0]["reading"]["status"] == "unavailable", unavailable
            disabled = await call(a, 7, prefix + "save", source_id=key, entity_id=weather_id,
                                  attribute="pressure", category="Pressure", enabled=False)
            assert disabled["success"], disabled
            disabled = await call(a, 8, prefix + "list")
            assert disabled["result"][0]["reading"]["status"] == "disabled", disabled
            removed = await call(a, 9, prefix + "delete", source_id=key)
            assert removed["success"], removed
            independent = await call(b, 4, prefix + "list")
            assert len(independent["result"]) == 1, independent


async def verify_history(hass, tokens):
    prefix = DOMAIN + "/sources_"
    entity = "weather.synthetic_history"
    now = datetime.now(timezone.utc).timestamp()
    hour = int(now // 3600) * 3600
    recorder = get_instance(hass)
    hass.states.async_set(entity, "clear", {"pressure": 0, "pressure_unit": "hPa"}, timestamp=hour - 3500)
    # This is an attribute-only change. Recorder must include it.
    hass.states.async_set(entity, "clear", {"pressure": 2, "pressure_unit": "hPa"}, timestamp=hour - 3400)
    hass.states.async_set(entity, "unavailable", {}, timestamp=hour - 100)
    await recorder.async_block_till_done()
    async with ClientSession() as client:
        async with (
            await login(client, tokens["a"]) as a,
            await login(client, tokens["b"]) as b,
        ):
            payload = {"entity_id": entity, "category": "Synthetic history", "attribute": "pressure", "unit": "hPa"}
            saved = await call(a, 1, prefix + "save", **payload)
            source_id = saved["result"]["source_id"]
            hass.states.async_set(entity, "clear", {"pressure": 3, "pressure_unit": "hPa"})
            await recorder.async_block_till_done()
            opted_out = await call(a, 2, prefix + "history", source_id=source_id)
            assert opted_out["result"]["rows"] == [], opted_out
            params = {"source_id": source_id, "confirmed": True, "start": hour - 7200, "end": hour}
            foreign = await call(b, 1, prefix + "backfill", **params)
            assert foreign["error"]["code"] == "not_found", foreign
            result = await call(a, 3, prefix + "backfill", **params)
            counts = result["result"]
            assert counts["saved"] == 1 and counts["available_buckets"] == 1, result
            result = await call(a, 4, prefix + "backfill", **params)
            assert result["result"]["saved"] == 0, result
            history = await call(a, 5, prefix + "history", source_id=source_id)
            row, = history["result"]["rows"]
            assert row["value"] == 2 and row["provenance"] == "recorder", history
            enabled = await call(a, 6, prefix + "save", source_id=source_id, collect=True, **payload)
            assert enabled["success"], enabled
            hass.states.async_set(entity, "clear", {"pressure": 4, "pressure_unit": "hPa"})
            hass.states.async_set(entity, "clear", {"pressure": 0, "pressure_unit": "hPa"})
            for request_id in range(7, 24):
                await asyncio.sleep(.2)
                live = await call(a, request_id, prefix + "history", source_id=source_id)
                if any(row["provenance"] == "live" for row in live["result"]["rows"]):
                    break
            latest = live["result"]["rows"][0]
            assert latest["provenance"] == "live" and latest["value"] == 0, live
            disabled = await call(a, 25, prefix + "save", source_id=source_id, **payload)
            assert disabled["success"], disabled
            hass.states.async_set(entity, "clear", {"pressure": 99, "pressure_unit": "hPa"})
            await asyncio.sleep(1.1)
            final = await call(a, 26, prefix + "history", source_id=source_id)
            assert final["result"]["rows"][0]["value"] == 0, final
            denied = await call(b, 2, prefix + "history", source_id=source_id)
            assert denied["error"]["code"] == "not_found", denied
            dates = {"source_id": source_id, "from": "2025-01-01", "until": "2025-12-01", "timezone": "UTC"}
            own = await call(a, 27, prefix + "patterns", **dates)
            assert own["result"]["comparison"] is None, own
            denied = await call(b, 3, prefix + "patterns", **dates)
            assert denied["error"]["code"] == "not_found" and "result" not in denied, denied
            spoofed = await call(b, 4, prefix + "patterns", **dates, user_id="a")
            assert not spoofed["success"] and "result" not in spoofed, spoofed
            cleared = await call(a, 28, prefix + "history_clear", source_id=source_id, confirmed=True)
            assert cleared["result"]["deleted"] == 2, cleared


async def verify_csv_observations(tokens):
    csv = b"timestamp,temperature,pressure\n2025-01-05T10:00Z,0,1012\n"
    payload = {
        "file": base64.b64encode(csv).decode(),
        "rules": {
            "target": "observations", "layout": "wide", "mapping": {"start": 0},
            "observation_defaults": {"source": "Synthetic CSV"},
            "wide_columns": [{"column": 1, "metric": "Temp", "unit": "C"},
                             {"column": 2, "metric": "Pressure", "unit": "hPa"}],
        },
    }
    prefix = DOMAIN + "/import_"
    async with ClientSession() as client:
        async with (
            await login(client, tokens["a"]) as a,
            await login(client, tokens["b"]) as b,
        ):
            preview = await call(a, 1, prefix + "preview", **payload)
            assert preview["result"]["counts"] == {"new": 2}, preview
            token = preview["result"]["token"]
            result = await call(a, 2, prefix + "commit", **payload, token=token,
                                confirmed=True, decisions={"2:2": "skip"})
            assert result["result"]["created"] == 1, result
            batch_id = result["result"]["batch_id"]
            hidden = await call(b, 1, prefix + "observations")
            assert hidden["result"]["rows"] == [], hidden
            denied = await call(b, 2, prefix + "rollback", batch_id=batch_id, confirmed=True)
            assert denied["error"]["code"] == "not_found", denied
            duplicate = await call(a, 3, prefix + "preview", **payload)
            assert duplicate["result"]["counts"] == {"duplicate": 1, "new": 1}, duplicate
            csv_prefix = DOMAIN + "/sources_csv_"
            own_series = await call(a, 4, csv_prefix + "pattern_series")
            series, = own_series["result"]
            assert series["category"] == "Temp" and series["unit"] == "C", own_series
            periods = {"series_id": series["id"], "from": "2025-01-01", "until": "2025-02-01"}
            own_analysis = await call(a, 5, csv_prefix + "patterns", **periods)
            assert own_analysis["result"]["source"] == "Synthetic CSV", own_analysis
            hidden_series = await call(b, 3, csv_prefix + "pattern_series")
            assert hidden_series["result"] == [], hidden_series
            denied = await call(b, 4, csv_prefix + "patterns", **periods)
            assert denied["error"]["code"] == "not_found" and "result" not in denied, denied
            spoofed = await call(b, 5, csv_prefix + "patterns", **periods, user_id="a")
            assert not spoofed["success"] and "result" not in spoofed, spoofed
            undone = await call(a, 6, prefix + "rollback", batch_id=batch_id, confirmed=True)
            assert undone["result"]["undone"] == 1, undone


async def verify_monthly_report(tokens):
    async with ClientSession() as client:
        async with (
            await login(client, tokens["a"]) as a,
            await login(client, tokens["b"]) as b,
        ):
            episode = {"start": "2025-03-05T10:00Z", "status": "unknown", "pain": 0,
                       "category": "Synthetic report", "factors": "Light, light"}
            saved = await call(a, 1, DOMAIN + "/add", episode=episode)
            report = await call(a, 2, DOMAIN + "/monthly_report", month="2025-03", timezone="UTC")
            result = report["result"]
            assert result["periods"][0]["starts"] == 1 and result["periods"][0]["pain_mean"] == 0, report
            assert result["groups"]["factors"]["items"] == [{"label": "Light", "count": 1}], report
            hidden = await call(b, 1, DOMAIN + "/monthly_report", month="2025-03", timezone="UTC")
            assert hidden["result"]["periods"][0]["records"] == 0, hidden
            key = saved["result"]
            await call(a, 3, DOMAIN + "/delete", episode_id=key["id"], version=key["version"])
            updated = await call(a, 4, DOMAIN + "/monthly_report", month="2025-03")
            assert updated["result"]["periods"][0]["starts"] == 0, updated


async def verify_pattern_alert(hass, tokens, user_id):
    from custom_components.headache_insights.patterns import DAY, HOUR
    from custom_components.headache_insights.sources.history import get_source, store_backfill

    entity = "sensor.synthetic_pattern_alert"
    prefix = DOMAIN + "/sources_pattern_alert_"
    hass.states.async_set(entity, "8", {"unit_of_measurement": "hPa"})
    async with ClientSession() as client:
        async with (
            await login(client, tokens["a"]) as a,
            await login(client, tokens["b"]) as b,
        ):
            default = await call(a, 1, prefix + "check")
            assert default["result"] == {"enabled": False, "notice": None}, default
            mapping = await call(a, 2, DOMAIN + "/sources_save", entity_id=entity, category="Synthetic alert", unit="hPa")
            source_id = mapping["result"]["source_id"]
            prefs = {"enabled": True, "source_id": source_id, "timezone": "UTC", "quiet_from": 0, "quiet_until": 0}
            denied = await call(b, 1, prefix + "save", **prefs)
            assert denied["error"]["code"] == "not_found", denied
            await call(a, 3, prefix + "save", **prefs)
            sparse = await call(a, 4, prefix + "check")
            assert sparse["result"] == {"enabled": True, "notice": None}, sparse

            def seed(repository, user):
                source = get_source(repository, user, source_id)
                now = datetime.now(timezone.utc)
                end = int(now.timestamp() // HOUR) * HOUR
                first = end - 365 * DAY
                starts = [first + d * DAY for d in range(5, 360, 10)]
                points = {hour: 2 for hour in range(first, end, HOUR)}
                for start in starts:
                    timestamp = datetime.fromtimestamp(start, timezone.utc).isoformat()
                    repository.mutate(user, "add", {"episode": {"start": timestamp, "status": "unknown"},
                                                    "allow_overlap": True}, "UTC", now)
                    for hour in range(start - DAY, start, HOUR):
                        points[hour] = 8
                for hour in range(end - DAY, end, HOUR):
                    points[hour] = 8
                store_backfill(repository, user, source, [
                    (hour, hour, hour, value, "hPa", "recorder") for hour, value in points.items()
                ])

            await hass.async_add_executor_job(seed, hass.data[DOMAIN], user_id)
            notice = await call(a, 5, prefix + "check")
            assert notice["result"]["notice"]["direction"] == "higher", notice
            repeat = await call(a, 6, prefix + "check")
            assert repeat["result"]["notice"] is None, repeat
            hidden = await call(b, 2, prefix + "check")
            assert hidden["result"] == {"enabled": False, "notice": None}, hidden


async def main(config_dir):
    hass = HomeAssistant(config_dir)
    loader.async_setup(hass)
    assert await bootstrap.async_from_config_dict(
        {"http": {"server_host": "127.0.0.1"}, "websocket_api": {}, "recorder": {}}, hass
    ) is hass
    try:
        flow = hass.config_entries.flow
        result = await flow.async_init(DOMAIN, context={"source": "user"})
        assert result["type"] == "form", result
        result = await flow.async_configure(result["flow_id"], {"acknowledged": True})
        assert result["type"] == "create_entry", result
        entry = result["result"]
        await hass.async_start()
        await hass.async_block_till_done()
        await hass.auth.async_create_user("synthetic owner")
        users = {name: await hass.auth.async_create_user(name, group_ids=[GROUP_ID_USER]) for name in ("a", "b")}
        users["limited"] = await hass.auth.async_create_user("limited")
        tokens = {}
        for name, user in users.items():
            refresh = await hass.auth.async_create_refresh_token(user, client_id="http://127.0.0.1:8123/")
            tokens[name] = hass.auth.async_create_access_token(refresh)
        record_id = await verify(hass, tokens)
        await verify_sources(hass, tokens)
        await verify_history(hass, tokens)
        await verify_csv_observations(tokens)
        await verify_monthly_report(tokens)
        await verify_pattern_alert(hass, tokens, users["a"].id)
        assert await hass.config_entries.async_reload(entry.entry_id)
        async with ClientSession() as client:
            async with await login(client, tokens["a"]) as a:
                own = await call(a, 1, DOMAIN + "/dashboard", **PERIOD)
                assert any(row["id"] == record_id for row in own["result"]["episodes"]), own
                await hass.auth.async_update_user(users["a"], is_active=False)
                assert (await a.receive(timeout=10)).type == WSMsgType.CLOSE
        print("HA smoke: config flow, card, two accounts, storage reload, revocation and CSV import/export and synthetic HA source history, CSV measurements, monthly report and private pattern alerts passed")
    finally:
        await hass.async_stop()


if __name__ == "__main__":
    with TemporaryDirectory() as directory:
        shutil.copytree(ROOT / "custom_components", Path(directory) / "custom_components")
        asyncio.run(main(directory))
