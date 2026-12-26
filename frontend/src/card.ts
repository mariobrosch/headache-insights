import "./consult-view";
import { languageFor, locale, t, type Language } from "./i18n";
import { LitElement, css, html, nothing } from "lit";
import { calendarView, dateKey, type CalendarDays } from "./calendar-view";
import { live } from "lit/directives/live.js";
import { keyed } from "lit/directives/keyed.js";
import "./csv-import";
import "./sources";
import "./pattern-view";
import "./attack-wizard";
import type { Episode, WizardFavorites } from "./attack-wizard";
import { diarySearchLabels, diaryStyles, recordings, type DiarySnippet } from "./diary-layout";
import { analysisStyles, analysisView, type Analysis } from "./analysis-view";
import { reportView, type MonthlyReport } from "./month-report";

interface Hass {
  user?: { id: string };
  connection: object;
  language?: string;
  locale?: { language?: string };
  states?: Readonly<Record<string, object>>;
  callWS<T>(message: object): Promise<T>;
}
const ranges = [[1, "Past month"], [3, "Past 3 months"], [6, "Past 6 months"], [12, "Past year"], [0, "All time"]] as const;

interface PatternNotice { category: string; direction: "higher" | "lower"; cases: number; references: number }
interface Dashboard {
  episodes: Episode[];
  active: Episode[];
  more: boolean;
  stats: Record<string, number | null>;
  analysis?: Analysis;
}
interface SearchPage {
  episodes: Episode[];
  total: number;
  more: boolean;
  snippets: Record<string, DiarySnippet>;
}

const stamp = (value: number, language: Language) => new Date(value * 1000).toLocaleString(locale(language));
const messages: Record<string, string> = {
  invalid_medication_event: "Enter a name, dose, unit and time for each intake. The time cannot be in the future.",
  invalid_interval: "Check the times. The end cannot be before the start or in the future.",
  ambiguous_local_time: "This local time is ambiguous or does not exist due to a clock change. Use an ISO time with an explicit UTC offset.",
  invalid_time: "Enter a valid date and time, for example 2026-02-01T10:30.",
  invalid_report_month: "Choose a completed calendar month.",
  invalid_period: "Choose a valid period of up to 366 days.",
  version_conflict: "This attack has changed. Close the form and reload the data.",
  already_active: "A headache attack is already ongoing.",
  not_loaded: "Headache Insights has not been set up or is temporarily unavailable.",
  unauthorized: "Sign in again to open your diary.",
};

const sections = [
  ["diary", "Diary", "mdi:notebook-outline"],
  ["analysis", "Analysis", "mdi:chart-line"],
  ["data", "Data", "mdi:database-outline"],
] as const;
type Section = typeof sections[number][0];

class HeadacheInsightsCard extends LitElement {
  language: Language = "en";

  static properties = {
    searchPage: { state: true },
    language: { state: true }, calendarMonth: { state: true }, calendarDay: { state: true }, calendarDays: { state: true }, calendarError: { state: true }, range: { state: true },
    section: { state: true }, patternNotice: { state: true }, showingPatterns: { state: true }, showingReport: { state: true }, monthlyReport: { state: true },
    data: { state: true }, editor: { state: true }, favorites: { state: true }, error: { state: true },
    busy: { state: true }, tick: { state: true }, importing: { state: true }, exportMessage: { state: true }, showingSources: { state: true },
  };
  static styles = [analysisStyles, diaryStyles, css`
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
    input, textarea, select, button { font: inherit; color: inherit; border: 1px solid var(--divider-color);
      background: var(--card-background-color); border-radius: .5rem; padding: .65rem; min-width: 0; }
    button { min-height: 44px; cursor: pointer; }
    button:disabled { opacity: .6; cursor: default; }
    .primary { background: var(--primary-color); color: var(--text-primary-color,#fff); }
    .calendar-controls { max-width: 32rem; display: flex; justify-content: space-between; align-items: center; gap: .5rem; }
    .calendar-days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: .25rem;
      max-width: 32rem; margin-block: .5rem; text-align: center; }
    .calendar-days button { padding: .15rem; }
    .calendar-count { display: inline-block; margin-inline-start: .2rem; min-width: 1.15em;
      padding-inline: .2em; border-radius: .4rem; border: 1px solid currentColor;
      background: var(--card-background-color); color: inherit; font-size: .75em; font-weight: 600; }
    .ranges { flex-basis: 100%; }
    .ranges button[aria-pressed="true"] { border-color: var(--primary-color); }
    .calendar-days button[aria-current="date"] { border-color: var(--primary-color); }
    .calendar-days button[data-pain] {
      background: color-mix(in srgb, var(--pain-color) 22%, var(--card-background-color, var(--ha-card-background, Canvas)));
    }
    [data-pain="none"] { --pain-color: #16a34a; }
    [data-pain="low"] { --pain-color: #b0a414; }
    [data-pain="moderate"] { --pain-color: #ea7b19; }
    [data-pain="high"] { --pain-color: #dc4545; }
    .calendar-days button[aria-pressed="true"] { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .calendar-legend { display: flex; flex-wrap: wrap; gap: .45rem .65rem; font-size: .85em; }
    .calendar-legend i { display: inline-block; width: .65em; height: .65em; margin-inline-end: .25em;
      border-radius: 50%; background: var(--pain-color, var(--secondary-text-color)); }
    .muted { color: var(--secondary-text-color); }
    article { border-top: 1px solid var(--divider-color); padding-top: .75rem; }
    summary { cursor: pointer; }
  `];

  private current?: Hass;
  private section: Section = "diary";
  private generation = 0;
  private timer?: ReturnType<typeof setInterval>;
  private data?: Dashboard;
  private editor?: Episode | "new";
  private search?: { query: string; field: string };
  private searchPage?: SearchPage;
  private favorites?: WizardFavorites;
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
  private calendarMonth?: string;
  private calendarDay = "";
  private calendarDays: CalendarDays = {};
  private calendarError = false;
  private calendarOpen = false;
  private calendarRequest = 0;
  private range?: number;
  private filters?: { from: string; until: string; category: string };
  private readonly zone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  static getStubConfig() { return {}; }
  setConfig(_config: object) {}
  getCardSize() { return 7; }

  set hass(value: Hass) {
    const changed = this.current?.user?.id !== value.user?.id ||
      this.current?.connection !== value.connection;
    this.current = value;
    this.language = languageFor(value.locale?.language ?? value.language);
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
    this.section = "diary";
    this.data = undefined;
    this.editor = undefined;
    this.search = undefined;
    this.searchPage = undefined;
    this.favorites = undefined;
    this.error = "";
    this.busy = false;
    this.filters = undefined;
    this.range = undefined;
    this.calendarOpen = false;
    this.calendarDays = {};
    this.calendarError = false;
    this.calendarRequest++;
    this.calendarDay = "";
    this.calendarMonth = undefined;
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
      ...this.period(), ...(this.range === 0 ? { all_time: true } : {}), timezone: this.zone, ...(last ? { cursor: [last.start, last.id] } : {}),
    });
    if (!valid()) return;
    if (last && this.data) {
      data.episodes = [...this.data.episodes, ...data.episodes];
      data.analysis = this.data.analysis;
    }
    this.tick = Date.now();
    this.data = data;
    if (!last && this.search) await this.fetchSearch(valid);
    if (!last && this.calendarOpen) void this.loadCalendar();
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
    return html`<section aria-label="${t("Monthly overview", this.language)}">
      <h3>${t("Monthly overview", this.language)}</h3>
      <button ?disabled=${this.busy} aria-expanded=${this.showingReport} @click=${this.toggleReport}>
        ${this.showingReport ? t("Close monthly overview", this.language) : t("Open monthly overview", this.language)}
      </button>
      ${this.showingReport ? html`
        <form class="row" @submit=${this.selectReportMonth}>
          <label>${t("Report month", this.language)} <input type="month" name="report-month" required
            min="1900-01" max=${latest} .value=${this.monthlyReport?.month ?? latest}></label>
          <button ?disabled=${this.busy}>${t("View month", this.language)}</button>
        </form>
        ${this.monthlyReport ? reportView(this.monthlyReport, this.language) : nothing}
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
        t("The action failed. Refresh the overview and try again.", this.language);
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
      this.exportMessage = result.count === 1 ? t("Downloaded CSV with 1 record.", this.language)
        : t("Downloaded CSV with {count} records.", this.language, { count: result.count });
    });
  }

  private async mutate(action: string, args: object = {}) {
    await this.run(async (valid) => {
      const payload = ["clear", "delete"].includes(action) ? args : { ...args, timezone: this.zone };
      try {
        await this.request(action, payload);
      } catch (error) {
        if ((error as { code?: string }).code !== "overlap") throw error;
        if (!valid() || !window.confirm(t("This record may overlap another. Save anyway?", this.language))) return;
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

  private editForm() {
    if (!this.editor) return nothing;
    const existing = this.editor === "new" ? undefined : this.editor;
    return keyed(existing?.id ?? "new", html`<headache-attack-wizard .language=${this.language}
      .initialDay=${existing ? "" : this.calendarDay} .episode=${existing} .favorites=${this.favorites} .busy=${this.busy}
      @attack-save=${(event: CustomEvent<{action: string; args: object}>) =>
        this.mutate(event.detail.action, event.detail.args)}
      @attack-cancel=${() => { this.editor = undefined; }}>
    </headache-attack-wizard>`);
  }

  private filtersSubmit(event: SubmitEvent) {
    event.preventDefault();
    const form = new FormData(event.currentTarget as HTMLFormElement);
    const from = String(form.get("from"));
    const until = String(form.get("until"));
    const previous = this.period();
    if (from !== previous.from || until !== previous.until) {
      this.range = undefined;
      this.calendarDay = "";
      this.calendarMonth = undefined;
      this.calendarDays = {};
    }
    this.filters = { from, until, category: String(form.get("category")).trim() };
    void this.load();
  }

  private stats(stats: Dashboard["stats"]) {
    const format = (key: string, divisor = 1, unit = "") => {
      const value = stats[key];
      return value == null ? t("Unknown", this.language) : (value / divisor).toLocaleString(locale(this.language), {
        maximumFractionDigits: 2,
      }) + (unit ? " " + unit : "");
    };
    return html`
      <section><h3>${t("Selected period", this.language)}</h3>
        ${stats.records ? html`<div class="grid">
          <div class="metric" title="${t("Attack starts within the period", this.language)}"><strong>${stats.starts}</strong>${t("Recorded starts", this.language)}</div>
          <div class="metric" title="${t("Distinct local calendar days with recorded headache", this.language)}"><strong>${stats.days}</strong>${t("Days with records", this.language)}</div>
          <div class="metric" title="${t("Completed attack duration within the period, counting overlap once", this.language)}"><strong>${format("duration_unique", 3600, t("hours", this.language))}</strong>${t("Unique duration", this.language)}</div>
          <div class="metric" title="${t("Sum of completed attack duration within the period", this.language)}"><strong>${format("duration_gross", 3600, t("hours", this.language))}</strong>${t("Total duration", this.language)}</div>
          <div class="metric" title="${t("Mean and median of entered pain scores, including zero", this.language)}"><strong>${format("pain_mean")} / ${format("pain_median")}</strong>${t("Mean / median pain (", this.language)}${stats.pain_n} ${t("of", this.language)} ${stats.starts})</div>
          <div class="metric" title="${t("Full duration of completed attacks that started within the period", this.language)}"><strong>${format("duration_mean", 3600)} / ${format("duration_median", 3600)}</strong>${t("Mean / median duration in hours (", this.language)}${stats.closed} ${t("of", this.language)} ${stats.starts})</div>
        </div><p class="muted">${stats.unknown_duration} ${t("with unknown duration ·", this.language)} ${stats.active} ${t("ongoing attacks", this.language)}
          ${stats.last_start != null ? html` ${t("· Last start:", this.language)} ${stamp(stats.last_start, this.language)}` : nothing}</p>`
          : html`<p>${t("There are no records for this period.", this.language)}</p>`}
        <p class="muted">${t("Days without records may be unknown. If the end time is unknown, only the start day counts. Headache Insights provides descriptive diary statistics. Associations may be coincidental. The diary does not diagnose or recommend treatment.", this.language)}</p>
      </section>`;
  }

  private edit(record: Episode | "new") {
    this.editor = record;
    this.favorites = undefined;
    const generation = this.generation;
    void this.request<WizardFavorites>("wizard_favorites", {}).then((favorites) => {
      if (generation === this.generation && this.editor === record) this.favorites = favorites;
    }).catch(() => undefined);
    void this.updateComplete.then(() => {
      this.renderRoot.querySelector("headache-attack-wizard")?.scrollIntoView({ block: "nearest" });
    });
  }

  private selectRange(months: number, category: string) {
    const today = new Date();
    const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 12);
    const start = new Date(tomorrow.getFullYear(), tomorrow.getMonth() - months, 1, 12);
    const lastDay = new Date(start.getFullYear(), start.getMonth() + 1, 0, 12).getDate();
    start.setDate(Math.min(tomorrow.getDate(), lastDay));
    this.calendarDay = "";
    this.calendarMonth = undefined;
    this.calendarDays = {};
    this.range = months;
    this.filters = { from: months ? dateKey(start) : "1900-01-01", until: dateKey(tomorrow), category };
    void this.load();
  }

  private renderFilters() {
    const period = this.period();
    return html`<form class="row filters" ?hidden=${this.section === "data"} @submit=${this.filtersSubmit}>
      <div class="row ranges" role="group" aria-label=${t("Quick date ranges", this.language)}>
        ${ranges.map(([months, label]) => html`<button type="button" aria-pressed=${this.range === months}
          ?disabled=${this.busy} @click=${(event: Event) => {
            const form = (event.currentTarget as HTMLButtonElement).form!;
            this.selectRange(months, String(new FormData(form).get("category")).trim());
          }}>${t(label, this.language)}</button>`)}
      </div>
      <label>${t("From", this.language)} <input type="date" name="from" required .value=${live(period.from)}></label>
      <label>${t("Until (exclusive)", this.language)} <input type="date" name="until" required .value=${live(period.until)}></label>
      <label>Type <input name="category" maxlength="300" .value=${live(period.category)}></label>
      <button ?disabled=${this.busy}>${t("Apply filter", this.language)}</button>
    </form>`;
  }

  private activeCalendarMonth() {
    return this.calendarMonth ?? (this.range === 0 ? dateKey(new Date()) : this.period().from).slice(0, 7);
  }

  private async loadCalendar() {
    const id = ++this.calendarRequest;
    this.calendarError = false;
    try {
      const days = await this.request<CalendarDays>("calendar", {
        month: this.activeCalendarMonth(), timezone: this.zone, category: this.period().category,
      });
      if (id === this.calendarRequest) this.calendarDays = days;
    } catch {
      if (id === this.calendarRequest) {
        this.calendarDays = {};
        this.calendarError = true;
      }
    }
  }

  private selectCalendarDay(day: string) {
    const next = new Date(day + "T12:00:00");
    next.setDate(next.getDate() + 1);
    this.calendarDay = day;
    this.range = undefined;
    this.calendarMonth = day.slice(0, 7);
    this.filters = { from: day, until: dateKey(next), category: this.period().category };
    void this.load();
  }

  private submitSearch(event: SubmitEvent) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget as HTMLFormElement);
    const query = String(fields.get("query")).trim();
    if (!query) {
      this.search = undefined;
      this.searchPage = undefined;
      return;
    }
    void this.run(async (valid) => {
      this.search = { query, field: String(fields.get("field") ?? "") };
      this.searchPage = undefined;
      await this.fetchSearch(valid);
    });
  }

  private async fetchSearch(valid: () => boolean, more = false) {
    const search = this.search;
    if (!search) return;
    const previous = more ? this.searchPage : undefined;
    const last = previous?.episodes.at(-1);
    const page = await this.request<SearchPage>("diary_search", {
      ...search, ...(last ? { cursor: [last.start, last.id] } : {}),
    });
    if (!valid() || this.search !== search) return;
    this.searchPage = previous ? {
      ...page, episodes: [...previous.episodes, ...page.episodes],
      snippets: { ...previous.snippets, ...page.snippets },
    } : page;
  }

  private diarySearch() {
    return html`<form class="row filters" role="search" aria-label=${t("Search diary", this.language)}
      @submit=${this.submitSearch} @reset=${() => { this.search = undefined; this.searchPage = undefined; }}>
      <label>${t("Search diary", this.language)} <input name="query" type="search" maxlength="120"
        placeholder=${t("Search all dates", this.language)} ?disabled=${this.busy}></label>
      <label>${t("Search in", this.language)} <select name="field" ?disabled=${this.busy}>
        <option value="">${t("All searchable fields", this.language)}</option>
        ${Object.entries(diarySearchLabels).map(([field, label]) => html`<option value=${field}>${t(label, this.language)}</option>`)}
      </select></label>
      <button ?disabled=${this.busy}>${t("Search", this.language)}</button>
      ${this.searchPage ? html`<button type="reset" ?disabled=${this.busy}>${t("Clear search", this.language)}</button>` : nothing}
    </form>`;
  }

  private renderDiary(data: Dashboard) {
    return html`<div class="panel" ?hidden=${this.section !== "diary"}>
      <section class="feature" aria-label="${t("Log attack", this.language)}">
        ${data.active.map((record) => html`<div class="active-attack">
          <strong>${t("Ongoing attack", this.language)}</strong>
          <p>${t("Ongoing", this.language)} ${Math.max(0, Math.floor((this.tick / 1000 - record.start) / 60))} min</p>
          <div class="row">
            <button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("stop",
              { episode_id: record.id, version: record.version })}>${t("End attack", this.language)}</button>
            <button ?disabled=${this.busy} @click=${() => this.edit(record)}>${t("Edit details", this.language)}</button>
          </div>
        </div>`)}
        <div class="row">
          ${data.active.length ? nothing : html`<button class="primary" ?disabled=${this.busy}
            @click=${() => this.mutate("start")}>${t("Start headache attack", this.language)}</button>`}
          <button ?disabled=${this.busy} @click=${() => this.edit("new")}>${t("Log a past attack", this.language)}</button>
        </div>
        ${this.editForm()}
      </section>
      <details class="feature" @toggle=${(event: Event) => {
        this.calendarOpen = (event.currentTarget as HTMLDetailsElement).open;
        if (this.calendarOpen) void this.loadCalendar();
      }}><summary>${t("Calendar", this.language)}</summary>
        ${calendarView(this.activeCalendarMonth(), this.calendarDay, this.calendarDays, this.busy,
          this.language, (month) => {
            this.calendarMonth = month;
            this.calendarDays = {};
            void this.loadCalendar();
          }, (day) => this.selectCalendarDay(day))}
        ${this.calendarError ? html`<p role="status">${t("Could not load calendar counts.", this.language)}</p>` : nothing}}
        ${this.calendarDay ? html`<button ?disabled=${this.busy} @click=${() => this.edit("new")}>
          ${t("Log attack on selected day", this.language)}</button>` : nothing}
      </details>
      ${this.diarySearch()}
      ${recordings(this.searchPage?.episodes ?? data.episodes, this.searchPage?.total ?? data.stats.records ?? data.episodes.length,
        this.searchPage?.more ?? data.more, this.busy,
        (record) => this.edit(record), (record) => {
          if (window.confirm(t("Delete this record?", this.language))) void this.mutate("delete",
            { episode_id: record.id, version: record.version });
        }, () => this.searchPage ? void this.run((valid) => this.fetchSearch(valid, true)) : this.load(true),
        this.language, this.searchPage?.snippets)}
    </div>`;
  }

  private renderAnalysis(data: Dashboard, generation: number) {
    return html`<div class="panel" ?hidden=${this.section !== "analysis"}>
      <div class="feature">${this.stats(data.stats)}</div>
      ${data.analysis ? html`<div class="feature panel">${analysisView(data.analysis, this.language)}</div>`
        : this.range === 0 ? html`<p>${t("Choose a shorter date range for period comparison.", this.language)}</p>` : nothing}
      <section class="feature">
        <h3>${t("Exploratory associations", this.language)}</h3>
        <button aria-expanded=${this.showingPatterns} @click=${() => { this.showingPatterns = !this.showingPatterns; }}>
          ${this.showingPatterns ? t("Close associations", this.language) : t("View associations", this.language)}</button>
        ${this.showingPatterns ? keyed(generation, html`<headache-insights-patterns .language=${this.language} .zone=${this.zone}
          @pattern-alert-settings-changed=${() => { this.resetPatternNotice(); void this.checkPatternNotice(); }}
          .request=${<T>(command: string, args: object) => generation === this.generation
            ? this.request<T>(command, args) : Promise.reject({ code: "unauthorized" })}>
        </headache-insights-patterns>`) : nothing}
      </section>
      <div class="feature panel">${this.reportSection()}</div>
      <details class="feature">
        <summary>${t("Consultation summary", this.language)}</summary>
        ${keyed(generation, html`<headache-insights-consult .language=${this.language} .zone=${this.zone}
          .period=${this.range === 0 ? { from: dateKey(new Date()).slice(0, 7) + "-01", until: this.period().until } : this.period()}
          .request=${(fields: object) => generation === this.generation
            ? this.request("consult_report", fields) : Promise.reject({ code: "unauthorized" })}>
        </headache-insights-consult>`)}
      </details>
    </div>`;
  }

  private renderData(generation: number) {
    return html`<div class="panel" ?hidden=${this.section !== "data"}>
      <section class="feature">
        <h3>${t("Import and export", this.language)}</h3>
        <div class="row">
          <button aria-expanded=${this.importing} @click=${() => { this.importing = !this.importing; }}>
            ${this.importing ? t("Close CSV import", this.language) : t("Import CSV", this.language)}</button>
          <button ?disabled=${this.busy} @click=${this.downloadCsv}>
            ${this.exportCursor ? t("Download next CSV part", this.language) : t("Download my diary as CSV", this.language)}
          </button>
        </div>
        ${this.exportMessage ? html`<p role="status">${this.exportMessage}</p>` : nothing}
        ${this.importing ? keyed(generation, html`<headache-csv-import .language=${this.language} .zone=${this.zone}
          .request=${<T>(command: string, args: object) => generation === this.generation
            ? this.request<T>(command, args) : Promise.reject({ code: "unauthorized" })}
          @diary-changed=${() => { if (generation === this.generation) void this.load(); }}>
        </headache-csv-import>`) : nothing}
      </section>
      <section class="feature">
        <h3>${t("Sources", this.language)}</h3>
        <button aria-expanded=${this.showingSources} @click=${() => { this.showingSources = !this.showingSources; }}>
          ${this.showingSources ? t("Close my Home Assistant sources", this.language) : t("My Home Assistant sources", this.language)}</button>
        ${this.showingSources ? keyed(generation, html`<headache-insights-sources .language=${this.language} .states=${this.current?.states}
          .request=${<T>(command: string, args: object) => generation === this.generation
            ? this.request<T>(command, args) : Promise.reject({ code: "unauthorized" })}>
        </headache-insights-sources>`) : nothing}
      </section>
      <details class="feature">
        <summary>Privacy</summary>
        <p>${t("Host administrators and Home Assistant backups can access stored diary data.", this.language)}</p>
        <button ?disabled=${this.busy} @click=${() => {
          if (window.confirm(t("Permanently erase your diary and personal settings?", this.language))) void this.mutate("clear");
        }}>${t("Erase my diary", this.language)}</button>
      </details>
    </div>`;
  }

  render() {
    const data = this.data;
    const generation = this.generation;
    return html`<ha-card>
      <header class="card-header">
        <ha-icon icon="mdi:notebook-outline" aria-hidden="true"></ha-icon><h2>Headache Insights</h2>
      </header>
      ${this.patternNotice ? html`<aside class="metric" role="status">
        <strong>${t("Pattern notification ·", this.language)} ${this.patternNotice.category}</strong>
        <p>${t("A condition seen more often in your previous records was measured. In both halves of the period, the value before recorded starts was", this.language)}
          ${this.patternNotice.direction === "higher" ? t("higher", this.language) : t("lower", this.language)}${t(". The analysis includes", this.language)} ${this.patternNotice.cases} ${t("matched starts and", this.language)} ${this.patternNotice.references} ${t("reference windows.", this.language)}</p>
        <p class="muted">${t("The association may be coincidental. This notification does not provide a medical prediction.", this.language)}</p>
        <button @click=${() => { this.patternNotice = undefined; }}>${t("Dismiss notification", this.language)}</button>
      </aside>` : nothing}
      ${this.error ? html`<p role="alert">${t(this.error, this.language)}</p>` : nothing}
      ${this.busy ? html`<p role="status">${t("Working…", this.language)}</p>` : nothing}
      ${data ? html`
        <nav class="sections" aria-label="${t("Card sections", this.language)}">
          ${sections.map(([key, title, icon]) => html`
            <button aria-pressed=${this.section === key} @click=${() => { this.section = key; }}>
              <ha-icon icon=${icon} aria-hidden="true"></ha-icon>${t(title, this.language)}
            </button>`)}
        </nav>
        ${this.renderFilters()}
        ${this.renderDiary(data)}
        ${this.renderAnalysis(data, generation)}
        ${this.renderData(generation)}
      ` : html`<button ?disabled=${this.busy} @click=${() => this.load()}>${t("Load diary", this.language)}</button>`}
    </ha-card>`;
  }

}

customElements.define("headache-insights-card", HeadacheInsightsCard);

const registry = window as Window & { customCards?: { type: string; name: string; description: string }[] };
(registry.customCards ??= []).push({
  type: "headache-insights-card",
  name: "Headache Insights",
  description: "Your private headache diary and descriptive statistics.",
});
