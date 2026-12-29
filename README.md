# Headache Insights

A local headache diary for Home Assistant. Record an attack as it happens or
add it later with a guided form. Keep pain scores, symptoms and notes, view
descriptive statistics, and import existing records from CSV.

![Headache Insights diary with a color-coded calendar and example attack records](docs/screenshots/diary-calendar.png)

All screenshots on this page show the actual card with synthetic data.

[Install](#installation) · [Record attacks](#using-the-card) · [Import CSV](#import-attacks-from-csv) · [Connect sources](#connect-optional-home-assistant-sources) · [Compare weather](#compare-weather-with-attacks) · [Troubleshooting](#troubleshooting)

## Installation

The minimum supported version is Home Assistant 2026.12.3, the version used
to test the package. The repository follows the HACS layout shared by Home
Assistant Marketplace. Starting with Home Assistant 2026.11, Marketplace
replaces the standalone HACS integration.
[Repository layout and installation requirements](https://contributors.home-assistant.io/marketplace/reference/repository-structure/)

### Home Assistant Marketplace

1. Open Home Assistant Marketplace and search for **Headache Insights**.
2. Install the latest release and restart Home Assistant.
3. Go to **Settings → Devices & services → Add integration** and select **Headache Insights**.

### Manual installation

Extract the release archive and copy `custom_components/headache_insights`
into your instance's `<config>/custom_components/` directory. Restart Home
Assistant and add **Headache Insights** under **Settings → Devices &
services → Add integration**.

### Add the dashboard card

The integration serves `www/headache_insights.js` automatically. You do not
need to copy it to `<config>/www/`. In **Settings → Dashboards → Resources**, register
`/headache_insights/loader.js` as a **JavaScript module**. The loader uses
the installed version automatically when the dashboard is opened after an
update and Home Assistant restart. Replace any existing Headache Insights
resource pointing to `card.js` (including `/local/card.js` if you copied it manually) with the loader URL once. Enable Advanced mode
in your Home Assistant profile if the Resources menu is hidden. Add the
**Headache Insights** card to a dashboard or use the card type
`custom:headache-insights-card` in the YAML editor.
[Home Assistant custom card documentation](https://contributors.home-assistant.io/frontend/custom-ui/card/)

The minimal YAML configuration is:

```yaml
type: custom:headache-insights-card
```

For updates, install the new release in Marketplace, restart Home Assistant,
and reopen the dashboard. The fixed loader selects the installed card version.
When using YAML-managed Lovelace resources, put the same loader URL in your
resource configuration.

## Using the card

To use the card in English, select **English** in your Home Assistant profile
under **Language**. The card displays Dutch for Dutch profiles and English
for all other languages. Both languages are included in the same file.

A custom dashboard's sidebar title is set in Home Assistant
and is shared by users of that dashboard.

- **Diary** shows attack controls, a calendar, and your recorded attacks.
- **Analysis** shows period statistics, monthly trends and reports,
  and exploratory comparisons with sensor measurements.
- **Data** contains CSV import and export, linked sources, and diary deletion.

### Record an attack

1. Choose **Start headache attack** to record the start immediately. Use
   **End attack** when it ends. You can edit the details while it is ongoing.
2. To record a past attack, choose **Log a past attack**. Enter the start time
   and, if known, the end time. The calendar can prefill the date.
3. Enter any details you want to keep. The wizard supports a pain scale
   from 0 to 10, a 21-zone head map, symptoms, warning signs, possible factors,
   impact, medication, relief measures, and a note.
4. Save at the end or choose **Save now**. Use **Skip** to move past optional
   details. An empty pain score stays unknown and a score of zero counts as
   a measurement. An attack with an unknown end has an unknown duration.

**Personal favorites** appear above the choices for symptoms, medication, and
relief measures once you have diary history. They are ranked by how often
they appear in your own attacks. A favorite from a structured medication
intake prefills the name. You enter the dose, unit, and time for each intake.
Use **Add intake** for another dose or medication.

![Attack wizard showing favorite symptoms above other choices](docs/screenshots/wizard-favorites.png)

### Browse your diary

Use the calendar to see how many attacks started each day. The day color
shows the highest recorded pain score that day. Unscored days stay neutral.
Choose a day to see the records for it. To browse a longer period, use the
quick filters for the past month, three months, six months, year, or all time.
You can also enter dates and an optional attack type. The end date is exclusive.

## Data and privacy

Each Home Assistant account has its own diary. The authenticated WebSocket
session determines the owner, and source access follows Home Assistant entity
read permissions. The card keeps private data in memory and clears it when
the account changes. Diary records are not exposed as Home Assistant entities.
[WebSocket documentation](https://contributors.home-assistant.io/frontend/extending/websocket-api/)
[Entity permissions](https://contributors.home-assistant.io/core/internals/permissions/)

Data is stored in `.storage/headache_insights.sqlite3` with file mode 0600,
versioned SQLite transactions, secure deletion, and in-memory temporary
tables. The database survives removal of the integration. **Erase my diary** deletes the signed-in account's records and settings from the active
database. Host administrators and anyone with access to Home Assistant
backups can read the stored data. Encryption at rest depends on the host
and backup storage. Stop Home Assistant before manually copying or restoring
the database. Automatic backup and restore have not been tested.

## Import attacks from CSV

Under **Data**, choose **Import CSV**. Files can contain up to
192 KiB, 1,000 data rows, and 64 columns. The wizard starts with the
**Migraine Buddy (NL/EN)** preset and suggests mappings and date and duration
formats for recognized exports. Other files use the generic mapping. The
preset treats `#` as a row number and leaves geohash columns unmapped.

For other layouts, map the start timestamp and any columns for separate time,
UTC offset, end time, or duration. Open **Dates, numbers and labels** to
adjust date and number formats, units, and label groups. Check the date format
when a file uses two-digit years. You can save mappings and reuse them with
matching headers.

Review the preview before confirming. You can correct source values and run
the preview again. Identical rows are skipped. For a possible match, you can
skip, add a new entry, or update if there is one eligible matching record.
You must explicitly opt in to reimport a previously deleted record.
**Previous batches** can undo a batch if its affected records still have
the same versions. A conflict blocks the entire undo.

The authenticated WebSocket processes the file locally. The source file
and preview are not saved. The database retains normalized records, import
settings, deduplication information, and previous values needed for undo.
The preset is tested with synthetic Dutch and English examples.
[Migraine Buddy export instructions](https://migrainebuddy.com/help-center/category/account-data/)

## Import historical sensor measurements

Choose **Historical sensor measurements** in the CSV wizard. Your results appear
under **Stored CSV measurements**.

- **Long format** has one measurement per row. Map the timestamp and value.
  Source, measurement category, and unit can come from columns or fixed
  values. A quality column is optional.
- **Wide format** has a timestamp and several measurement columns per row.
  Map up to eight measurement columns, each with its own category and unit.
  Select a source column or provide a fixed source name.

For example, a wide-format file can contain these columns:

```csv
timestamp,pressure,temperature
2025-11-18T08:00:00+00:00,1018.2,8.4
2025-11-18T09:00:00+00:00,1018.5,9.1
```

Map `timestamp` to **Measurement timestamp**. Add the other two columns as
separate measurements with units `hPa` and `°C`, and enter a source name such
as `Example weather station`.

The preview validates each measurement. Blank values remain unknown and zero
remains zero. Source, measurement category, and timestamp identify an existing
measurement. A changed value, unit, or quality requires you to approve an
update. Units are stored as supplied. The limit is 4,000 measurements per
file. **Previous batches** can undo imports while the affected versions remain
unchanged. CSV measurements retain their original timestamps and are stored
separately from both hourly HA source history and headache records.

## Export your diary

Under **Data**, choose **Download my diary as CSV**. The download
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

Open **Data → My Home Assistant sources → Add source**. Search by entity name
or ID, choose a numeric state or attribute, and name the measurement
category. Source editing and measurement history open in separate dialogs. **View value** previews the value. Each account can change,
disable, or remove its own mappings. Entity read permission is checked when
searching, linking, and reading values.

For weather, choose **Link weather data**, pick a Home Assistant weather
entity, and select an available measurement. Common choices include air
pressure, outdoor temperature, humidity, and wind speed. You can also add a
separate numeric weather sensor as a regular source.

![Compact list of linked weather measurements](docs/screenshots/linked-sources.png)

![Source editor dialog with measurement and local storage controls](docs/screenshots/source-editor.png)

For example, use a sensor state or the `pressure` attribute of a weather
entity. If Home Assistant reports a unit, the card saves it with the mapping
and flags later mismatches. You can supply a unit for attributes without one.
The displayed time comes from HA and may differ from the actual measurement
time. Set the age after which the value is marked stale.

### Historical measurements

Enable **Store new measurements locally** per source to retain new
measurements. It is off by default. From **View history → Fetch Recorder history**, you can backfill up to 31 days for an enabled source, subject to what
Recorder has retained for the entity. The result shows the number of hourly
buckets with valid data. [Home Assistant Recorder](https://www.home-assistant.io/integrations/recorder/)

The latest valid measurement is kept per source version and UTC hour, along
with its unit, HA timestamp, and provenance. Missing values and empty hours
stay missing. Reimport does not duplicate hourly buckets, and newer local
measurements take precedence over older Recorder data. If a mapping changes,
older measurements keep their original category, entity, and unit.

**Erase stored measurements** removes a source's local history. Disabling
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

From **Analysis**, open **Monthly overview**. It defaults to the last completed
calendar month. The report uses all attack types from your account and
compares that month with the previous month and the same month a year earlier.

It shows starts, days, gross and unique duration, pain scores, and how
often optional fields were filled in. Common attack types, factors, symptoms,
impact, medication, and relief are counted per attack that began in the
month. Reports are recalculated from the diary when opened or refreshed.

## Exploratory associations

From **Analysis**, choose **View associations** and select a linked HA source
or an imported CSV series. The analysis uses up to 366 calendar days.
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

### Compare weather with attacks

1. Link and store air pressure and outdoor temperature, backfill them from
   Recorder where available, or import historical sensor CSV files.
2. In **Analysis → View associations**, choose **Weather comparison**.
   Select a source for each measurement and a date range, then choose
   **Compare measurements**.
3. Read the two charts separately. Each dot is a median and each horizontal
   bar shows the middle half of the values. Compare each value before attacks
   with the value at similar moments and read the difference below the chart.

If both imported **KNMI Deelen (275)** series are present in your own account,
the card selects them and looks for the latest 365-day window that can draw
both charts. You can change the sources and dates. For other stations or
sources, select the series you want in each field.

A chart needs at least **20 matched attacks and 40 comparison windows**.
If the threshold is not met, the card shows the counts instead. Extra
historical weather can improve coverage when recordings are already present.
A difference is an observation within the chosen period and can occur by chance.

![Air pressure and temperature charts showing medians and middle halves for two groups](docs/screenshots/weather-comparison.png)

### Optional pattern alerts

In **View associations → Pattern notifications**, select a HA source. Alerts are
off by default and appear only in your own card. The card checks on opening
and every 15 minutes while enabled. Quiet hours are configurable, and alerts
are limited to one every 24 hours per account.

The association must meet the coverage requirements and point in the same
direction in both time halves, with at least five matched starts and ten
reference windows in each half. Both the latest 24-hour median and a current
HA reading must support that direction. The reading must be no more than
60 minutes old, or younger if the source requires it. CSV series can be
analyzed; alerts require a current HA source.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| The custom card is missing or still looks like an older release | Add the integration, restart Home Assistant, and confirm the registered JavaScript module is `/headache_insights/loader.js`. Reopen the dashboard. |
| A CSV row has a date or time error | Check the preview's date format and any separate time or UTC offset columns. For an ambiguous local time, provide an explicit UTC offset or choose how to resolve it. |
| A linked source has no current value | Confirm that your account can read the entity and that the chosen state or attribute is numeric. Use **View value** in the source editor. |
| Recorder has little or no history | Check its retention and entity exclusions. Import a historical CSV if the source is available elsewhere. |
| Weather analysis says there is too little data | Check both selected series, the date range, and the counts in each chart. The diary and measurements need coverage in the same period. |
| Favorites are missing | Add or import attacks with symptoms, relief measures, or medication, then reopen the wizard with the same Home Assistant account. |

For a reproducible bug, include the integration version, your Home Assistant
version, and the steps to reproduce it. Use synthetic records in issue reports
and screenshots. [Report an issue](https://github.com/mariobrosch/headache-insights/issues)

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
