# Headache Insights

A local headache diary for Home Assistant. Record an attack as it happens or
add it later with a guided form. Keep pain scores, symptoms and notes, view
descriptive statistics, and import existing records from CSV.

## Installation

The minimum supported version is Home Assistant 2026.12.3, the version used
to test the package. The repository follows the HACS layout shared by Home
Assistant Marketplace. Starting with Home Assistant 2026.11, Marketplace
replaces the standalone HACS integration.
[Repository layout and installation requirements](https://contributors.home-assistant.io/marketplace/reference/repository-structure/)

### Home Assistant Marketplace

Open the [repository in Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=mariobrosch&repository=headache-insights&category=integration)
and add it as a custom integration repository. Marketplace requires a
connected GitHub account to install from a custom repository. Install the
latest release, then add **Headache Insights** under **Settings → Devices &
services → Add integration**.

### Manual installation

Extract the release archive and copy `custom_components/headache_insights`
into your instance's `<config>/custom_components/` directory. Restart Home
Assistant and add **Headache Insights** under **Settings → Devices &
services → Add integration**.

### Add the dashboard card

In **Settings → Dashboards → Resources**, register
`/headache_insights/loader.js` as a **JavaScript module**. The loader uses
the installed version automatically when the dashboard is opened after an
update and Home Assistant restart. Replace any existing Headache Insights
resource pointing to `card.js` with the loader URL once. Enable Advanced mode
in your Home Assistant profile if the Resources menu is hidden. Add the
**Headache Insights** card to a dashboard or use the card type
`custom:headache-insights-card` in the YAML editor.
[Home Assistant custom card documentation](https://contributors.home-assistant.io/frontend/custom-ui/card/)

## Using the card

The card follows your Home Assistant language. English is the default, with a complete Dutch translation.

- **Dagboek** (Diary) contains the recording controls and the registrations
  table. Start and stop an attack in real time, or use **Aanval achteraf
  toevoegen** to add an earlier one. The wizard supports quick time choices,
  a pain scale, a 21-zone head map, and optional detail fields. Use the calendar
  to see attack counts by start day, open a day, or add an attack for that date. Log each medication intake
  with its name, dose, unit, and time. The wizard ranks personal favorites for
  symptoms, medication, and relief measures using your own diary history. A pain score of zero
  counts as a recorded score. A historical attack without an end time has
  unknown duration.
- **Analyse** (Analysis) contains the selected-period statistics, monthly
  trends, period comparisons, monthly report, and exploratory associations.
  The date and type filters are shared with the diary.
- **Gegevens** (Data) contains CSV import and export, Home Assistant source
  settings, and the option to erase your diary.

## Data and privacy

Each Home Assistant account has its own diary. The authenticated WebSocket
session determines the owner, and source access follows Home Assistant entity
read permissions. The card keeps private data in memory and clears it when
the account changes. Diary records are not exposed as Home Assistant entities.
[WebSocket documentation](https://contributors.home-assistant.io/frontend/extending/websocket-api/)
[Entity permissions](https://contributors.home-assistant.io/core/internals/permissions/)

Data is stored in `.storage/headache_insights.sqlite3` with file mode 0600,
versioned SQLite transactions, secure deletion, and in-memory temporary
tables. The database survives removal of the integration. **Mijn dagboek
wissen** deletes the signed-in account's records and settings from the active
database. Host administrators and anyone with access to Home Assistant
backups can read the stored data. Encryption at rest depends on the host
and backup storage. Stop Home Assistant before manually copying or restoring
the database. Automatic backup and restore have not been tested.

## Import attacks from CSV

Under **Gegevens**, choose **CSV importeren**. Files can contain up to
192 KiB, 1,000 data rows, and 64 columns. The wizard starts with the
**Migraine Buddy (NL/EN)** preset and suggests mappings and date and duration
formats for recognized exports. Other files use the generic mapping. The
preset treats `#` as a row number and leaves geohash columns unmapped.

For other layouts, map the start timestamp and any columns for separate time,
UTC offset, end time, or duration. Open **Datums, getallen en labels** to
adjust date and number formats, units, and label groups. Check the date format
when a file uses two-digit years. You can save mappings and reuse them with
matching headers.

Review the preview before confirming. You can correct source values and run
the preview again. Identical rows are skipped. For a possible match, you can
skip, add a new entry, or update if there is one eligible matching record.
You must explicitly opt in to reimport a previously deleted record.
**Eerdere batches** can undo a batch if its affected records still have
the same versions. A conflict blocks the entire undo.

The authenticated WebSocket processes the file locally. The source file
and preview are not saved. The database retains normalized records, import
settings, deduplication information, and previous values needed for undo.
The preset is tested with synthetic Dutch and English examples.
[Migraine Buddy export instructions](https://migrainebuddy.com/help-center/category/account-data/)

## Import historical sensor measurements

Choose **Historische sensormetingen** in the CSV wizard. Your results appear
under **Opgeslagen CSV-metingen**.

- **Long format** has one measurement per row. Map the timestamp and value.
  Source, measurement category, and unit can come from columns or fixed
  values. A quality column is optional.
- **Wide format** has a timestamp and several measurement columns per row.
  Map up to eight measurement columns, each with its own category and unit.
  Select a source column or provide a fixed source name.

The preview validates each measurement. Blank values remain unknown and zero
remains zero. Source, measurement category, and timestamp identify an existing
measurement. A changed value, unit, or quality requires you to approve an
update. Units are stored as supplied. The limit is 4,000 measurements per
file. **Eerdere batches** can undo imports while the affected versions remain
unchanged. CSV measurements retain their original timestamps and are stored
separately from both hourly HA source history and headache records.

The quick date filters cover the past month, three months, six months, a
year, or your full history. Choose a bounded range to compare periods.

## Export your diary

Under **Gegevens**, choose **Mijn dagboek als CSV downloaden**. The download
contains all records from the signed-in account, regardless of the period
filter. Large exports are split into parts that the import wizard can process
independently.

The open **Headache Insights v1** format uses UTF-8, comma separators, a
header starting with `headache_insights_v1`, and ISO 8601 timestamps with
offsets. Columns include the record ID, start and end times, time zone,
status, pain score, and free-text fields. The optional `medication_events`
column contains a JSON array with `name`, `dose`, `unit`, and `time` for
each intake. Earlier exports without this column still import. An empty end time means unknown
duration. A running attack is exported as `status=active` and is reimported
as a historical entry with unknown duration. Blank pain scores stay blank
and zero stays zero.

The wizard recognizes the format automatically. Text that spreadsheets
might interpret as a formula gets a protective apostrophe, which the preset
removes on reimport. Keep the original file if you plan to import it later.

## Connect optional Home Assistant sources

Open **Gegevens → Mijn HA-bronnen → Bron toevoegen**. Search by entity name
or ID, choose a numeric state or attribute, and name the measurement
category. **Waarde bekijken** previews the value. Each account can change,
disable, or remove its own mappings. Entity read permission is checked when
searching, linking, and reading values.

For example, use a sensor state or the `pressure` attribute of a weather
entity. If Home Assistant reports a unit, the card saves it with the mapping
and flags later mismatches. You can supply a unit for attributes without one.
The displayed time comes from HA and may differ from the actual measurement
time. Set the age after which the value is marked stale.

### Historical measurements

Enable **Nieuwe metingen lokaal bewaren** per source to retain new
measurements. It is off by default. From **Historie bekijken → Recorder-historie
ophalen**, you can backfill up to 31 days for an enabled source, subject to what
Recorder has retained for the entity. The result shows the number of hourly
buckets with valid data. [Home Assistant Recorder](https://www.home-assistant.io/integrations/recorder/)

The latest valid measurement is kept per source version and UTC hour, along
with its unit, HA timestamp, and provenance. Missing values and empty hours
stay missing. Reimport does not duplicate hourly buckets, and newer local
measurements take precedence over older Recorder data. If a mapping changes,
older measurements keep their original category, entity, and unit.

**Opgeslagen metingen wissen** removes a source's local history. Disabling
storage stops new measurements while retaining existing ones. Deleting a
source removes its local history. Recorder and backups keep their own copies
according to their retention policies.

## Monthly trends and period comparisons

The analysis shows the twelve months ending at the selected date, and marks
a partial final month. The type filter also applies to the trends and
comparisons. The selected period is compared with the same number of
calendar days immediately before it and from the same date a year earlier.
An ongoing period ends today. February 29 is matched to February 28 in the
previous year.

The comparison shows recorded starts, days with recorded attacks, unique
duration, and mean pain with the number of recorded scores. A period without
records has an unknown difference. A reference period with records but zero
starts shows only the absolute difference.

## Personal monthly report

From **Analyse**, open **Maandoverzicht**. It defaults to the last completed
calendar month. The report uses all attack types from your account and
compares that month with the previous month and the same month a year earlier.

It shows starts, days, gross and unique duration, pain scores, and how
often optional fields were filled in. Common attack types, factors, symptoms,
impact, medication, and relief are counted per attack that began in the
month. Reports are recalculated from the diary when opened or refreshed.

## Exploratory associations

From **Analyse**, choose **Verbanden bekijken** and select a linked HA source
or a series under **CSV-import**. The analysis uses up to 366 calendar days.
CSV series are separated by source, measurement category, and unit. The
latest valid value per UTC hour is used and the original records remain
available.

A window uses the 24 complete UTC hours before the hour of a recorded attack
start and needs at least 20 known values. Only the first start counts per
local day and per cluster of starts less than 24 hours apart. Reference
windows are within four weeks, at the same local time and weekday, in the
same half of the selected period. They exclude a recorded attack and its
following 24 hours. Each matched start has two or three reference windows.

Medians and the middle 50% are shown with at least 20 matched starts and
40 reference windows. The difference is also shown by time half when both
halves have enough records. A period without a recorded attack may have
incomplete diary coverage. The analysis is descriptive and provides no
diagnosis or treatment advice.

### Optional pattern alerts

In **Verbanden bekijken → Patroonmeldingen**, select a HA source. Alerts are
off by default and appear only in your own card. The card checks on opening
and every 15 minutes while enabled. Quiet hours are configurable, and alerts
are limited to one every 24 hours per account.

The association must meet the coverage requirements and point in the same
direction in both time halves, with at least five matched starts and ten
reference windows in each half. Both the latest 24-hour median and a current
HA reading must support that direction. The reading must be no more than
60 minutes old, or younger if the source requires it. CSV series can be
analyzed; alerts require a current HA source.

## Development and testing

Run `npm ci && npm run build` from `frontend/` to build the card. From the
repository root, use `python3 scripts/package.py` to create the install
archive in `dist/`. Use synthetic data for testing.

```sh
docker run --rm --pull never --network none -v "$PWD:/app:ro" -w /app \
  --entrypoint python ghcr.io/home-assistant/home-assistant:latest \
  -m unittest discover -s tests -v
docker run --rm --pull never --network none -v "$PWD:/app:ro" -w /app \
  --entrypoint python ghcr.io/home-assistant/home-assistant:latest \
  tests/ha_smoke.py
```

The smoke test uses a temporary configuration, a local HTTP server, and
two synthetic accounts. In the browser, check recording at mobile widths,
keyboard navigation, account switching, and dark mode.

## Releases

The release tag matches the version in the manifest. The source code is
available under the MIT license.
[HACS publishing requirements](https://www.hacs.xyz/docs/publish/start/)
