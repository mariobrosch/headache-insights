import { displayChoices } from "./choices";
import { locale, t, type Language } from "./i18n";
import { LitElement, css, html, nothing } from "lit";
import { live } from "lit/directives/live.js";

const MAX_BYTES = 192 * 1024;
type Target = "episodes" | "observations";
type Layout = "long" | "wide";
interface WideColumn { column: number; metric: string; unit: string }
interface Observation {
  source: string; metric: string; measured_at: number; offset_minutes: number;
  value: number | null; unit: string; quality: string;
}
interface StoredObservations {
  groups: {source: string; metric: string; unit: string; count: number; known: number; first: number; last: number}[];
  rows: Observation[];
}
type Mapping = Record<string, number | number[]>;
interface Rules {
  encoding: string; preset: string; timezone: string; date_format: string; duration_unit: string;
  decimal: string; dst: string; pain_scale: number; missing: string[]; tag_separator: string;
  delimiter?: string; header?: number; data_start?: number; source?: string;
  signature?: string; mapping: Mapping; category_aliases?: Record<string, string>;
  target?: Target; layout?: Layout; wide_columns?: WideColumn[];
  observation_defaults?: { source?: string; metric?: string; unit?: string };
}
interface Inspection {
  delimiter: string; header: number; data_start: number; headers: string[]; signature: string;
  mapping: Mapping; date_format: string; preset: string; sample: { row: number; cells: string[] }[]; saved: string[];
}
interface RecordView {
  start: number; end: number | null; offset_minutes: number; end_offset_minutes: number | null;
  pain: number | null; category: string;
}
interface Row {
  row: number; status: string; reason?: string; record?: RecordView; target?: RecordView;
  key?: string; column?: number; observation?: Observation; previous_observation?: Observation;
  choices?: Decision[]; original: Record<string, string>;
}
type Decision = "skip" | "new" | "update";
interface Preview { token: string; counts: Record<string, number>; rows: Row[] }
interface Batch { batch_id: string | null; created: number; updated: number; skipped: number; created_at?: number; target?: Target }
interface Profile { name: string; signature: string; target: Target; layout: Layout }
type Request = <T>(command: string, args?: object) => Promise<T>;

const fields = {
  medication_events: "Medication intakes",
  start: "Start (required)", start_time: "Separate start time", start_offset: "Start offset (minutes or +hh:mm)",
  end: "End", end_time: "Separate end time", end_offset: "End offset (minutes or +hh:mm)",
  duration: "Duration", pain: "Pain score", category: "Self-reported type", location: "Pain location",
  symptoms: "Symptoms", prodrome: "Early symptoms", factors: "Suspected factors",
  impact: "Activity or impact", medication: "Reported medication", relief: "Reported relief",
  notes: "Note", record_id: "Stable source record ID", timezone: "Time zone per row",
};
const sensorFields = {
  start: "Measurement timestamp (required)", start_time: "Separate time", start_offset: "UTC offset (minutes or +hh:mm)",
  source: "Source column", quality: "Quality (optional)",
};
const longFields = { ...sensorFields, metric: "Measurement category", value: "Measurement value", unit: "Unit" };
const groupFields = new Set(["location", "symptoms", "prodrome", "factors", "impact", "medication", "relief"]);
const labels: Record<string, string> = {
  new: "New", duplicate: "Duplicate", invalid: "Invalid", conflict: "Conflict",
  removed: "Previously deleted", update: "Update existing record", skip: "Skip",
  measurement_source_required: "Map a source column or enter a fixed source name.",
  measurement_columns_required: "Map the value and choose a measurement category and unit.",
  measurement_wide_columns: "Choose a distinct column and category for each measurement column and enter its unit.",
  measurement_metadata: "The source, measurement category or unit is missing or too long.",
  measurement_invalid_value: "The value must be a finite number.",
  measurement_future: "The measurement timestamp is in the future.",
  measurement_limit: "Use at most 4,000 measurements per file.",
  measurement_in_file_conflict: "The file contains conflicting values for the same source, category and time.",
  measurement_existing_conflict: "Another measurement already exists for this source, category and time.",
  csv_size: "Choose a CSV of up to 192 KiB.",
  csv_encoding: "The encoding is incorrect. Choose the encoding of your file.",
  csv_limits: "The CSV exceeds the limit for rows, columns or field length.",
  csv_malformed: "The CSV contains an incorrectly quoted field.",
  csv_open_headers: "The columns do not match Headache Insights v1. Try the Generic CSV preset.",
  csv_header: "The selected header row was not found.",
  csv_empty: "There are no data rows.",
  csv_data_start: "The first data row must follow the header row.",
  csv_headers_changed: "The columns have changed. Check and map them again.",
  csv_mapping_start: "Map a column to Start.",
  csv_mapping_column: "A mapped column is missing.",
  csv_missing_start: "Start time missing",
  csv_incomplete_end: "End date missing.",
  csv_invalid_duration: "The duration does not match the selected unit or format.",
  csv_duration_conflict: "The end time and duration disagree.",
  csv_invalid_offset: "Use offset minutes or an offset such as +02:00.",
  csv_offset_conflict: "The timestamp offset differs from the offset column.",
  csv_row_width: "The number of fields differs from the header.",
  csv_field_length: "A mapped field is too long.",
  csv_in_file_duplicate: "Identical row in this CSV.",
  csv_existing_duplicate: "Already recorded.",
  csv_previously_deleted: "An earlier record was deleted.",
  csv_possible_match: "The time or source record ID matches another record.",
  csv_in_file_source: "The same source record ID appears multiple times. Correct or split the file.",
  csv_preview_changed: "The diary or input has changed. Generate a new preview.",
  csv_multiple_updates: "Multiple rows update the same record. Choose one update.",
  invalid_time: "The date or time does not match the selected format.",
  invalid_interval: "Check the date and order of the times.",
  ambiguous_local_time: "The local time is ambiguous or does not exist. Use an offset or choose how to resolve it in settings.",
  invalid_medication_event: "A medication intake is incomplete or invalid.",
  invalid_pain: "The pain score does not match the selected scale.",
  invalid_timezone: "Use an IANA time zone such as Europe/Amsterdam.",
};

function sourceTime(timestamp: number, offset: number | null, language: Language) {
  if (offset == null) return new Date(timestamp * 1000).toLocaleString(locale(language));
  const wallTime = new Date((timestamp + offset * 60) * 1000).toLocaleString(locale(language), { timeZone: "UTC" });
  const absolute = Math.abs(offset);
  const hh = String(Math.floor(absolute / 60)).padStart(2, "0");
  const mm = String(absolute % 60).padStart(2, "0");
  return `${wallTime} · UTC${offset < 0 ? "-" : "+"}${hh}:${mm}`;
}

class HeadacheCsvImport extends LitElement {
  language: Language = "en";

  static properties = {
    language: { state: true },
    request: { attribute: false }, zone: { attribute: false },
    busy: { state: true }, message: { state: true }, rules: { state: true },
    inspection: { state: true }, preview: { state: true }, batches: { state: true },
    profiles: { state: true }, selectedProfile: { state: true }, page: { state: true },
    storedObservations: { state: true }, dirty: { state: true }, decisions: { state: true }, fileName: { state: true },
  };
  static styles = css`
    section, details, article { margin: 1rem 0; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(11rem,1fr)); gap: .6rem; }
    .row { display: flex; flex-wrap: wrap; align-items: end; gap: .6rem; margin: .6rem 0; }
    label { display: grid; gap: .25rem; }
    input, select, button { font: inherit; color: inherit; border: 1px solid var(--divider-color);
      background: var(--card-background-color); border-radius: .5rem; padding: .55rem; min-width: 0; }
    button { min-height: 44px; cursor: pointer; }
    button:disabled { opacity: .6; }
    article { border-top: 1px solid var(--divider-color); padding-top: .55rem; overflow-wrap: anywhere; }
    ol { padding-inline-start: 1.5rem; }
    summary { cursor: pointer; }
  `;

  request?: Request;
  zone = "UTC";
  private busy = false;
  private message = "";
  private file = "";
  private fileName = "";
  private rules: Rules = {
    encoding: "utf-8-sig", preset: "migraine_buddy", timezone: "",
    date_format: "iso", duration_unit: "minutes", decimal: ".", dst: "reject",
    pain_scale: 10, missing: [], tag_separator: "", mapping: {},
  };
  private inspection?: Inspection;
  private preview?: Preview;
  private corrections: Record<string, Record<string, string>> = {};
  private decisions: Record<string, Decision> = {};
  private dirty = false;
  private page = 0;
  private batches: Batch[] = [];
  private profiles: Profile[] = [];
  private selectedProfile = "";
  private storedObservations?: StoredObservations;

  connectedCallback() {
    super.connectedCallback();
    void this.run(async () => this.refreshLists());
  }

  private send<T>(command: string, args: object = {}) {
    return this.request!<T>("import_" + command, args);
  }

  private async run(task: () => Promise<void>) {
    if (this.busy || !this.request) return;
    this.busy = true;
    this.message = "";
    try {
      await task();
    } catch (error) {
      this.message = labels[(error as { code?: string }).code ?? ""] ?? t("The import action failed.", this.language);
    } finally {
      this.busy = false;
    }
  }

  private fileArgs() {
    const { timezone, ...rules } = this.rules;
    return { file: this.file, rules: { ...rules, timezone: timezone || this.zone } };
  }

  private changeRules(patch: Partial<Rules>, inspectAgain = false) {
    this.rules = { ...this.rules, ...patch };
    this.dirty = true;
    if (inspectAgain) {
      this.inspection = undefined;
      this.preview = undefined;
      this.corrections = {};
      this.selectedProfile = "";
      const { signature: _signature, ...rest } = this.rules;
      this.rules = { ...rest, mapping: {}, wide_columns: [] };
    }
  }

  private chooseFile(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    this.file = "";
    this.fileName = "";
    this.changeRules({
      delimiter: undefined, header: undefined, data_start: undefined,
      ...(this.inspection?.preset === "headache_insights_v1" ? { preset: "migraine_buddy" } : {}),
    }, true);
    if (!file) return;
    void this.run(async () => {
      if (!file.size || file.size > MAX_BYTES) {
        this.message = labels.csv_size;
        return;
      }
      const bytes = new Uint8Array(await file.arrayBuffer());
      let raw = "";
      for (const byte of bytes) raw += String.fromCharCode(byte);
      this.file = btoa(raw);
      this.fileName = file.name;
      await this.inspectFile();
    });
  }

  private changeTarget(changes: Partial<Rules>) {
    this.changeRules({ delimiter: undefined, header: undefined, data_start: undefined, ...changes }, true);
    if (this.file) void this.run(() => this.inspectFile());
  }

  private async inspectFile() {
    const inspected = await this.send<Inspection>("inspect", this.fileArgs());
    this.inspection = inspected;
    this.changeRules({
      delimiter: inspected.delimiter, header: inspected.header, data_start: inspected.data_start,
      signature: inspected.signature, mapping: inspected.mapping, date_format: inspected.date_format,
      preset: inspected.preset,
      ...(inspected.preset === "migraine_buddy" ? {
        duration_unit: "hours_minutes", decimal: inspected.date_format === "dmy_dash_short" ? "," : ".",
      } : this.rules.preset === "migraine_buddy" ? { duration_unit: "minutes", decimal: "." } : {}),
    });
  }

  private async refreshLists() {
    [this.batches, this.profiles] = await Promise.all([
      this.send<Batch[]>("batches"), this.send<Profile[]>("mapping_list"),
    ]);
  }

  private async loadProfile(name: string) {
    const saved = await this.send<{ rules: Rules; signature: string }>("mapping_read", { name });
    if (saved.signature !== this.inspection?.signature
        || (saved.rules.target ?? "episodes") !== (this.rules.target ?? "episodes")
        || (this.rules.target === "observations" && (saved.rules.layout ?? "long") !== (this.rules.layout ?? "long"))) {
      this.message = labels.csv_headers_changed;
      return;
    }
    const { delimiter, header, data_start } = this.inspection;
    this.rules = { ...saved.rules, delimiter, header, data_start };
    this.selectedProfile = name;
    this.dirty = true;
    this.preview = undefined;
    this.corrections = {};
  }

  private saveProfile() {
    const name = window.prompt(t("Import profile name", this.language), this.selectedProfile)?.trim();
    if (!name || name.length > 60) return;
    if (this.profiles.some((profile) => profile.name === name)
      && !window.confirm(t("Overwrite this import profile?", this.language))) return;
    void this.run(async () => {
      await this.send("mapping_save", { ...this.fileArgs(), name });
      this.selectedProfile = name;
      await this.refreshLists();
      this.message = t("Import profile saved.", this.language);
    });
  }

  private async makePreview() {
    this.preview = await this.send<Preview>("preview", { ...this.fileArgs(), corrections: this.corrections });
    this.dirty = false;
    this.decisions = {};
    this.page = 0;
  }

  private selectedCount(preview: Preview) {
    return preview.rows.filter((row) =>
      (this.decisions[row.key ?? row.row] ?? (row.status === "new" ? "new" : "skip")) !== "skip").length;
  }

  private async commit() {
    if (!this.preview || this.dirty) return;
    const selected = this.selectedCount(this.preview);
    if (!selected) return;
    if (!window.confirm(t("Process {count} selected {kind}? All other rows will be skipped.", this.language, {
      count: selected, kind: t(this.rules.target === "observations" ? "measurements" : "rows", this.language),
    }))) return;
    const result = await this.send<Batch>("commit", {
      ...this.fileArgs(), corrections: this.corrections, decisions: this.decisions,
      token: this.preview.token, confirmed: true,
    });
    this.preview = undefined;
    this.corrections = {};
    if (result.target === "observations") await this.refreshObservations();
    else this.dispatchEvent(new Event("diary-changed"));
    await this.refreshLists();
    this.message = t("{created} added, {updated} updated, {skipped} skipped.", this.language, { created: result.created, updated: result.updated, skipped: result.skipped });
  }

  private async refreshObservations() {
    this.storedObservations = await this.send<StoredObservations>("observations");
  }

  private async rollback(batch: Batch) {
    const batch_id = batch.batch_id!;
    if (!window.confirm(t("Undo the changes from this batch?", this.language))) return;
    const result = await this.send<{ undone: number; conflicts: string[] }>("rollback", { batch_id, confirmed: true });
    if (result.conflicts.length) {
      this.message = t("{count} measurements or records were changed or deleted later. The batch was not rolled back.", this.language, { count: result.conflicts.length });
      return;
    }
    this.dirty = true;
    if (batch.target === "observations") await this.refreshObservations();
    else this.dispatchEvent(new Event("diary-changed"));
    await this.refreshLists();
    this.message = result.undone === 1 ? t("Undid 1 change.", this.language) : t("Undid {count} changes.", this.language, { count: result.undone });
  }

  private select(label: string, entries: [string, string][], current: string, change: (value: string) => void) {
    return html`<label>${t(label, this.language)}<select @change=${(event: Event) => change((event.target as HTMLSelectElement).value)}>
      ${entries.map(([value, name]) => html`<option value=${value} .selected=${live(value === current)}>${name}</option>`)}
    </select></label>`;
  }

  private input(label: string, value: string | number, change: (value: string) => void, type = "text") {
    return html`<label>${t(label, this.language)}<input type=${type} .value=${live(String(value))}
      @change=${(event: Event) => change((event.target as HTMLInputElement).value)}></label>`;
  }

  private parsing() {
    const rules = this.rules;
    return html`
      <div class="grid">
        ${this.select(t("Import type", this.language), [["episodes", t("Headache attacks", this.language)], ["observations", t("Historical sensor measurements", this.language)]],
          rules.target ?? "episodes", (target) => this.changeTarget({ target: target as Target, preset: target === "episodes" ? "migraine_buddy" : "generic" }))}
        ${rules.target === "observations" ? this.select(t("Layout", this.language),
          [["long", t("Long form (one measurement per row)", this.language)], ["wide", t("Wide form (multiple measurement columns)", this.language)]],
          rules.layout ?? "long", (layout) => this.changeTarget({ layout: layout as Layout })) : this.select("Preset", [["generic", t("Generic CSV", this.language)], ["migraine_buddy", "Migraine Buddy (NL/EN)"],
          ["headache_insights_v1", "Headache Insights v1"]],
          rules.preset, (preset) => this.changeRules({ preset, header: undefined, data_start: undefined, delimiter: undefined, duration_unit: preset === "migraine_buddy" ? "hours_minutes" : "minutes", decimal: "." }, true))}
        ${this.select(t("Text encoding", this.language), [["utf-8-sig", "UTF-8"], ["cp1252", "Windows-1252"], ["iso-8859-1", "ISO-8859-1"]],
          rules.encoding, (encoding) => this.changeRules({ encoding }, true))}
        ${this.select(t("Delimiter", this.language), [["", t("Automatic", this.language)], [",", t("Comma", this.language)], [";", t("Semicolon", this.language)], ["\t", "Tab"]],
          rules.delimiter ?? "", (delimiter) => this.changeRules({ delimiter: delimiter || undefined, header: undefined, data_start: undefined }, true))}
        ${this.input(t("Header row", this.language), rules.header ?? "", (value) => this.changeRules({ header: value ? Number(value) : undefined, data_start: undefined }, true), "number")}
        ${this.input(t("First data row", this.language), rules.data_start ?? "", (value) => this.changeRules({ data_start: value ? Number(value) : undefined }, true), "number")}
      </div>
      <button ?disabled=${!this.file} @click=${() => this.run(() => this.inspectFile())}>${t("Read CSV", this.language)}</button>`;
  }

  private mappingEditor(current: Inspection) {
    const rules = this.rules;
    const sensor = rules.target === "observations";
    const wide = sensor && rules.layout === "wide";
    const availableFields = sensor ? (wide ? sensorFields : longFields)
      : Object.fromEntries(Object.entries(fields).filter(([field]) =>
        field !== "medication_events" || current.preset === "headache_insights_v1"));
    const options: [string, string][] = current.headers.map((value, index) => [String(index), `${index + 1}. ${value || t("(empty header)", this.language)}`]);
    return html`<section>
      <h4>${t("Map columns", this.language)}</h4>
      <details><summary>${t("Sample from the file", this.language)}</summary>
        ${current.sample.map((row) => html`<p>${t("Row", this.language)} ${row.row} · ${row.cells.join(" | ")}</p>`)}
      </details>
      <div class="row">
        ${this.select(t("Saved profile", this.language), [["", t("Choose a matching profile", this.language)],
          ...this.profiles.filter((profile) => profile.signature === current.signature
            && profile.target === (rules.target ?? "episodes") && (!sensor || profile.layout === (rules.layout ?? "long"))).map(
            ({ name }): [string, string] => [name, name])], this.selectedProfile, (name) => {
              if (name) void this.run(() => this.loadProfile(name));
              else this.selectedProfile = "";
            })}
        <button @click=${this.saveProfile}>${t("Save / duplicate profile", this.language)}</button>
      </div>
      <div class="grid">
        ${Object.entries(availableFields).map(([field, label]) => {
          const selected = rules.mapping[field];
          if (groupFields.has(field)) return html`<label>${t(label, this.language)}<select multiple size="3"
            @change=${(event: Event) => {
              const mapping = { ...rules.mapping };
              const values = Array.from((event.target as HTMLSelectElement).selectedOptions, (option) => Number(option.value));
              if (values.length) mapping[field] = values;
              else delete mapping[field];
              this.changeRules({ mapping });
            }}>
            ${options.map(([value, name]) => html`<option value=${value}
              .selected=${live((Array.isArray(selected) ? selected : [selected]).includes(Number(value)))}>${name}</option>`)}
          </select></label>`;
          return this.select(label, [["", t("Skip", this.language)], ...options], String(selected ?? ""), (value) => {
            const mapping = { ...rules.mapping };
            if (value) mapping[field] = Number(value);
            else delete mapping[field];
            this.changeRules({ mapping });
          });
        })}
      </div>
      ${sensor ? this.sensorMapping(wide, options) : nothing}
      <details><summary>${t("Dates, numbers and labels", this.language)}</summary><div class="grid">
        ${this.select(t("Date format", this.language), [["iso", "ISO 8601"], ["dmy_dash_short", t("d-m-yy hh:mm", this.language)],
          ["dmy_slash", t("d/m/yyyy hh:mm", this.language)], ["dmy_dash", t("d-m-yyyy hh:mm", this.language)],
          ["mdy_slash", t("m/d/yyyy hh:mm", this.language)], ["mdy_slash_short", t("m/d/yy hh:mm", this.language)],
          ["mdy_ampm", t("m/d/yyyy h:mm AM/PM", this.language)]],
          rules.date_format, (date_format) => this.changeRules({ date_format }))}
        ${!sensor ? this.select(t("Duration unit", this.language), [["minutes", t("Minutes", this.language)], ["hours", t("Hours", this.language)], ["hh:mm", t("hh:mm", this.language)],
          ["hours_minutes", "3h 33m"]], rules.duration_unit, (duration_unit) => this.changeRules({ duration_unit })) : nothing}
        ${this.select(t("Decimal separator", this.language), [[".", t("Dot", this.language)], [",", t("Comma", this.language)]], rules.decimal, (decimal) => this.changeRules({ decimal }))}
        ${this.input(t("Time zone", this.language), rules.timezone || this.zone, (timezone) => this.changeRules({ timezone }))}
        ${this.select(t("Ambiguous local time", this.language), [["reject", t("Ask for correction", this.language)], ["earlier", t("First occurrence", this.language)],
          ["later", t("Second occurrence", this.language)]], rules.dst, (dst) => this.changeRules({ dst }))}
        ${!sensor ? this.input(t("Maximum pain score in source (1–100)", this.language), rules.pain_scale, (value) => this.changeRules({ pain_scale: Number(value) }), "number") : nothing}
        ${!sensor ? this.input(t("Label separator", this.language), rules.tag_separator, (tag_separator) => this.changeRules({ tag_separator })) : nothing}
        ${this.input(t("Unknown values (semicolon-separated)", this.language), rules.missing.join(";"), (value) => this.changeRules({
          missing: value.split(";").map((part) => part.trim()).filter(Boolean),
        }))}
        ${!sensor ? this.input(t("Type aliases (old=new; old=new)", this.language),
          Object.entries(rules.category_aliases ?? {}).map(([from, to]) => `${from}=${to}`).join("; "),
          (value) => this.changeRules({ category_aliases: Object.fromEntries(value.split(";").map(
            (pair) => pair.split("=", 2).map((part) => part.trim()),
          ).filter(([from, to]) => from && to)) })) : nothing}
        ${!sensor ? this.input(t("Source name for stable record IDs", this.language), rules.source ?? "", (value) => this.changeRules({ source: value.trim() || undefined })) : nothing}
      </div></details>
      <button @click=${() => this.run(() => this.makePreview())}>${t("Preview import", this.language)}</button>
    </section>`;
  }

  private sensorMapping(wide: boolean, options: [string, string][]) {
    const defaults = this.rules.observation_defaults ?? {};
    const columns = this.rules.wide_columns ?? [];
    const fixed = (label: string, field: keyof NonNullable<Rules["observation_defaults"]>) =>
      this.input(label, defaults[field] ?? "", (value) => this.changeRules({
        observation_defaults: { ...defaults, [field]: value.trim() },
      }));
    const edit = (index: number, patch: Partial<WideColumn>) => this.changeRules({
      wide_columns: columns.map((column, i) => i === index ? { ...column, ...patch } : column),
    });
    return html`<section>
      <div class="grid">
        ${fixed(t("Fixed source name", this.language), "source")}
        ${!wide ? html`${fixed(t("Fixed measurement category", this.language), "metric")}${fixed(t("Fixed unit", this.language), "unit")}` : nothing}
      </div>
      ${wide ? html`<h4>${t("Measurement columns", this.language)}</h4>
        ${columns.map((item, index) => html`<div class="grid">
          ${this.select(`${t("Measurement column", this.language)} ${index + 1}`, [["", t("Choose column", this.language)], ...options],
            item.column < 0 ? "" : String(item.column),
            (value) => edit(index, { column: value ? Number(value) : -1 }))}
          ${this.input(`${t("Measurement category", this.language)} ${index + 1}`, item.metric, (metric) => edit(index, { metric }))}
          ${this.input(`${t("Unit", this.language)} ${index + 1}`, item.unit, (unit) => edit(index, { unit }))}
          <button @click=${() => this.changeRules({ wide_columns: columns.filter((_, i) => i !== index) })}>
            ${t("Measurement column", this.language)} ${index + 1} ${t("Remove", this.language)}</button>
        </div>`)}
        <button ?disabled=${columns.length >= 8} @click=${() => this.changeRules({
          wide_columns: [...columns, { column: -1, metric: "", unit: "" }],
        })}>${t("Add measurement column", this.language)}</button>` : nothing}
    </section>`;
  }

  private observationText(row: Observation) {
    return html`${sourceTime(row.measured_at, row.offset_minutes, this.language)} · ${row.source} · ${row.metric}
      · ${row.value == null ? t("Unknown value", this.language) : row.value.toLocaleString(locale(this.language))} ${row.unit}
      ${row.quality ? html` ${t("· quality:", this.language)} ${row.quality}` : nothing}`;
  }

  private previewRow(row: Row) {
    const current = this.inspection!;
    return html`<article>
      <strong>${t("Row", this.language)} ${row.row}${row.column === undefined ? "" : ` · ${t("column", this.language)} ${row.column + 1}`} · ${t(labels[row.status], this.language)}</strong>
      ${row.observation ? html`<p>${this.observationText(row.observation)}</p>` : nothing}
      ${row.previous_observation ? html`<p>${t("Existing measurement ·", this.language)} ${this.observationText(row.previous_observation)}</p>` : nothing}
      ${row.reason ? html`<p>${t(labels[row.reason] ?? row.reason, this.language)}</p>` : nothing}
      ${row.record ? html`<p>${sourceTime(row.record.start, row.record.offset_minutes, this.language)}
        · ${row.record.end == null ? t("Unknown duration", this.language) : sourceTime(row.record.end, row.record.end_offset_minutes, this.language)}
        ${t("· Pain score", this.language)} ${row.record.pain ?? t("Unknown", this.language)} · ${displayChoices("category", row.record.category, this.language) || t("Unknown type", this.language)}</p>` : nothing}
      ${row.target ? html`<p>${t("Possible match ·", this.language)} ${sourceTime(row.target.start, row.target.offset_minutes, this.language)}
        ${t("· Pain score", this.language)} ${row.target.pain ?? t("Unknown", this.language)} · ${displayChoices("category", row.target.category, this.language) || t("Unknown type", this.language)}</p>` : nothing}
      ${row.status === "new" || row.choices ? this.select(t("Action", this.language),
        (row.choices ?? ["new", "skip"]).map((choice): [string, string] =>
          [choice, choice === "new" ? t("Add as new", this.language) : choice === "update" && row.observation ? t("Update existing measurement", this.language) : t(labels[choice], this.language)]),
        this.decisions[row.key ?? row.row] ?? (row.status === "new" ? "new" : "skip"),
        (choice) => { this.decisions = { ...this.decisions, [row.key ?? row.row]: choice as Decision }; }) : nothing}
      <details><summary>${t("View or correct source values", this.language)}</summary>
        ${Object.entries(row.original).map(([index, value]) => this.input(
          `${Number(index) + 1}. ${current.headers[Number(index)]}`, this.corrections[row.row]?.[index] ?? value, (text) => {
            const edit = this.corrections[row.row] ?? {};
            this.corrections = { ...this.corrections, [row.row]: { ...edit, [index]: text } };
            this.dirty = true;
          }))}
      </details>
    </article>`;
  }

  render() {
    const preview = this.preview;
    const selected = preview ? this.selectedCount(preview) : 0;
    return html`<section>
      <h3>${t("CSV import", this.language)}</h3>
      <p>${t("Up to 192 KiB, 1,000 data rows and 64 columns. Row numbers count CSV records, including quoted line breaks.", this.language)}</p>
      ${this.message ? html`<p role="status">${t(this.message, this.language)}</p>` : nothing}
      ${this.busy ? html`<p role="status">${t("Working…", this.language)}</p>` : nothing}
      <fieldset ?disabled=${this.busy}>
        <legend>${t("File and settings", this.language)}</legend>
        <label>${t("CSV file", this.language)} <input type="file" accept=".csv,.tsv,text/csv,text/tab-separated-values"
          @change=${this.chooseFile}></label>
        ${this.fileName ? html`<p>${this.fileName}</p>` : nothing}
        ${this.parsing()}
        ${this.inspection ? this.mappingEditor(this.inspection) : nothing}
        ${preview && this.inspection ? html`<section><h4>${t("Preview", this.language)}</h4>
          <p>${Object.entries(preview.counts).map(([status, count]) => `${t(labels[status], this.language)} ${count}`).join(" · ")}</p>
          ${this.dirty ? html`<p>${t("Generate a new preview after making changes.", this.language)}</p>` : nothing}
          ${!this.dirty && !selected ? html`<p>${t("No rows selected for processing.", this.language)}</p>` : nothing}
          ${preview.rows.slice(this.page * 20, (this.page + 1) * 20).map((row) => this.previewRow(row))}
          <div class="row">
            <button ?disabled=${!this.page} @click=${() => this.page--}>${t("Previous rows", this.language)}</button>
            <span>${t("Page", this.language)} ${this.page + 1} ${t("of", this.language)} ${Math.ceil(preview.rows.length / 20)}</span>
            <button ?disabled=${(this.page + 1) * 20 >= preview.rows.length} @click=${() => this.page++}>${t("Next rows", this.language)}</button>
            <button ?disabled=${this.dirty || !selected} @click=${() => this.run(() => this.commit())}>${t("Process selected rows", this.language)}</button>
          </div>
        </section>` : nothing}
        <details><summary>${t("Manage import profiles", this.language)}</summary>
          ${this.profiles.map(({ name }) => html`<p>${name} <button @click=${() => {
            if (window.confirm(t("Delete this import profile?", this.language))) void this.run(async () => {
              await this.send("mapping_delete", { name });
              if (name === this.selectedProfile) this.selectedProfile = "";
              await this.refreshLists();
            });
          }}>${t("Delete", this.language)}</button></p>`)}
        </details>
        <details><summary>${t("Stored CSV measurements", this.language)}</summary>
          <button @click=${() => this.run(() => this.refreshObservations())}>${t("Load CSV measurements", this.language)}</button>
          ${this.storedObservations ? html`
            ${this.storedObservations.groups.length ? html`<ul>
              ${this.storedObservations.groups.map((group) => html`<li>${group.source} · ${group.metric} · ${group.unit}
                · ${group.known} ${t("of", this.language)} ${group.count} ${t("known values ·", this.language)} ${new Date(group.first * 1000).toLocaleString(locale(this.language))} ${t("to", this.language)} ${new Date(group.last * 1000).toLocaleString(locale(this.language))}</li>`)}
            </ul><details><summary>${t("Latest", this.language)} ${this.storedObservations.rows.length} ${t("CSV measurements", this.language)}</summary>
              <ul>${this.storedObservations.rows.map((row) => html`<li>${this.observationText(row)}</li>`)}</ul>
            </details>` : html`<p>${t("No CSV measurements have been stored.", this.language)}</p>`}
          ` : nothing}
        </details>
        <details><summary>${t("Previous batches", this.language)}</summary>
          ${this.batches.map((batch) => html`<p>${new Date(batch.created_at! * 1000).toLocaleString(locale(this.language))}
            · ${batch.target === "observations" ? t("Sensor measurements", this.language) : t("Headache attacks", this.language)} · ${batch.created} ${t("added ·", this.language)} ${batch.updated} ${t("updated", this.language)}
            <button @click=${() => this.run(() => this.rollback(batch))}>${t("Undo import", this.language)}</button></p>`)}
        </details>
      </fieldset>
    </section>`;
  }
}

customElements.define("headache-csv-import", HeadacheCsvImport);
