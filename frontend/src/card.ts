import { LitElement, css, html, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import "./csv-import";
import "./sources";
import "./pattern-view";
import { analysisStyles, analysisView, type Analysis } from "./analysis-view";
import { reportView, type MonthlyReport } from "./month-report";

interface Hass {
  user?: { id: string };
  connection: object;
  states?: Readonly<Record<string, object>>;
  callWS<T>(message: object): Promise<T>;
}
const fields = {
  category: "Zelfgerapporteerd type", location: "Pijnlocatie", symptoms: "Symptomen",
  prodrome: "Voorafgaande verschijnselen", factors: "Vermoedelijke factoren",
  impact: "Activiteit of impact", medication: "Gemelde medicatie",
  relief: "Ervaren verlichting", notes: "Notitie",
} as const;
type Episode = Record<keyof typeof fields, string> & {
  id: string; version: number; start: number; end: number | null;
  pain: number | null; status: "active" | "closed" | "unknown";
};
interface PatternNotice { category: string; direction: "higher" | "lower"; cases: number; references: number }
interface Dashboard {
  episodes: Episode[];
  active: Episode[];
  more: boolean;
  stats: Record<string, number | null>;
  analysis?: Analysis;
}
const dateKey = (date: Date) => new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  .toISOString().slice(0, 10);
const stamp = (value: number) => new Date(value * 1000).toLocaleString();
const wallTime = (value: number) => {
  const date = new Date(value * 1000);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 23);
};
const messages: Record<string, string> = {
  invalid_interval: "Controleer de tijden. Het einde mag niet vóór de start of in de toekomst liggen.",
  ambiguous_local_time: "Deze lokale tijd is dubbelzinnig of bestaat niet door de klokwisseling. Gebruik een ISO-tijd met expliciete UTC-offset.",
  invalid_time: "Vul een geldige datum en tijd in, bijvoorbeeld 2026-02-01T10:30.",
  invalid_report_month: "Kies een afgesloten kalendermaand.",
  invalid_period: "Kies een geldige periode van maximaal 366 dagen.",
  version_conflict: "Deze aanval is inmiddels gewijzigd. Sluit het formulier en laad de gegevens opnieuw.",
  already_active: "Er loopt al een hoofdpijnaanval.",
  not_loaded: "Headache Insights is nog niet ingesteld of tijdelijk niet beschikbaar.",
  unauthorized: "Meld je opnieuw aan om je dagboek te openen.",
};

class HeadacheInsightsCard extends LitElement {
  static properties = {
    patternNotice: { state: true }, showingPatterns: { state: true }, showingReport: { state: true }, monthlyReport: { state: true },
    data: { state: true }, editor: { state: true }, error: { state: true },
    busy: { state: true }, tick: { state: true }, importing: { state: true }, exportMessage: { state: true }, showingSources: { state: true },
  };
  static styles = [analysisStyles, css`
    ha-card { padding: 1.25rem; }
    h2, h3 { margin: 0 0 .75rem; }
    p { margin: .55rem 0; }
    section, details, article { margin-top: 1rem; }
    .row { display: flex; flex-wrap: wrap; align-items: end; gap: .6rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(10rem,1fr)); gap: .65rem; }
    .metric { padding: .65rem; border: 1px solid var(--divider-color); border-radius: .65rem; }
    .metric strong { display: block; font-size: 1.3rem; }
    label { display: grid; gap: .25rem; }
    form .grid { margin-bottom: .75rem; }
    input, textarea, button { font: inherit; color: inherit; border: 1px solid var(--divider-color);
      background: var(--card-background-color); border-radius: .5rem; padding: .65rem; min-width: 0; }
    button { min-height: 44px; cursor: pointer; }
    button:disabled { opacity: .6; cursor: default; }
    .primary { background: var(--primary-color); color: var(--text-primary-color,#fff); }
    .muted { color: var(--secondary-text-color); }
    article { border-top: 1px solid var(--divider-color); padding-top: .75rem; }
    summary { cursor: pointer; }
  `];

  private current?: Hass;
  private generation = 0;
  private timer?: ReturnType<typeof setInterval>;
  private data?: Dashboard;
  private editor?: Episode | "new";
  private error = "";
  private busy = false;
  private importing = false;
  private showingSources = false;
  private showingReport = false;
  private showingPatterns = false;
  private patternNotice?: PatternNotice;
  private patternTimer?: ReturnType<typeof setTimeout>;
  private patternCheck = 0;
  private patternsChecked = false;
  private monthlyReport?: MonthlyReport;
  private exportMessage = "";
  private exportCursor?: string;
  private exportPart = 1;
  private tick = Date.now();
  private filters?: { from: string; until: string; category: string };
  private readonly zone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  static getStubConfig() { return {}; }
  setConfig(_config: object) {}
  getCardSize() { return 7; }

  set hass(value: Hass) {
    const changed = this.current?.user?.id !== value.user?.id ||
      this.current?.connection !== value.connection;
    this.current = value;
    if (!changed) {
      if (this.showingSources) this.requestUpdate();
      return;
    }
    this.reset();
    if (this.isConnected && value.user) void this.load();
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.current?.user) void this.load();
    this.timer = setInterval(() => {
      if (this.data?.active.length) this.tick = Date.now();
    }, 1000);
  }

  disconnectedCallback() {
    clearInterval(this.timer);
    this.reset();
    super.disconnectedCallback();
  }

  private reset() {
    this.generation++;
    this.resetPatternNotice();
    this.data = undefined;
    this.editor = undefined;
    this.error = "";
    this.busy = false;
    this.filters = undefined;
    this.importing = false;
    this.showingSources = false;
    this.showingReport = false;
    this.showingPatterns = false;
    this.monthlyReport = undefined;
    this.resetExport();
    // Lit owns its DOM and will clear the previous account at the next microtask.
  }

  private period() {
    if (this.filters) return this.filters;
    const now = new Date();
    return {
      from: dateKey(new Date(now.getFullYear(), now.getMonth(), 1)),
      until: dateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)),
      category: "",
    };
  }

  private async request<T>(action: string, args: object) {
    return await this.current!.callWS<T>({ type: "headache_insights/" + action, ...args });
  }

  private async load(more = false) {
    const last = more ? this.data?.episodes.at(-1) : undefined;
    await this.run(async (valid) => {
      await this.fetchPage(valid, last);
    });
  }

  private async fetchPage(valid: () => boolean, last?: Episode) {
    const data = await this.request<Dashboard>("dashboard", {
      ...this.period(), timezone: this.zone, ...(last ? { cursor: [last.start, last.id] } : {}),
    });
    if (!valid()) return;
    if (last && this.data) {
      data.episodes = [...this.data.episodes, ...data.episodes];
      data.analysis = this.data.analysis;
    }
    this.tick = Date.now();
    this.data = data;
    if (!this.patternsChecked) void this.checkPatternNotice();
    if (!last && this.showingReport && this.monthlyReport) {
      await this.fetchMonthlyReport(valid, this.monthlyReport.month);
    }
  }

  private resetPatternNotice() {
    clearTimeout(this.patternTimer);
    this.patternCheck++;
    this.patternsChecked = false;
    this.patternNotice = undefined;
  }

  private async checkPatternNotice() {
    if (!this.isConnected || !this.current?.user) return;
    const generation = this.generation;
    const check = ++this.patternCheck;
    this.patternsChecked = true;
    try {
      if (document.visibilityState === "visible") {
        const data = await this.request<{enabled: boolean; notice: PatternNotice | null}>("sources_pattern_alert_check", {});
        if (generation !== this.generation || check !== this.patternCheck) return;
        if (data.notice) this.patternNotice = data.notice;
        if (!data.enabled) return;
      }
    } catch {
      return;
    }
    this.patternTimer = setTimeout(() => void this.checkPatternNotice(), 15 * 60 * 1000);
  }

  private async fetchMonthlyReport(valid: () => boolean, month?: string) {
    const report = await this.request<MonthlyReport>("monthly_report", {
      timezone: this.zone, ...(month ? { month } : {}),
    });
    if (valid() && this.showingReport) this.monthlyReport = report;
  }

  private toggleReport() {
    this.showingReport = !this.showingReport;
    if (this.showingReport) {
      void this.run((valid) => this.fetchMonthlyReport(valid, this.monthlyReport?.month));
    }
  }

  private selectReportMonth(event: SubmitEvent) {
    event.preventDefault();
    const month = String(new FormData(event.currentTarget as HTMLFormElement).get("report-month"));
    void this.run((valid) => this.fetchMonthlyReport(valid, month));
  }

  private reportSection() {
    const today = new Date();
    const latest = dateKey(new Date(today.getFullYear(), today.getMonth() - 1, 1)).slice(0, 7);
    return html`<section aria-label="Maandoverzicht">
      <h3>Maandoverzicht</h3>
      <button ?disabled=${this.busy} aria-expanded=${this.showingReport} @click=${this.toggleReport}>
        ${this.showingReport ? "Maandoverzicht sluiten" : "Maandoverzicht openen"}
      </button>
      ${this.showingReport ? html`
        <form class="row" @submit=${this.selectReportMonth}>
          <label>Rapportmaand <input type="month" name="report-month" required
            min="1900-01" max=${latest} .value=${this.monthlyReport?.month ?? latest}></label>
          <button ?disabled=${this.busy}>Maand bekijken</button>
        </form>
        ${this.monthlyReport ? reportView(this.monthlyReport) : nothing}
      ` : nothing}
    </section>`;
  }

  private async run(work: (valid: () => boolean) => Promise<void>) {
    if (this.busy || !this.current?.user) return;
    const generation = this.generation;
    const valid = () => generation === this.generation;
    this.busy = true;
    this.error = "";
    try {
      await work(valid);
    } catch (error) {
      if (valid()) this.error = messages[(error as { code?: string }).code ?? ""] ??
        "De actie kon niet worden uitgevoerd. Vernieuw het overzicht en probeer opnieuw.";
    } finally {
      if (valid()) this.busy = false;
    }
  }

  private resetExport() {
    this.exportMessage = "";
    this.exportCursor = undefined;
    this.exportPart = 1;
  }

  private async downloadCsv() {
    await this.run(async (valid) => {
      const cursor = this.exportCursor;
      const result = await this.request<{ csv: string; count: number; cursor: string | null }>(
        "export_csv", cursor ? { cursor } : {},
      );
      if (!valid()) return;
      const part = cursor || result.cursor ? `-deel-${this.exportPart}` : "";
      const url = URL.createObjectURL(new Blob([result.csv], { type: "text/csv;charset=utf-8" }));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `headache-insights${part}.csv`;
      anchor.hidden = true;
      this.renderRoot.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      this.exportCursor = result.cursor ?? undefined;
      this.exportPart = result.cursor ? this.exportPart + 1 : 1;
      this.exportMessage = result.count === 1 ? "CSV met 1 registratie gedownload."
        : `CSV met ${result.count} registraties gedownload.`;
    });
  }

  private async mutate(action: string, args: object = {}) {
    await this.run(async (valid) => {
      const payload = ["clear", "delete"].includes(action) ? args : { ...args, timezone: this.zone };
      try {
        await this.request(action, payload);
      } catch (error) {
        if ((error as { code?: string }).code !== "overlap") throw error;
        if (!valid() || !window.confirm("Deze registratie overlapt mogelijk met een andere. Toch opslaan?")) return;
        await this.request(action, { ...payload, allow_overlap: true });
      }
      if (!valid()) return;
      this.editor = undefined;
      if (action === "clear") {
        this.importing = false;
        this.showingSources = false;
        this.monthlyReport = undefined;
        this.showingReport = false;
        this.showingPatterns = false;
        this.resetPatternNotice();
        this.resetExport();
      }
      await this.fetchPage(valid);
    });
  }

  private save(event: SubmitEvent) {
    event.preventDefault();
    const form = new FormData(event.currentTarget as HTMLFormElement);
    const start = String(form.get("start")).trim();
    const end = String(form.get("end") ?? "").trim();
    const editing = this.editor === "new" ? undefined : this.editor;
    const pain = form.get("pain");
    const episode = {
      start: editing && start === wallTime(editing.start) ? new Date(editing.start * 1000).toISOString() : start,
      ...(end ? { end: editing?.end != null && end === wallTime(editing.end) ?
        new Date(editing.end * 1000).toISOString() : end } : {}),
      status: editing?.status === "active" ? "active" : end ? "closed" : "unknown",
      pain: pain === "" ? null : Number(pain),
      ...Object.fromEntries(Object.keys(fields).map((field) => [field, form.get(field)])),
    };
    void this.mutate(editing ? "edit" : "add", {
      episode, ...(editing ? { episode_id: editing.id, version: editing.version } : {}),
    });
  }

  private editForm() {
    if (!this.editor) return nothing;
    const existing = this.editor === "new" ? undefined : this.editor;
    return html`<section>
      <h3>${existing ? "Aanval aanpassen" : "Aanval achteraf toevoegen"}</h3>
      <form @submit=${this.save}>
        <p class="muted">Lokale tijd (${this.zone}). Formaat: 2026-02-01T10:30. Bij een klokwisseling kun je een UTC-offset toevoegen.</p>
        <div class="grid">
          <label>Start <input name="start" required maxlength="40" .value=${existing ? wallTime(existing.start) : ""}></label>
          ${existing?.status === "active" ? nothing : html`
            <label>Einde (optioneel) <input name="end" maxlength="40"
              .value=${existing?.end != null ? wallTime(existing.end) : ""}></label>`}
          <label>Pijnscore (optioneel) <input name="pain" type="number" step="any" min="0" max="10"
            .value=${existing?.pain?.toString() ?? ""}></label>
          ${Object.entries(fields).map(([field, label]) => html`
            <label>${label}<textarea name=${field} rows="2" maxlength=${field === "notes" ? 4000 : 300}
              .value=${existing?.[field as keyof typeof fields] ?? ""}></textarea></label>`)}
        </div>
        <div class="row"><button class="primary" ?disabled=${this.busy}>Opslaan</button>
          <button type="button" @click=${() => { this.editor = undefined; }}>Annuleren</button></div>
      </form>
    </section>`;
  }

  private filtersSubmit(event: SubmitEvent) {
    event.preventDefault();
    const form = new FormData(event.currentTarget as HTMLFormElement);
    this.filters = {
      from: String(form.get("from")), until: String(form.get("until")),
      category: String(form.get("category")).trim(),
    };
    void this.load();
  }

  private stats(stats: Dashboard["stats"]) {
    const format = (key: string, divisor = 1, unit = "") => {
      const value = stats[key];
      return value == null ? "Onbekend" : (value / divisor).toLocaleString(undefined, {
        maximumFractionDigits: 2,
      }) + unit;
    };
    return html`
      <section><h3>Gekozen periode</h3>
        ${stats.records ? html`<div class="grid">
          <div class="metric" title="Starts vanaf het begin tot aan het einde van de periode"><strong>${stats.starts}</strong>Geregistreerde starts</div>
          <div class="metric" title="Unieke lokale kalenderdagen met geregistreerde hoofdpijn"><strong>${stats.days}</strong>Dagen met registratie</div>
          <div class="metric" title="Afgesloten duur binnen de periode, met overlap één keer geteld"><strong>${format("duration_unique", 3600, " uur")}</strong>Unieke duur</div>
          <div class="metric" title="Som van afgesloten duur binnen de periode"><strong>${format("duration_gross", 3600, " uur")}</strong>Bruto duur</div>
          <div class="metric" title="Gemiddelde en mediaan onder ingevulde pijnscores, inclusief nul"><strong>${format("pain_mean")} / ${format("pain_median")}</strong>Gem. / med. pijn (${stats.pain_n} van ${stats.starts})</div>
          <div class="metric" title="Volledige duur van afgesloten aanvallen die in de periode begonnen"><strong>${format("duration_mean", 3600)} / ${format("duration_median", 3600)}</strong>Gem. / med. duur in uren (${stats.closed} van ${stats.starts})</div>
        </div><p class="muted">${stats.unknown_duration} met onbekende duur · ${stats.active} actieve starts
          ${stats.last_start != null ? html` · Laatste start: ${stamp(stats.last_start)}` : nothing}</p>`
          : html`<p>Voor deze periode zijn er geen registraties.</p>`}
        <p class="muted">Dagen zonder registratie kunnen onbekend zijn. Bij onbekende eindtijd telt alleen de startdag.
          Headache Insights is een dagboek met beschrijvende statistiek. Verbanden kunnen toevallig zijn.
          Het stelt geen diagnoses en geeft geen behandeladvies.</p>
      </section>`;
  }

  render() {
    const data = this.data;
    const period = this.period();
    const generation = this.generation;
    return html`<ha-card>
      <h2>Headache Insights</h2>
      ${this.patternNotice ? html`<aside class="metric" role="status">
        <strong>Patroonmelding · ${this.patternNotice.category}</strong>
        <p>Een conditie die in je eerdere registraties vaker voorkwam is gemeten.
          In beide tijdhelften was de waarde vóór geregistreerde starts
          ${this.patternNotice.direction === "higher" ? "hoger" : "lager"}.
          De analyse bevat ${this.patternNotice.cases} gematchte starts en ${this.patternNotice.references} referentievensters.</p>
        <p class="muted">Het verband kan toevallig zijn. Deze melding geeft geen medische voorspelling.</p>
        <button @click=${() => { this.patternNotice = undefined; }}>Melding sluiten</button>
      </aside>` : nothing}
      ${this.error ? html`<p role="alert">${this.error}</p>` : nothing}
      ${this.busy ? html`<p role="status">Bezig…</p>` : nothing}
      ${!data ? html`<button ?disabled=${this.busy} @click=${() => this.load()}>Dagboek laden</button>` : html`
        ${data.active.map((record) => html`<p>Actieve aanval · ${Math.max(0, Math.floor((this.tick / 1000 - record.start) / 60))} min</p>
          <div class="row"><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("stop",
            { episode_id: record.id, version: record.version })}>Aanval stoppen</button>
          <button @click=${() => { this.editor = record; }}>Details aanpassen</button></div>`)}
        <div class="row">
          ${data.active.length ? nothing : html`<button class="primary" ?disabled=${this.busy}
            @click=${() => this.mutate("start")}>Start hoofdpijnaanval</button>`}
          <button @click=${() => { this.editor = "new"; }}>Aanval achteraf toevoegen</button>
        </div>
        ${this.editForm()}
        <section><form class="row" @submit=${this.filtersSubmit}>
          <label>Vanaf <input type="date" name="from" required .value=${period.from}></label>
          <label>Tot (exclusief) <input type="date" name="until" required .value=${period.until}></label>
          <label>Type <input name="category" maxlength="300" .value=${period.category}></label>
          <button ?disabled=${this.busy}>Toepassen / vernieuwen</button>
        </form></section>
        ${this.stats(data.stats)}
        ${data.analysis ? analysisView(data.analysis) : nothing}
        <section>
          <h3>Verkennende verbanden</h3>
          <button aria-expanded=${this.showingPatterns} @click=${() => { this.showingPatterns = !this.showingPatterns; }}>
            ${this.showingPatterns ? "Verbanden sluiten" : "Verbanden bekijken"}</button>
          ${this.showingPatterns ? keyed(generation, html`<headache-insights-patterns .zone=${this.zone}
            @pattern-alert-settings-changed=${() => { this.resetPatternNotice(); void this.checkPatternNotice(); }}
            .request=${<T>(command: string, args: object) => generation === this.generation
              ? this.request<T>(command, args) : Promise.reject({ code: "unauthorized" })}>
          </headache-insights-patterns>`) : nothing}
        </section>
        ${this.reportSection()}
        <section><h3>Registraties</h3>
          ${data.episodes.map((record) => html`<article>
            <strong>${stamp(record.start)}</strong>
            <p>${record.category || "Type onbekend"} · ${record.pain ?? "Pijnscore onbekend"}
              · ${record.status === "active" ? "Actief" : record.end == null ? "Duur onbekend" : stamp(record.end)}</p>
            <div class="row"><button @click=${() => { this.editor = record; }}>Aanpassen</button>
              <button ?disabled=${this.busy} @click=${() => {
                if (window.confirm("Deze registratie verwijderen?")) void this.mutate("delete",
                  { episode_id: record.id, version: record.version });
              }}>Verwijderen</button></div>
          </article>`)}
          ${data.more ? html`<button ?disabled=${this.busy} @click=${() => this.load(true)}>Meer registraties</button>` : nothing}
        </section>
        <button aria-expanded=${this.importing} @click=${() => { this.importing = !this.importing; }}>
          ${this.importing ? "CSV-import sluiten" : "CSV importeren"}</button>
        ${this.importing ? keyed(generation, html`<headache-csv-import .zone=${this.zone}
          .request=${<T>(command: string, args: object) => generation === this.generation
            ? this.request<T>(command, args) : Promise.reject({ code: "unauthorized" })}
          @diary-changed=${() => { if (generation === this.generation) void this.load(); }}>
        </headache-csv-import>`) : nothing}
        <button aria-expanded=${this.showingSources} @click=${() => { this.showingSources = !this.showingSources; }}>
          ${this.showingSources ? "Mijn HA-bronnen sluiten" : "Mijn HA-bronnen"}</button>
        ${this.showingSources ? keyed(generation, html`<headache-insights-sources .states=${this.current?.states}
          .request=${<T>(command: string, args: object) => generation === this.generation
            ? this.request<T>(command, args) : Promise.reject({ code: "unauthorized" })}>
        </headache-insights-sources>`) : nothing}
        <details><summary>Privacy</summary>
          <p>Hostbeheerders en Home Assistant-back-ups kunnen opgeslagen dagboekgegevens inzien.</p>
          <button ?disabled=${this.busy} @click=${this.downloadCsv}>
            ${this.exportCursor ? "Volgend CSV-deel downloaden" : "Mijn dagboek als CSV downloaden"}
          </button>
          ${this.exportMessage ? html`<p role="status">${this.exportMessage}</p>` : nothing}
          <button ?disabled=${this.busy} @click=${() => {
            if (window.confirm("Je dagboek en persoonlijke instellingen permanent wissen?")) void this.mutate("clear");
          }}>Mijn dagboek wissen</button>
        </details>`}
    </ha-card>`;
  }
}

customElements.define("headache-insights-card", HeadacheInsightsCard);

const registry = window as Window & { customCards?: { type: string; name: string; description: string }[] };
(registry.customCards ??= []).push({
  type: "headache-insights-card",
  name: "Headache Insights",
  description: "Je persoonlijke hoofdpijndagboek en beschrijvende statistieken.",
});
