import { locale, t, type Language } from "./i18n";
import { LitElement, css, html, nothing } from "lit";

interface Source { id: string; category: string; entity_id: string; reading: { status: string } }
interface CsvSeries { id: string; category: string; source: string; unit: string }
interface AlertSettings {
  enabled: boolean; source_id: string | null; zone: string; quiet_from: number; quiet_until: number;
}
const clock = (minute: number) => `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
const minutes = (clock: string) => {
  const [hours, mins] = clock.split(":").map(Number);
  return hours * 60 + mins;
};

interface Spread { median: number; q1: number; q3: number }
interface Result {
  category: string; source?: string; unit: string; eligible: number; covered: number; cases: number; references: number;
  comparison: { cases: Spread; references: Spread; difference: number } | null;
  halves: { cases: number; references: number; difference: number }[] | null;
}
type Request = <T>(action: string, args: object) => Promise<T>;

const day = (offset: number) => {
  const local = new Date();
  return new Date(Date.UTC(local.getFullYear(), local.getMonth(), local.getDate() + offset)).toISOString().slice(0, 10);
};

class HeadachePatterns extends LitElement {
  language: Language = "en";

  static properties = {
    language: { state: true },
    request: { attribute: false }, zone: { attribute: false }, sources: { state: true }, csvSeries: { state: true },
    alertSettings: { state: true }, alertMessage: { state: true }, busy: { state: true }, result: { state: true }, error: { state: true },
  };
  static styles = css`
    form { display: flex; flex-wrap: wrap; align-items: end; gap: .6rem; }
    label { display: grid; gap: .25rem; min-width: 0; }
    input, select, button { font: inherit; color: inherit; min-width: 0; max-width: 100%; padding: .55rem;
      border: 1px solid var(--divider-color); border-radius: .5rem; background: var(--card-background-color); }
    button { min-height: 44px; cursor: pointer; }
    .muted { color: var(--secondary-text-color); }
  `;

  request?: Request;
  zone = "UTC";
  private sources: Source[] = [];
  private csvSeries: CsvSeries[] = [];
  private busy = false;
  private alertSettings?: AlertSettings;
  private alertMessage = "";
  private result?: Result;
  private error = "";
  private readonly start = day(-364);
  private readonly end = day(1);

  connectedCallback() {
    super.connectedCallback();
    void this.load();
  }

  private async load() {
    this.busy = true;
    try {
      const [sources, csvSeries, settings] = await Promise.all([
        this.request!<Source[]>("sources_list", {}),
        this.request!<CsvSeries[]>("sources_csv_pattern_series", {}),
        this.request!<AlertSettings>("sources_pattern_alert_settings", {}),
      ]);
      this.csvSeries = csvSeries;
      this.alertSettings = settings;
      this.sources = sources.filter(({ reading }) => reading.status !== "forbidden");
    } catch {
      this.error = t("Could not load sources.", this.language);
    } finally {
      this.busy = false;
    }
  }

  private async compare(event: SubmitEvent) {
    event.preventDefault();
    if (this.busy) return;
    this.busy = true;
    this.error = "";
    this.result = undefined;
    try {
      const { series, ...values } = Object.fromEntries(new FormData(event.currentTarget as HTMLFormElement));
      const [kind, id] = String(series).split(":");
      const csv = kind === "csv";
      this.result = await this.request!<Result>(csv ? "sources_csv_patterns" : "sources_patterns", {
        ...values, timezone: this.zone, ...(csv ? { series_id: id } : { source_id: id }),
      });
    } catch (error) {
      const code = (error as { code?: string }).code;
      this.error = code === "patterns_mixed_units" ? t("The source contains multiple units in this period.", this.language)
        : code === "invalid_period" ? t("Choose a valid period of up to 366 days.", this.language)
        : t("Comparison failed. Check whether you can still access the source.", this.language);
    } finally {
      this.busy = false;
    }
  }

  private async saveAlertSettings(event: SubmitEvent) {
    event.preventDefault();
    if (this.busy) return;
    this.busy = true;
    this.alertMessage = "";
    const fields = new FormData(event.currentTarget as HTMLFormElement);
    const enabled = fields.has("enabled");
    const source = String(fields.get("alert_source") ?? "");
    try {
      await this.request!("sources_pattern_alert_save", {
        enabled, ...(source ? { source_id: source } : {}), timezone: this.alertSettings?.zone ?? this.zone,
        quiet_from: minutes(String(fields.get("quiet_from"))),
        quiet_until: minutes(String(fields.get("quiet_until"))),
      });
      this.dispatchEvent(new Event("pattern-alert-settings-changed"));
      this.alertSettings = await this.request!<AlertSettings>("sources_pattern_alert_settings", {});
      this.alertMessage = enabled ? t("Pattern notifications enabled.", this.language) : t("Pattern notifications disabled.", this.language);
    } catch (error) {
      this.alertMessage = (error as {code?: string}).code === "alert_source_required"
        ? t("Choose a Home Assistant source for pattern notifications.", this.language) : t("Could not save notification settings.", this.language);
    } finally {
      this.busy = false;
    }
  }

  private alerts(settings: AlertSettings) {
    return html`<section>
      <h4>${t("Pattern notifications", this.language)}</h4>
      <p class="muted">${t("Private to this card, at most once every 24 hours. An up-to-date Home Assistant source is required.", this.language)}</p>
      <form @submit=${this.saveAlertSettings}>
        <label><span><input type="checkbox" name="enabled" .checked=${settings.enabled}>
          ${t("Enable pattern notifications", this.language)}</span></label>
        <label>${t("Notification source", this.language)} <select name="alert_source">
          <option value="">${t("Choose a Home Assistant source", this.language)}</option>
          ${this.sources.filter(({reading}) => reading.status !== "disabled").map((item) =>
            html`<option value=${item.id} .selected=${item.id === settings.source_id}>${item.category} · ${item.entity_id}</option>`)}
        </select></label>
        <label>${t("Quiet from", this.language)} <input name="quiet_from" type="time" required .value=${clock(settings.quiet_from)}></label>
        <label>${t("Quiet until", this.language)} <input name="quiet_until" type="time" required .value=${clock(settings.quiet_until)}></label>
        <button ?disabled=${this.busy}>${t("Save notification settings", this.language)}</button>
      </form>
      <p class="muted">${t("Quiet hours in", this.language)} ${settings.zone}${t(". Matching times disable quiet hours.", this.language)}</p>
      ${this.alertMessage ? html`<p role="status">${this.alertMessage}</p>` : nothing}
    </section>`;
  }

  private summary(result: Result) {
    const comparison = result.comparison;
    const format = new Intl.NumberFormat(locale(this.language), { maximumFractionDigits: 2 });
    const spread = (item: Spread) =>
      `${format.format(item.median)} (${t("middle 50%:", this.language)} ${format.format(item.q1)}–${format.format(item.q3)})`;
    return html`
      <h4>${result.category}${result.source ? ` · ${result.source}` : ""}</h4>
      <p>${result.covered} ${t("of", this.language)} ${result.eligible} ${t("attack windows had sufficient sensor coverage.", this.language)}
        ${result.cases} ${t("attack windows could be matched to", this.language)} ${result.references} ${t("reference windows.", this.language)}</p>
      ${comparison ? html`
        <ul>
          <li>${t("Median before recorded starts:", this.language)} ${spread(comparison.cases)} ${result.unit}</li>
          <li>${t("Median in reference windows:", this.language)} ${spread(comparison.references)} ${result.unit}</li>
          <li>${t("Difference between medians:", this.language)} ${format.format(comparison.difference)} ${result.unit}</li>
        </ul>
        ${result.halves ? html`<p>${t("Difference in the first and second halves:", this.language)}
          ${result.halves.map((item) => `${format.format(item.difference)} ${result.unit} (${item.cases}/${item.references})`).join(t(" and ", this.language))}${t(". Counts are starts/reference windows.", this.language)}</p>` : html`<p>${t("Too little data to compare the two halves.", this.language)}</p>`}`
        : html`<p>${t("Comparison requires at least 20 matched starts and 40 reference windows.", this.language)}</p>`}
    `;
  }

  render() {
    return html`<p class="muted">${t("For each source, compare the median over the 24 full hours before the start hour with reference windows at the same local time and weekday. Each window requires at least 20 hourly values.", this.language)}</p>
      ${this.error ? html`<p role="alert">${this.error}</p>` : nothing}
      ${this.busy ? html`<p role="status">${t("Working…", this.language)}</p>` : nothing}
      ${this.sources.length || this.csvSeries.length ? html`<form @submit=${this.compare}>
        <label>${t("Source", this.language)} <select name="series" required>
          ${this.sources.length ? html`<optgroup label="Home Assistant">
            ${this.sources.map((item) => html`<option value=${"ha:" + item.id}>${item.category} · ${item.entity_id}</option>`)}
          </optgroup>` : nothing}
          ${this.csvSeries.length ? html`<optgroup label=${t("CSV import", this.language)}>
            ${this.csvSeries.map((item) => html`<option value=${"csv:" + item.id}>${item.category} · ${item.source} · ${item.unit}</option>`)}
          </optgroup>` : nothing}
        </select></label>
        <label>${t("Analysis from", this.language)} <input name="from" type="date" required .value=${this.start}></label>
        <label>${t("Analysis until (exclusive)", this.language)} <input name="until" type="date" required .value=${this.end}></label>
        <button ?disabled=${this.busy}>${t("Compare measurements", this.language)}</button>
      </form>` : !this.busy && !this.error ? html`<p>${t("Store measurements from a Home Assistant source or import sensor measurements from CSV.", this.language)}</p>` : nothing}
      ${this.result ? this.summary(this.result) : nothing}
      ${this.alertSettings ? this.alerts(this.alertSettings) : nothing}
      <p class="muted">${t("Reference windows contain no recorded attack. The diary may be incomplete. Comparing more sources increases the chance of coincidental associations.", this.language)}</p>
    `;
  }
}
customElements.define("headache-insights-patterns", HeadachePatterns);
