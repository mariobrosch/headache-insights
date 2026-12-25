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
  start: "Start (verplicht)", start_time: "Starttijd apart", start_offset: "Startoffset (minuten of +uu:mm)",
  end: "Einde", end_time: "Eindtijd apart", end_offset: "Eindoffset (minuten of +uu:mm)",
  duration: "Duur", pain: "Pijnscore", category: "Zelfgerapporteerd type", location: "Pijnlocatie",
  symptoms: "Symptomen", prodrome: "Voorafgaande verschijnselen", factors: "Vermoedelijke factoren",
  impact: "Activiteit of impact", medication: "Gemelde medicatie", relief: "Ervaren verlichting",
  notes: "Notitie", record_id: "Stabiele bronrecord-ID", timezone: "Tijdzone per rij",
};
const sensorFields = {
  start: "Meettijdstip (verplicht)", start_time: "Tijd apart", start_offset: "UTC-offset (minuten of +uu:mm)",
  source: "Bronkolom", quality: "Kwaliteit (optioneel)",
};
const longFields = { ...sensorFields, metric: "Meetcategorie", value: "Meetwaarde", unit: "Eenheid" };
const groupFields = new Set(["location", "symptoms", "prodrome", "factors", "impact", "medication", "relief"]);
const labels: Record<string, string> = {
  new: "Nieuw", duplicate: "Dubbel", invalid: "Ongeldig", conflict: "Conflict",
  removed: "Eerder verwijderd", update: "Bestaande registratie bijwerken", skip: "Overslaan",
  measurement_source_required: "Koppel een bronkolom of vul een vaste bronnaam in.",
  measurement_columns_required: "Koppel de waarde en kies een meetcategorie en eenheid.",
  measurement_wide_columns: "Kies per meetkolom een verschillende kolom en categorie. Vul ook de eenheid in.",
  measurement_metadata: "Bron, meetcategorie of eenheid ontbreekt of is te lang.",
  measurement_invalid_value: "De waarde is geen geldig eindig getal.",
  measurement_future: "Het meettijdstip ligt in de toekomst.",
  measurement_limit: "Kies maximaal 4000 metingen per bestand.",
  measurement_in_file_conflict: "Dezelfde bron, categorie en tijd staan met verschillende gegevens in het bestand.",
  measurement_existing_conflict: "Er staat al een andere meting voor deze bron, categorie en tijd.",
  csv_size: "Kies een CSV van maximaal 192 KiB.",
  csv_encoding: "De tekstcodering klopt niet. Kies de codering van je bestand.",
  csv_limits: "De CSV overschrijdt de limiet voor rijen, kolommen of veldlengte.",
  csv_malformed: "De CSV bevat een onjuist geciteerd veld.",
  csv_open_headers: "De kolommen horen niet bij Headache Insights v1. Kies anders Generieke CSV.",
  csv_header: "De gekozen headerregel is niet gevonden.",
  csv_empty: "Er zijn geen gegevensrijen.",
  csv_data_start: "De eerste gegevensregel moet na de headerregel komen.",
  csv_headers_changed: "De kolommen zijn veranderd. Controleer en koppel ze opnieuw.",
  csv_mapping_start: "Koppel een kolom aan Start.",
  csv_mapping_column: "Een gekoppelde kolom ontbreekt.",
  csv_missing_start: "Begintijd ontbreekt.",
  csv_incomplete_end: "Einddatum ontbreekt.",
  csv_invalid_duration: "Duur past niet bij de gekozen eenheid of notatie.",
  csv_duration_conflict: "Eindtijd en duur spreken elkaar tegen.",
  csv_invalid_offset: "Gebruik offsetminuten of een offset zoals +02:00.",
  csv_offset_conflict: "De tijdstempel heeft een andere offset dan de offsetkolom.",
  csv_row_width: "Aantal velden wijkt af van de header.",
  csv_field_length: "Een gekoppeld veld is te lang.",
  csv_in_file_duplicate: "Identieke rij in deze CSV.",
  csv_existing_duplicate: "Al eerder geregistreerd.",
  csv_previously_deleted: "Een eerdere registratie is verwijderd.",
  csv_possible_match: "De tijd of bronrecord-ID komt overeen met een andere registratie.",
  csv_in_file_source: "Dezelfde bronrecord-ID staat meermaals in deze CSV. Corrigeer of splits het bestand.",
  csv_preview_changed: "Het dagboek of de invoer is veranderd. Maak opnieuw een preview.",
  csv_multiple_updates: "Meerdere rijen werken dezelfde registratie bij. Kies één update.",
  invalid_time: "Datum of tijd past niet bij het gekozen formaat.",
  invalid_interval: "Controleer de volgorde en datum van de tijden.",
  ambiguous_local_time: "Lokale tijd is dubbelzinnig of bestaat niet. Gebruik een offset of kies expliciet bij de instellingen.",
  invalid_pain: "Pijnscore past niet bij de gekozen schaal.",
  invalid_timezone: "Gebruik een IANA-tijdzone zoals Europe/Amsterdam.",
};

function sourceTime(timestamp: number, offset: number | null) {
  if (offset == null) return new Date(timestamp * 1000).toLocaleString();
  const wallTime = new Date((timestamp + offset * 60) * 1000).toLocaleString(undefined, { timeZone: "UTC" });
  const absolute = Math.abs(offset);
  const hh = String(Math.floor(absolute / 60)).padStart(2, "0");
  const mm = String(absolute % 60).padStart(2, "0");
  return `${wallTime} · UTC${offset < 0 ? "-" : "+"}${hh}:${mm}`;
}

class HeadacheCsvImport extends LitElement {
  static properties = {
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
      this.message = labels[(error as { code?: string }).code ?? ""] ?? "De importactie is niet uitgevoerd.";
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
    const name = window.prompt("Naam van het importprofiel", this.selectedProfile)?.trim();
    if (!name || name.length > 60) return;
    if (this.profiles.some((profile) => profile.name === name)
      && !window.confirm("Dit importprofiel overschrijven?")) return;
    void this.run(async () => {
      await this.send("mapping_save", { ...this.fileArgs(), name });
      this.selectedProfile = name;
      await this.refreshLists();
      this.message = "Importprofiel opgeslagen.";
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
    if (!window.confirm(`${selected} geselecteerde ${this.rules.target === "observations" ? "metingen" : "rijen"} verwerken? Alle overige rijen worden overgeslagen.`)) return;
    const result = await this.send<Batch>("commit", {
      ...this.fileArgs(), corrections: this.corrections, decisions: this.decisions,
      token: this.preview.token, confirmed: true,
    });
    this.preview = undefined;
    this.corrections = {};
    if (result.target === "observations") await this.refreshObservations();
    else this.dispatchEvent(new Event("diary-changed"));
    await this.refreshLists();
    this.message = `${result.created} toegevoegd, ${result.updated} bijgewerkt, ${result.skipped} overgeslagen.`;
  }

  private async refreshObservations() {
    this.storedObservations = await this.send<StoredObservations>("observations");
  }

  private async rollback(batch: Batch) {
    const batch_id = batch.batch_id!;
    if (!window.confirm("De wijzigingen uit deze batch terugdraaien?")) return;
    const result = await this.send<{ undone: number; conflicts: string[] }>("rollback", { batch_id, confirmed: true });
    if (result.conflicts.length) {
      this.message = `${result.conflicts.length} metingen of registraties zijn later gewijzigd of verwijderd. De batch is niet teruggedraaid.`;
      return;
    }
    this.dirty = true;
    if (batch.target === "observations") await this.refreshObservations();
    else this.dispatchEvent(new Event("diary-changed"));
    await this.refreshLists();
    this.message = result.undone === 1 ? "1 wijziging teruggedraaid." : `${result.undone} wijzigingen teruggedraaid.`;
  }

  private select(label: string, entries: [string, string][], current: string, change: (value: string) => void) {
    return html`<label>${label}<select @change=${(event: Event) => change((event.target as HTMLSelectElement).value)}>
      ${entries.map(([value, name]) => html`<option value=${value} .selected=${live(value === current)}>${name}</option>`)}
    </select></label>`;
  }

  private input(label: string, value: string | number, change: (value: string) => void, type = "text") {
    return html`<label>${label}<input type=${type} .value=${live(String(value))}
      @change=${(event: Event) => change((event.target as HTMLInputElement).value)}></label>`;
  }

  private parsing() {
    const rules = this.rules;
    return html`
      <div class="grid">
        ${this.select("Importtype", [["episodes", "Hoofdpijnaanvallen"], ["observations", "Historische sensormetingen"]],
          rules.target ?? "episodes", (target) => this.changeTarget({ target: target as Target, preset: target === "episodes" ? "migraine_buddy" : "generic" }))}
        ${rules.target === "observations" ? this.select("Indeling",
          [["long", "Long-form (één meting per rij)"], ["wide", "Wide-form (meerdere meetkolommen)"]],
          rules.layout ?? "long", (layout) => this.changeTarget({ layout: layout as Layout })) : this.select("Preset", [["generic", "Generieke CSV"], ["migraine_buddy", "Migraine Buddy (NL/EN)"],
          ["headache_insights_v1", "Headache Insights v1"]],
          rules.preset, (preset) => this.changeRules({ preset, header: undefined, data_start: undefined, delimiter: undefined, duration_unit: preset === "migraine_buddy" ? "hours_minutes" : "minutes", decimal: "." }, true))}
        ${this.select("Tekstcodering", [["utf-8-sig", "UTF-8"], ["cp1252", "Windows-1252"], ["iso-8859-1", "ISO-8859-1"]],
          rules.encoding, (encoding) => this.changeRules({ encoding }, true))}
        ${this.select("Scheidingsteken", [["", "Automatisch"], [",", "Komma"], [";", "Puntkomma"], ["\t", "Tab"]],
          rules.delimiter ?? "", (delimiter) => this.changeRules({ delimiter: delimiter || undefined, header: undefined, data_start: undefined }, true))}
        ${this.input("Headerregel", rules.header ?? "", (value) => this.changeRules({ header: value ? Number(value) : undefined, data_start: undefined }, true), "number")}
        ${this.input("Eerste gegevensregel", rules.data_start ?? "", (value) => this.changeRules({ data_start: value ? Number(value) : undefined }, true), "number")}
      </div>
      <button ?disabled=${!this.file} @click=${() => this.run(() => this.inspectFile())}>CSV lezen</button>`;
  }

  private mappingEditor(current: Inspection) {
    const rules = this.rules;
    const sensor = rules.target === "observations";
    const wide = sensor && rules.layout === "wide";
    const availableFields = sensor ? (wide ? sensorFields : longFields) : fields;
    const options: [string, string][] = current.headers.map((value, index) => [String(index), `${index + 1}. ${value || "(lege header)"}`]);
    return html`<section>
      <h4>Kolommen koppelen</h4>
      <details><summary>Voorbeeld uit het bestand</summary>
        ${current.sample.map((row) => html`<p>Rij ${row.row} · ${row.cells.join(" | ")}</p>`)}
      </details>
      <div class="row">
        ${this.select("Opgeslagen profiel", [["", "Kies een passend profiel"],
          ...this.profiles.filter((profile) => profile.signature === current.signature
            && profile.target === (rules.target ?? "episodes") && (!sensor || profile.layout === (rules.layout ?? "long"))).map(
            ({ name }): [string, string] => [name, name])], this.selectedProfile, (name) => {
              if (name) void this.run(() => this.loadProfile(name));
              else this.selectedProfile = "";
            })}
        <button @click=${this.saveProfile}>Profiel opslaan / dupliceren</button>
      </div>
      <div class="grid">
        ${Object.entries(availableFields).map(([field, label]) => {
          const selected = rules.mapping[field];
          if (groupFields.has(field)) return html`<label>${label}<select multiple size="3"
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
          return this.select(label, [["", "Overslaan"], ...options], String(selected ?? ""), (value) => {
            const mapping = { ...rules.mapping };
            if (value) mapping[field] = Number(value);
            else delete mapping[field];
            this.changeRules({ mapping });
          });
        })}
      </div>
      ${sensor ? this.sensorMapping(wide, options) : nothing}
      <details><summary>Datums, getallen en labels</summary><div class="grid">
        ${this.select("Datumformaat", [["iso", "ISO 8601"], ["dmy_dash_short", "d-m-jj uu:mm"],
          ["dmy_slash", "d/m/jjjj uu:mm"], ["dmy_dash", "d-m-jjjj uu:mm"],
          ["mdy_slash", "m/d/jjjj uu:mm"], ["mdy_slash_short", "m/d/jj uu:mm"],
          ["mdy_ampm", "m/d/jjjj u:mm AM/PM"]],
          rules.date_format, (date_format) => this.changeRules({ date_format }))}
        ${!sensor ? this.select("Duureenheid", [["minutes", "Minuten"], ["hours", "Uren"], ["hh:mm", "uu:mm"],
          ["hours_minutes", "3h 33m"]], rules.duration_unit, (duration_unit) => this.changeRules({ duration_unit })) : nothing}
        ${this.select("Decimaalteken", [[".", "Punt"], [",", "Komma"]], rules.decimal, (decimal) => this.changeRules({ decimal }))}
        ${this.input("Tijdzone", rules.timezone || this.zone, (timezone) => this.changeRules({ timezone }))}
        ${this.select("Dubbele lokale tijd", [["reject", "Vraag correctie"], ["earlier", "Eerste voorkomen"],
          ["later", "Tweede voorkomen"]], rules.dst, (dst) => this.changeRules({ dst }))}
        ${!sensor ? this.input("Maximum bronschaal pijn (1–100)", rules.pain_scale, (value) => this.changeRules({ pain_scale: Number(value) }), "number") : nothing}
        ${!sensor ? this.input("Labels scheiden op", rules.tag_separator, (tag_separator) => this.changeRules({ tag_separator })) : nothing}
        ${this.input("Onbekende waarden (;-gescheiden)", rules.missing.join(";"), (value) => this.changeRules({
          missing: value.split(";").map((part) => part.trim()).filter(Boolean),
        }))}
        ${!sensor ? this.input("Type-aliases (oud=nieuw; oud=nieuw)",
          Object.entries(rules.category_aliases ?? {}).map(([from, to]) => `${from}=${to}`).join("; "),
          (value) => this.changeRules({ category_aliases: Object.fromEntries(value.split(";").map(
            (pair) => pair.split("=", 2).map((part) => part.trim()),
          ).filter(([from, to]) => from && to)) })) : nothing}
        ${!sensor ? this.input("Bronnaam voor stabiele record-ID’s", rules.source ?? "", (value) => this.changeRules({ source: value.trim() || undefined })) : nothing}
      </div></details>
      <button @click=${() => this.run(() => this.makePreview())}>Importpreview maken</button>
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
        ${fixed("Vaste bronnaam", "source")}
        ${!wide ? html`${fixed("Vaste meetcategorie", "metric")}${fixed("Vaste eenheid", "unit")}` : nothing}
      </div>
      ${wide ? html`<h4>Meetkolommen</h4>
        ${columns.map((item, index) => html`<div class="grid">
          ${this.select(`Meetkolom ${index + 1}`, [["", "Kies kolom"], ...options],
            item.column < 0 ? "" : String(item.column),
            (value) => edit(index, { column: value ? Number(value) : -1 }))}
          ${this.input(`Meetcategorie ${index + 1}`, item.metric, (metric) => edit(index, { metric }))}
          ${this.input(`Eenheid ${index + 1}`, item.unit, (unit) => edit(index, { unit }))}
          <button @click=${() => this.changeRules({ wide_columns: columns.filter((_, i) => i !== index) })}>
            Meetkolom ${index + 1} verwijderen</button>
        </div>`)}
        <button ?disabled=${columns.length >= 8} @click=${() => this.changeRules({
          wide_columns: [...columns, { column: -1, metric: "", unit: "" }],
        })}>Meetkolom toevoegen</button>` : nothing}
    </section>`;
  }

  private observationText(row: Observation) {
    return html`${sourceTime(row.measured_at, row.offset_minutes)} · ${row.source} · ${row.metric}
      · ${row.value == null ? "Onbekende waarde" : row.value.toLocaleString()} ${row.unit}
      ${row.quality ? html` · kwaliteit: ${row.quality}` : nothing}`;
  }

  private previewRow(row: Row) {
    const current = this.inspection!;
    return html`<article>
      <strong>Rij ${row.row}${row.column === undefined ? "" : ` · kolom ${row.column + 1}`} · ${labels[row.status]}</strong>
      ${row.observation ? html`<p>${this.observationText(row.observation)}</p>` : nothing}
      ${row.previous_observation ? html`<p>Bestaande meting · ${this.observationText(row.previous_observation)}</p>` : nothing}
      ${row.reason ? html`<p>${labels[row.reason] ?? row.reason}</p>` : nothing}
      ${row.record ? html`<p>${sourceTime(row.record.start, row.record.offset_minutes)}
        · ${row.record.end == null ? "Duur onbekend" : sourceTime(row.record.end, row.record.end_offset_minutes)}
        · Pijnscore ${row.record.pain ?? "onbekend"} · ${row.record.category || "Type onbekend"}</p>` : nothing}
      ${row.target ? html`<p>Mogelijke match · ${sourceTime(row.target.start, row.target.offset_minutes)}
        · Pijnscore ${row.target.pain ?? "onbekend"} · ${row.target.category || "Type onbekend"}</p>` : nothing}
      ${row.status === "new" || row.choices ? this.select("Actie",
        (row.choices ?? ["new", "skip"]).map((choice): [string, string] =>
          [choice, choice === "new" ? "Als nieuw toevoegen" : choice === "update" && row.observation ? "Bestaande meting bijwerken" : labels[choice]]),
        this.decisions[row.key ?? row.row] ?? (row.status === "new" ? "new" : "skip"),
        (choice) => { this.decisions = { ...this.decisions, [row.key ?? row.row]: choice as Decision }; }) : nothing}
      <details><summary>Bronwaarden bekijken of corrigeren</summary>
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
      <h3>CSV-import</h3>
      <p>Maximaal 192 KiB, 1000 gegevensrijen en 64 kolommen. Rijnummers tellen CSV-records, ook bij geciteerde regeleinden.</p>
      ${this.message ? html`<p role="status">${this.message}</p>` : nothing}
      ${this.busy ? html`<p role="status">Bezig…</p>` : nothing}
      <fieldset ?disabled=${this.busy}>
        <legend>Bestand en instellingen</legend>
        <label>CSV-bestand <input type="file" accept=".csv,.tsv,text/csv,text/tab-separated-values"
          @change=${this.chooseFile}></label>
        ${this.fileName ? html`<p>${this.fileName}</p>` : nothing}
        ${this.parsing()}
        ${this.inspection ? this.mappingEditor(this.inspection) : nothing}
        ${preview && this.inspection ? html`<section><h4>Preview</h4>
          <p>${Object.entries(preview.counts).map(([status, count]) => `${labels[status]} ${count}`).join(" · ")}</p>
          ${this.dirty ? html`<p>Maak een nieuwe preview na je wijzigingen.</p>` : nothing}
          ${!this.dirty && !selected ? html`<p>Geen rijen geselecteerd om te verwerken.</p>` : nothing}
          ${preview.rows.slice(this.page * 20, (this.page + 1) * 20).map((row) => this.previewRow(row))}
          <div class="row">
            <button ?disabled=${!this.page} @click=${() => this.page--}>Vorige rijen</button>
            <span>Pagina ${this.page + 1} van ${Math.ceil(preview.rows.length / 20)}</span>
            <button ?disabled=${(this.page + 1) * 20 >= preview.rows.length} @click=${() => this.page++}>Volgende rijen</button>
            <button ?disabled=${this.dirty || !selected} @click=${() => this.run(() => this.commit())}>Geselecteerde rijen verwerken</button>
          </div>
        </section>` : nothing}
        <details><summary>Importprofielen beheren</summary>
          ${this.profiles.map(({ name }) => html`<p>${name} <button @click=${() => {
            if (window.confirm("Dit importprofiel verwijderen?")) void this.run(async () => {
              await this.send("mapping_delete", { name });
              if (name === this.selectedProfile) this.selectedProfile = "";
              await this.refreshLists();
            });
          }}>Verwijderen</button></p>`)}
        </details>
        <details><summary>Opgeslagen CSV-metingen</summary>
          <button @click=${() => this.run(() => this.refreshObservations())}>CSV-metingen laden</button>
          ${this.storedObservations ? html`
            ${this.storedObservations.groups.length ? html`<ul>
              ${this.storedObservations.groups.map((group) => html`<li>${group.source} · ${group.metric} · ${group.unit}
                · ${group.known} van ${group.count} waarden bekend
                · ${new Date(group.first * 1000).toLocaleString()} tot ${new Date(group.last * 1000).toLocaleString()}</li>`)}
            </ul><details><summary>Laatste ${this.storedObservations.rows.length} CSV-metingen</summary>
              <ul>${this.storedObservations.rows.map((row) => html`<li>${this.observationText(row)}</li>`)}</ul>
            </details>` : html`<p>Er zijn geen CSV-metingen opgeslagen.</p>`}
          ` : nothing}
        </details>
        <details><summary>Eerdere batches</summary>
          ${this.batches.map((batch) => html`<p>${new Date(batch.created_at! * 1000).toLocaleString()}
            · ${batch.target === "observations" ? "Sensormetingen" : "Hoofdpijnaanvallen"} · ${batch.created} toegevoegd · ${batch.updated} bijgewerkt
            <button @click=${() => this.run(() => this.rollback(batch))}>Terugdraaien</button></p>`)}
        </details>
      </fieldset>
    </section>`;
  }
}

customElements.define("headache-csv-import", HeadacheCsvImport);
