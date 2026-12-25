"""Headache Insights Home Assistant integration."""

from pathlib import Path

from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryError
from homeassistant.helpers import config_validation as cv

from .models import DiaryError
from .repository import Repository

DOMAIN = "headache_insights"
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
CARD_URL = "/headache_insights/card.js"


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    from .websocket import register_commands

    register_commands(hass)
    await hass.http.async_register_static_paths([
        StaticPathConfig(CARD_URL, str(Path(__file__).parent / "www" / "card.js"), False)
    ])
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    from .sources.runtime import RUNTIME_KEY, SourceRuntime

    repository = Repository(hass.config.path(".storage", "headache_insights.sqlite3"))
    try:
        await hass.async_add_executor_job(repository.initialize)
    except DiaryError as err:
        raise ConfigEntryError("Headache Insights storage could not be opened") from err
    runtime = SourceRuntime(hass, repository)
    await runtime.refresh()
    hass.data[DOMAIN] = repository
    hass.data[RUNTIME_KEY] = runtime
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    from .sources.runtime import RUNTIME_KEY

    runtime = hass.data.pop(RUNTIME_KEY, None)
    if runtime:
        runtime.close()
    hass.data.pop(DOMAIN, None)
    return True
