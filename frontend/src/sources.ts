import { LitElement, css, html, nothing } from "lit";
import { live } from "lit/directives/live.js";

type Request = <T>(command: string, args: object) => Promise<T>;
type States = Readonly<Record<string, object>>;
interface Reading {
  status: string;
  value: number | null;
  unit: string | null;
  reported_at: string | null;
  expected_unit?: string;
  fresh_for?: number;
}
interface Mapping {
  source_id?: string;
  entity_id: string;
  attribute: string;
  category: string;
  unit: string;
  stale_minutes: number;
  enabled: boolean;
  collect: boolean;
}
interface Config extends Omit<Mapping, "source_id" | "enabled" | "collect"> {
  id: string;
  enabled: number;
  collect: number;
  reading: Reading;
}
interface Preview { attributes: string[]; reading: Reading }
interface Entity { id: string; name: string }
interface Group {
  revision: number; entity_id: string; category: string; attribute: string; unit: string;
  buckets: number; first: number; last: number;
}
interface Observation {
  revision: number; entity_id: string; category: string; attribute: string; reported_at: number;
  received_at: number; value: number; unit: string; provenance: "live" | "recorder";
}
interface History { groups: Group[]; rows: Observation[] }
interface Backfill { saved: number; available_buckets: number; requested_buckets: number; recorder_rows: number; skipped: number }

function localDate(offset: number) {
  const day = new Date();
  day.setDate(day.getDate() + offset);
  return new Date(day.getTime() - day.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
const stamp = (seconds: number) => new Date(seconds * 1000).toLocaleString();

const blank = (): Mapping => ({
  entity_id: "", attribute: "", category: "", unit: "", stale_minutes: 180, enabled: true, collect: false,
});
const statuses: Record<string, string> = {
  ok: "Beschikbaar", missing: "Geen actuele waarde", unavailable: "Niet beschikbaar",
  unknown: "Onbekende waarde", non_numeric: "Geen numerieke waarde", stale: "Verouderd",
  unit_mismatch: "Eenheid gewijzigd of wijkt af", forbidden: "Leesrecht ontbreekt", disabled: "Uitgeschakeld",
};
const errors: Record<string, string> = {
  source_forbidden: "Je hebt geen leesrecht voor deze entiteit.",
  source_non_numeric: "Kies een numerieke sensorwaarde of een numeriek attribuut.",
  source_unit_mismatch: "De opgegeven eenheid komt niet overeen met de gemelde eenheid.",
  source_duplicate: "Deze entiteit en dit veld zijn al aan dezelfde categorie gekoppeld.",
  source_missing: "Deze entiteit staat niet meer in Home Assistant. Kies een beschikbare entiteit.",
  source_limit: "Je kunt maximaal 32 bronnen koppelen.",
  history_disabled: "Schakel de bron in om Recorder-historie op te halen.",
  history_recorder_unavailable: "Recorder is uitgeschakeld, nog niet klaar of tijdelijk onbereikbaar.",
  history_period: "Kies een geldige periode van maximaal 31 dagen.",
  history_source_changed: "De bron is intussen gewijzigd. Open de historie opnieuw.",
  history_busy: "Er loopt al een Recorder-import voor jouw account.",
  history_too_many_rows: "Deze periode heeft te veel Recorder-rijen. Kies een kortere periode.",
  not_found: "Deze bron bestaat niet meer. Vernieuw het overzicht.",
};

class HeadacheSources extends LitElement {
  static properties = {
    request: { attribute: false }, states: { attribute: false, noAccessor: true },
    configs: { state: true }, draft: { state: true }, busy: { state: true },
    error: { state: true }, message: { state: true }, entities: { state: true },
    more: { state: true }, current: { state: true }, historySource: { state: true }, history: { state: true },
  };
  static styles = css`
    section, article, form { margin: 1rem 0; }
    article { border-top: 1px solid var(--divider-color); padding-top: .75rem; overflow-wrap: anywhere; }
    .row { display: flex; flex-wrap: wrap; align-items: end; gap: .5rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: .65rem; }
    label { display: grid; gap: .25rem; }
    .check { display: flex; align-items: center; gap: .5rem; }
    input, select, button { font: inherit; color: inherit; min-width: 0; padding: .55rem;
      border-radius: .5rem; border: 1px solid var(--divider-color); background: var(--card-background-color); }
    button { min-height: 44px; cursor: pointer; }
    button:disabled { opacity: .6; cursor: default; }
    ul { padding-inline-start: 1.25rem; }
    .muted { color: var(--secondary-text-color); }
  `;

  request?: Request;
  private previousStates?: States;
  private configs: Config[] = [];
  private draft?: Mapping;
  private current?: Preview;
  private historySource?: string;
  private history?: History;
  private entities: Entity[] = [];
  private more = false;
  private busy = false;
  private error = "";
  private message = "";
  private refreshTimer?: ReturnType<typeof setTimeout>;
  private staleTimer?: ReturnType<typeof setTimeout>;
  private revision = 0;

  set states(value: States | undefined) {
    const previous = this.previousStates;
    this.previousStates = value;
    if (!previous || !value || previous === value || !this.isConnected) return;
    if (this.configs.some(({ enabled, entity_id }) => enabled && previous[entity_id] !== value[entity_id])) {
      this.scheduleRefresh();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    void this.run(() => this.reload());
  }

  disconnectedCallback() {
    clearTimeout(this.refreshTimer);
    clearTimeout(this.staleTimer);
    super.disconnectedCallback();
  }

  private send<T>(action: string, args: object = {}) {
    return this.request!<T>("sources_" + action, args);
  }

  private async run(task: () => Promise<void>) {
    if (this.busy || !this.request || !this.isConnected) return;
    this.busy = true;
    this.error = "";
    this.message = "";
    try {
      await task();
    } catch (error) {
      this.error = errors[(error as { code?: string }).code ?? ""] ?? "De bronactie kon niet worden uitgevoerd.";
    } finally {
      this.busy = false;
    }
  }

  private scheduleRefresh() {
    if (this.refreshTimer) return;
    this.refreshTimer = setTimeout(() => {
      this.refreshTimer = undefined;
      if (!this.isConnected) return;
      if (this.busy) this.scheduleRefresh();
      else void this.reload().catch(() => undefined);
    }, 350);
  }

  private async reload() {
    const revision = ++this.revision;
    const configs = await this.send<Config[]>("list");
    if (revision !== this.revision || !this.isConnected) return;
    this.configs = configs;
    clearTimeout(this.staleTimer);
    const freshUntil = configs.flatMap(({ reading }) =>
      reading.status === "ok" && reading.fresh_for != null ? [reading.fresh_for * 1000] : []);
    if (freshUntil.length && this.isConnected) {
      this.staleTimer = setTimeout(() => this.scheduleRefresh(),
        Math.min(...freshUntil) + 100);
    }
  }

  private edit(source?: Config) {
    this.draft = source ? {
      source_id: source.id, entity_id: source.entity_id, attribute: source.attribute,
      category: source.category, unit: source.unit, stale_minutes: source.stale_minutes,
      enabled: Boolean(source.enabled), collect: Boolean(source.collect),
    } : blank();
    this.entities = [];
    this.more = false;
    this.current = undefined;
    if (source?.reading.status !== "forbidden" && source) void this.run(() => this.loadPreview());
  }

  private patch(changes: Partial<Mapping>, invalidate = false) {
    this.draft = { ...this.draft!, ...changes };
    if (invalidate) this.current = undefined;
  }

  private search(event: SubmitEvent) {
    event.preventDefault();
    const query = String(new FormData(event.currentTarget as HTMLFormElement).get("query") ?? "");
    void this.run(async () => {
      const result = await this.send<{ entities: Entity[]; more: boolean }>("search", { query });
      this.entities = result.entities;
      this.more = result.more;
      if (!result.entities.length) this.message = "Geen leesbare entiteiten gevonden.";
    });
  }

  private async loadPreview() {
    const { entity_id, attribute, unit, stale_minutes } = this.draft!;
    if (entity_id) this.current = await this.send<Preview>("preview", { entity_id, attribute, unit, stale_minutes });
  }

  private async selectEntity(entity_id: string) {
    this.patch({ entity_id, attribute: "", unit: "" }, true);
    this.entities = [];
    this.more = false;
    await this.loadPreview();
  }

  private save(event: SubmitEvent) {
    event.preventDefault();
    const draft = this.draft!;
    void this.run(async () => {
      await this.send("save", draft);
      this.draft = undefined;
      this.current = undefined;
      await this.reload();
      this.message = "Bronkoppeling opgeslagen.";
    });
  }

  private removeSource(source: Config) {
    if (!window.confirm("Deze bronkoppeling en de lokaal opgeslagen metingen verwijderen?")) return;
    void this.run(async () => {
      await this.send("delete", { source_id: source.id });
      if (this.draft?.source_id === source.id) this.draft = undefined;
      if (this.historySource === source.id) {
        this.historySource = undefined;
        this.history = undefined;
      }
      await this.reload();
      this.message = "Bronkoppeling verwijderd.";
    });
  }

  private async openHistory(source: Config) {
    this.historySource = source.id;
    this.history = undefined;
    this.history = await this.send<History>("history", { source_id: source.id });
  }

  private backfill(event: SubmitEvent, source: Config) {
    event.preventDefault();
    const form = new FormData(event.currentTarget as HTMLFormElement);
    const start = new Date(`${form.get("start")}T00:00`).getTime() / 1000;
    const end = new Date(`${form.get("end")}T00:00`).getTime() / 1000;
    if (!window.confirm("Beschikbare Recorder-historie voor deze bron lokaal opslaan?")) return;
    void this.run(async () => {
      const result = await this.send<Backfill>("backfill", { source_id: source.id, start, end, confirmed: true });
      await this.openHistory(source);
      this.message = `${result.saved} uurwaarden toegevoegd of bijgewerkt. Recorder leverde geldige waarden voor ${result.available_buckets} van ${result.requested_buckets} uurvakken. ${result.skipped} onbruikbare rijen overgeslagen.`;
    });
  }

  private clearHistory(source: Config) {
    if (!window.confirm("Alle lokaal opgeslagen metingen van deze koppeling verwijderen?")) return;
    void this.run(async () => {
      await this.send("history_clear", { source_id: source.id, confirmed: true });
      this.history = undefined;
      if (source.reading.status !== "forbidden") await this.openHistory(source);
      this.message = "De lokaal opgeslagen metingen zijn verwijderd.";
    });
  }

  private historyPanel(source: Config) {
    const snapshot = this.history;
    return html`<section>
      <h4>Opgeslagen metingen · ${source.category}</h4>
      <p class="muted">De laatste geldige HA-waarde per UTC-uur. Onbekende uren blijven leeg.</p>
      ${snapshot?.groups.length ? html`<ul>
        ${snapshot.groups.map((group) => html`<li>${group.category} · ${group.entity_id}${group.attribute ? ` · ${group.attribute}` : ""}
          · ${group.unit || "eenheid onbekend"} · ${group.buckets} uurwaarden · ${stamp(group.first)} tot ${stamp(group.last)}</li>`)}
      </ul>
      <details><summary>Laatste ${snapshot.rows.length} uurwaarden</summary><ul>
        ${snapshot.rows.map((row) => html`<li>${stamp(row.reported_at)} · ${row.category} · ${row.value.toLocaleString()}
          ${row.unit} · ${row.provenance === "live" ? "Live via HA" : "Uit Recorder"}</li>`)}
      </ul></details>` : snapshot ? html`<p>Voor deze bron zijn geen leesbare metingen opgeslagen.</p>` : nothing}
      ${source.enabled && source.reading.status !== "forbidden" ? html`
        <form class="row" @submit=${(event: SubmitEvent) => this.backfill(event, source)}>
          <label>Recorder vanaf <input name="start" type="date" required .value=${localDate(-7)}></label>
          <label>Recorder tot (exclusief) <input name="end" type="date" required .value=${localDate(1)}></label>
          <button>Recorder-historie ophalen</button>
        </form>` : nothing}
      <div class="row">
        <button @click=${() => this.run(() => this.openHistory(source))}>Historie vernieuwen</button>
        <button @click=${() => this.clearHistory(source)}>Opgeslagen metingen wissen</button>
        <button @click=${() => { this.historySource = undefined; this.history = undefined; }}>Historie sluiten</button>
      </div>
    </section>`;
  }

  private reading(value: Reading) {
    return html`<p>
      ${statuses[value.status] ?? value.status}
      ${value.value != null ? html` · ${value.value.toLocaleString()} ${value.unit ?? "· eenheid onbekend"}` : nothing}
      ${value.expected_unit ? html` · HA meldt ${value.unit}, ingesteld is ${value.expected_unit}` : nothing}
      ${value.reported_at ? html` · Door HA gemeld op ${new Date(value.reported_at).toLocaleString()}` : nothing}
    </p>`;
  }

  private editor(draft: Mapping) {
    const attributes = new Set(this.current?.attributes ?? []);
    if (draft.attribute) attributes.add(draft.attribute);
    return html`
      <section>
        <h4>${draft.source_id ? "Bron aanpassen" : "Bron koppelen"}</h4>
        <form class="row" @submit=${this.search}>
          <label>Zoek op naam of entiteits-ID <input name="query" maxlength="160"></label>
          <button>Entiteiten zoeken</button>
        </form>
        ${this.entities.length ? html`<ul>
          ${this.entities.map(({ id, name }) => html`<li><button @click=${() => this.run(() => this.selectEntity(id))}>
            ${name} <span class="muted">(${id})</span></button></li>`)}
        </ul>` : nothing}
        ${this.more ? html`<p>Verfijn de zoekterm voor meer resultaten.</p>` : nothing}
        <form @submit=${this.save}>
          <div class="grid">
            <label>Entiteits-ID <input required maxlength="160" placeholder="sensor.voorbeeld"
              .value=${live(draft.entity_id)} @change=${(event: Event) => {
                const entity_id = (event.target as HTMLInputElement).value.trim();
                if (entity_id !== draft.entity_id) this.patch({ entity_id, attribute: "", unit: "" }, true);
              }}></label>
            <label>Waarde of attribuut
              <select @change=${(event: Event) => {
                this.patch({ attribute: (event.target as HTMLSelectElement).value, unit: "" });
                void this.run(() => this.loadPreview());
              }}>
                <option value="" .selected=${live(!draft.attribute)}>Entiteitswaarde</option>
                ${Array.from(attributes, (name) => html`<option value=${name}
                  .selected=${live(name === draft.attribute)}>${name}</option>`)}
              </select>
            </label>
            <label>Eigen meetcategorie <input required maxlength="80" placeholder="Bijvoorbeeld slaapduur"
              .value=${live(draft.category)} @input=${(event: Event) => this.patch({ category: (event.target as HTMLInputElement).value })}></label>
            <label>Eenheid (optioneel) <input maxlength="48" placeholder="Gebruik de eenheid van HA"
              .value=${live(draft.unit)} @input=${(event: Event) => this.patch({ unit: (event.target as HTMLInputElement).value })}></label>
            <label>Verouderd na (minuten) <input type="number" min="1" max="10080" required
              .value=${live(String(draft.stale_minutes))}
              @input=${(event: Event) => this.patch({ stale_minutes: Number((event.target as HTMLInputElement).value) })}></label>
            <label class="check"><input type="checkbox" .checked=${live(draft.enabled)}
              @change=${(event: Event) => this.patch({ enabled: (event.target as HTMLInputElement).checked })}>Ingeschakeld</label>
            <label class="check"><input type="checkbox" .checked=${live(draft.collect)}
              @change=${(event: Event) => this.patch({ collect: (event.target as HTMLInputElement).checked })}>Nieuwe metingen lokaal bewaren</label>
          </div>
          <div class="row">
            <button type="button" @click=${() => this.run(() => this.loadPreview())}>Waarde bekijken</button>
            <button>Bron opslaan</button>
            <button type="button" @click=${() => { this.draft = undefined; this.current = undefined; }}>Annuleren</button>
          </div>
          ${this.current ? this.reading(this.current.reading) : nothing}
        </form>
      </section>`;
  }

  render() {
    return html`<section>
      <h3>Mijn HA-bronnen</h3>
      <p class="muted">Bronnen zijn optioneel. Je ziet de actuele HA-waarde en het tijdstip waarop HA de waarde meldde.</p>
      ${this.error ? html`<p role="alert">${this.error}</p>` : nothing}
      ${this.message ? html`<p role="status">${this.message}</p>` : nothing}
      ${this.busy ? html`<p role="status">Bezig…</p>` : nothing}
      <fieldset ?disabled=${this.busy}>
        <legend>Bronkoppelingen</legend>
        <div class="row">
          <button @click=${() => this.edit()}>Bron toevoegen</button>
          <button @click=${() => this.run(() => this.reload())}>Bronnen vernieuwen</button>
        </div>
        ${this.configs.length ? this.configs.map((source) => html`<article>
          <strong>${source.category}</strong>
          <p>${source.entity_id}${source.attribute ? ` · ${source.attribute}` : ""}</p>
          ${this.reading(source.reading)}
          <p class="muted">${source.collect && source.enabled ? "Lokale opslag aan" : "Lokale opslag uit"}</p>
          <div class="row">
            <button @click=${() => this.edit(source)}>Bron aanpassen</button>
            <button @click=${() => this.run(() => this.openHistory(source))}>Historie bekijken</button>
            <button @click=${() => this.removeSource(source)}>Bron verwijderen</button>
          </div>
          ${source.id === this.historySource ? this.historyPanel(source) : nothing}
        </article>`) : html`<p>Je hebt nog geen bronnen gekoppeld.</p>`}
        ${this.draft ? this.editor(this.draft) : nothing}
      </fieldset>
    </section>`;
  }
}
customElements.define("headache-insights-sources", HeadacheSources);
