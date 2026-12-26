import { locale, t, type Language } from "./i18n";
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
const stamp = (seconds: number, language: Language) => new Date(seconds * 1000).toLocaleString(locale(language));

const blank = (): Mapping => ({
  entity_id: "", attribute: "", category: "", unit: "", stale_minutes: 180, enabled: true, collect: false,
});
const statuses: Record<string, string> = {
  ok: "Available", missing: "No current value", unavailable: "Unavailable",
  unknown: "Unknown value", non_numeric: "Non-numeric value", stale: "Stale",
  unit_mismatch: "Unit changed or does not match", forbidden: "Read access missing", disabled: "Disabled",
};
const errors: Record<string, string> = {
  source_forbidden: "You do not have read access to this entity.",
  source_non_numeric: "Choose a numeric sensor value or attribute.",
  source_unit_mismatch: "The specified unit does not match the reported unit.",
  source_duplicate: "This entity and field are already linked to the same category.",
  source_missing: "This entity is no longer in Home Assistant. Choose an available entity.",
  source_limit: "You can link up to 32 sources.",
  history_disabled: "Enable the source to fetch Recorder history.",
  history_recorder_unavailable: "Recorder is disabled, starting or temporarily unavailable.",
  history_period: "Choose a valid period of up to 31 days.",
  history_source_changed: "The source has changed. Open the history again.",
  history_busy: "A Recorder import is already running for your account.",
  history_too_many_rows: "This period contains too many Recorder rows. Choose a shorter period.",
  not_found: "This source no longer exists. Refresh the list.",
};

class HeadacheSources extends LitElement {
  language: Language = "en";

  static properties = {
    language: { state: true },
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
      this.error = errors[(error as { code?: string }).code ?? ""] ?? t("The source action failed.", this.language);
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
      if (!result.entities.length) this.message = t("No readable entities found.", this.language);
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
      this.message = t("Source link saved.", this.language);
    });
  }

  private removeSource(source: Config) {
    if (!window.confirm(t("Delete this source link and its locally stored measurements?", this.language))) return;
    void this.run(async () => {
      await this.send("delete", { source_id: source.id });
      if (this.draft?.source_id === source.id) this.draft = undefined;
      if (this.historySource === source.id) {
        this.historySource = undefined;
        this.history = undefined;
      }
      await this.reload();
      this.message = t("Source link deleted.", this.language);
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
    if (!window.confirm(t("Store available Recorder history for this source locally?", this.language))) return;
    void this.run(async () => {
      const result = await this.send<Backfill>("backfill", { source_id: source.id, start, end, confirmed: true });
      await this.openHistory(source);
      this.message = t("{saved} hourly values added or updated. Recorder supplied valid values for {available} of {total} hourly slots. {skipped} unusable rows were skipped.", this.language, {
        saved: result.saved, available: result.available_buckets, total: result.requested_buckets, skipped: result.skipped,
      });
    });
  }

  private clearHistory(source: Config) {
    if (!window.confirm(t("Delete all locally stored measurements for this source?", this.language))) return;
    void this.run(async () => {
      await this.send("history_clear", { source_id: source.id, confirmed: true });
      this.history = undefined;
      if (source.reading.status !== "forbidden") await this.openHistory(source);
      this.message = t("Locally stored measurements were deleted.", this.language);
    });
  }

  private historyPanel(source: Config) {
    const snapshot = this.history;
    return html`<section>
      <h4>${t("Stored measurements ·", this.language)} ${source.category}</h4>
      <p class="muted">${t("The last valid Home Assistant value per UTC hour. Unknown hours remain empty.", this.language)}</p>
      ${snapshot?.groups.length ? html`<ul>
        ${snapshot.groups.map((group) => html`<li>${group.category} · ${group.entity_id}${group.attribute ? ` · ${group.attribute}` : ""}
          · ${group.unit || t("unknown unit", this.language)} · ${group.buckets} ${t("hourly values ·", this.language)} ${stamp(group.first, this.language)} ${t("to", this.language)} ${stamp(group.last, this.language)}</li>`)}
      </ul>
      <details><summary>${t("Latest", this.language)} ${snapshot.rows.length} ${t("hourly values", this.language)}</summary><ul>
        ${snapshot.rows.map((row) => html`<li>${stamp(row.reported_at, this.language)} · ${row.category} · ${row.value.toLocaleString(locale(this.language))}
          ${row.unit} · ${row.provenance === "live" ? t("Live via Home Assistant", this.language) : t("From Recorder", this.language)}</li>`)}
      </ul></details>` : snapshot ? html`<p>${t("No readable measurements are stored for this source.", this.language)}</p>` : nothing}
      ${source.enabled && source.reading.status !== "forbidden" ? html`
        <form class="row" @submit=${(event: SubmitEvent) => this.backfill(event, source)}>
          <label>${t("Recorder from", this.language)} <input name="start" type="date" required .value=${localDate(-7)}></label>
          <label>${t("Recorder until (exclusive)", this.language)} <input name="end" type="date" required .value=${localDate(1)}></label>
          <button>${t("Fetch Recorder history", this.language)}</button>
        </form>` : nothing}
      <div class="row">
        <button @click=${() => this.run(() => this.openHistory(source))}>${t("Refresh history", this.language)}</button>
        <button @click=${() => this.clearHistory(source)}>${t("Erase stored measurements", this.language)}</button>
        <button @click=${() => { this.historySource = undefined; this.history = undefined; }}>${t("Close history", this.language)}</button>
      </div>
    </section>`;
  }

  private reading(value: Reading) {
    return html`<p>
      ${t(statuses[value.status] ?? value.status, this.language)}
      ${value.value != null ? html` · ${value.value.toLocaleString(locale(this.language))} ${value.unit ?? t("· unknown unit", this.language)}` : nothing}
      ${value.expected_unit ? html` ${t("· Home Assistant reports", this.language)} ${value.unit}${t(", configured as", this.language)} ${value.expected_unit}` : nothing}
      ${value.reported_at ? html` ${t("· Reported by Home Assistant at", this.language)} ${new Date(value.reported_at).toLocaleString(locale(this.language))}` : nothing}
    </p>`;
  }

  private editor(draft: Mapping) {
    const attributes = new Set(this.current?.attributes ?? []);
    if (draft.attribute) attributes.add(draft.attribute);
    return html`
      <section>
        <h4>${draft.source_id ? t("Edit source", this.language) : t("Link source", this.language)}</h4>
        <form class="row" @submit=${this.search}>
          <label>${t("Search by name or entity ID", this.language)} <input name="query" maxlength="160"></label>
          <button>${t("Search entities", this.language)}</button>
        </form>
        ${this.entities.length ? html`<ul>
          ${this.entities.map(({ id, name }) => html`<li><button @click=${() => this.run(() => this.selectEntity(id))}>
            ${name} <span class="muted">(${id})</span></button></li>`)}
        </ul>` : nothing}
        ${this.more ? html`<p>${t("Refine your search to see more results.", this.language)}</p>` : nothing}
        <form @submit=${this.save}>
          <div class="grid">
            <label>${t("Entity ID", this.language)} <input required maxlength="160" placeholder="${t("sensor.example", this.language)}"
              .value=${live(draft.entity_id)} @change=${(event: Event) => {
                const entity_id = (event.target as HTMLInputElement).value.trim();
                if (entity_id !== draft.entity_id) this.patch({ entity_id, attribute: "", unit: "" }, true);
              }}></label>
            <label>${t("Value or attribute", this.language)}
              <select @change=${(event: Event) => {
                this.patch({ attribute: (event.target as HTMLSelectElement).value, unit: "" });
                void this.run(() => this.loadPreview());
              }}>
                <option value="" .selected=${live(!draft.attribute)}>${t("Entity value", this.language)}</option>
                ${Array.from(attributes, (name) => html`<option value=${name}
                  .selected=${live(name === draft.attribute)}>${name}</option>`)}
              </select>
            </label>
            <label>${t("Custom measurement category", this.language)} <input required maxlength="80" placeholder="${t("For example, sleep duration", this.language)}"
              .value=${live(draft.category)} @input=${(event: Event) => this.patch({ category: (event.target as HTMLInputElement).value })}></label>
            <label>${t("Unit (optional)", this.language)} <input maxlength="48" placeholder="${t("Use the Home Assistant unit", this.language)}"
              .value=${live(draft.unit)} @input=${(event: Event) => this.patch({ unit: (event.target as HTMLInputElement).value })}></label>
            <label>${t("Stale after (minutes)", this.language)} <input type="number" min="1" max="10080" required
              .value=${live(String(draft.stale_minutes))}
              @input=${(event: Event) => this.patch({ stale_minutes: Number((event.target as HTMLInputElement).value) })}></label>
            <label class="check"><input type="checkbox" .checked=${live(draft.enabled)}
              @change=${(event: Event) => this.patch({ enabled: (event.target as HTMLInputElement).checked })}>${t("Enabled", this.language)}</label>
            <label class="check"><input type="checkbox" .checked=${live(draft.collect)}
              @change=${(event: Event) => this.patch({ collect: (event.target as HTMLInputElement).checked })}>${t("Store new measurements locally", this.language)}</label>
          </div>
          <div class="row">
            <button type="button" @click=${() => this.run(() => this.loadPreview())}>${t("View value", this.language)}</button>
            <button>${t("Save source", this.language)}</button>
            <button type="button" @click=${() => { this.draft = undefined; this.current = undefined; }}>${t("Cancel", this.language)}</button>
          </div>
          ${this.current ? this.reading(this.current.reading) : nothing}
        </form>
      </section>`;
  }

  render() {
    return html`<section>
      <h3>${t("My Home Assistant sources", this.language)}</h3>
      <p class="muted">${t("Sources are optional. You can see the current Home Assistant value and when it was reported.", this.language)}</p>
      ${this.error ? html`<p role="alert">${t(this.error, this.language)}</p>` : nothing}
      ${this.message ? html`<p role="status">${this.message}</p>` : nothing}
      ${this.busy ? html`<p role="status">${t("Working…", this.language)}</p>` : nothing}
      <fieldset ?disabled=${this.busy}>
        <legend>${t("Linked sources", this.language)}</legend>
        <div class="row">
          <button @click=${() => this.edit()}>${t("Add source", this.language)}</button>
          <button @click=${() => this.run(() => this.reload())}>${t("Refresh sources", this.language)}</button>
        </div>
        ${this.configs.length ? this.configs.map((source) => html`<article>
          <strong>${source.category}</strong>
          <p>${source.entity_id}${source.attribute ? ` · ${source.attribute}` : ""}</p>
          ${this.reading(source.reading)}
          <p class="muted">${source.collect && source.enabled ? t("Local storage on", this.language) : t("Local storage off", this.language)}</p>
          <div class="row">
            <button @click=${() => this.edit(source)}>${t("Edit source", this.language)}</button>
            <button @click=${() => this.run(() => this.openHistory(source))}>${t("View history", this.language)}</button>
            <button @click=${() => this.removeSource(source)}>${t("Delete source", this.language)}</button>
          </div>
          ${source.id === this.historySource ? this.historyPanel(source) : nothing}
        </article>`) : html`<p>${t("You have no linked sources yet.", this.language)}</p>`}
        ${this.draft ? this.editor(this.draft) : nothing}
      </fieldset>
    </section>`;
  }
}
customElements.define("headache-insights-sources", HeadacheSources);
