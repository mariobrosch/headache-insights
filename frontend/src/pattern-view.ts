import { locale, t, type Language } from "./i18n";
import { LitElement, css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";

interface Source { id: string; category: string; entity_id: string; attribute?: string; unit?: string; reading: { status: string; unit?: string } }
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
const weatherMetrics = ["Air pressure", "Outdoor temperature"] as const;
type WeatherMetric = typeof weatherMetrics[number];
interface WeatherResult {
  metric: WeatherMetric;
  result?: Result;
  error?: string;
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
    alertSettings: { state: true }, alertMessage: { state: true }, busy: { state: true }, result: { state: true }, weather: { state: true }, weatherMode: { state: true }, start: { state: true }, end: { state: true }, periodMessage: { state: true }, error: { state: true },
  };
  static styles = css`
    form { display: flex; flex-wrap: wrap; align-items: end; gap: .6rem; }
    label { display: grid; gap: .25rem; min-width: 0; }
    input, select, button { font: inherit; color: inherit; min-width: 0; max-width: 100%; padding: .55rem;
      border: 1px solid var(--divider-color); border-radius: .5rem; background: var(--card-background-color); }
    button { min-height: 44px; cursor: pointer; }
    figure { margin: .85rem 0; padding: .8rem; border: 1px solid var(--divider-color); border-radius: .65rem; }
    figcaption { font-weight: 600; }
    .chart-row { display: grid; grid-template-columns: minmax(0, 1fr) max-content; gap: .3rem .6rem; margin-block: .65rem; }
    .chart-track { grid-column: 1 / -1; height: 1rem; position: relative; margin-inline: .35rem;
      border-radius: .5rem; background: var(--divider-color, #8885); }
    .range { position: absolute; top: .3rem; height: .4rem; border-radius: .2rem; background: var(--series-color); }
    .dot { position: absolute; top: .14rem; width: .72rem; height: .72rem; border-radius: 50%;
      transform: translateX(-50%); background: var(--series-color); outline: 1px solid var(--card-background-color, Canvas); }
    .case { --series-color: #db7533; }
    .reference { --series-color: #408db9; }
    .axis { display: flex; justify-content: space-between; font-size: .85em; }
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
  private weather: WeatherResult[] = [];
  private weatherMode = true;
  private error = "";
  private start = day(-364);
  private end = day(1);
  private periodMessage = "";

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
      const [pressure, temperature] = weatherMetrics.map((metric) => this.deelenSeries(metric));
      if (pressure && temperature) {
        try {
          const period = await this.request!<{ from: string; until: string } | null>("sources_weather_latest_period", {
            series_ids: [pressure.id, temperature.id], timezone: this.zone,
          });
          if (period) {
            this.start = period.from;
            this.end = period.until;
            this.periodMessage = "Latest period with enough data for both KNMI charts selected.";
            this.weather = await Promise.all(weatherMetrics.map((metric, index) =>
              this.weatherResult(metric, "csv:" + [pressure.id, temperature.id][index], period)));
          } else {
            this.periodMessage = "No period with enough data for both KNMI charts was found.";
          }
        } catch {
          this.periodMessage = "Could not select the latest KNMI period. Choose the dates manually.";
        }
      }
    } catch {
      this.error = t("Could not load sources.", this.language);
    } finally {
      this.busy = false;
    }
  }

  private compareSeries(series: string, values: { from: string; until: string }) {
    const [kind, id] = series.split(":");
    const csv = kind === "csv";
    return this.request!<Result>(csv ? "sources_csv_patterns" : "sources_patterns", {
      ...values, timezone: this.zone, ...(csv ? { series_id: id } : { source_id: id }),
    });
  }

  private comparisonError(error: unknown) {
    const code = (error as { code?: string } | undefined)?.code;
    return code === "patterns_mixed_units" ? "The source contains multiple units in this period."
      : code === "invalid_period" ? "Choose a valid period of up to 366 days."
      : "Comparison failed. Check whether you can still access the source.";
  }

  private deelenSeries(metric: WeatherMetric) {
    return this.csvSeries.find((item) => item.source === "KNMI Deelen (275)" &&
      (metric === "Air pressure" ? item.unit === "hPa" : item.unit === "°C"));
  }

  private async weatherResult(metric: WeatherMetric, series: string, values: { from: string; until: string }): Promise<WeatherResult> {
    if (!series) return { metric, error: "Choose or link a source for this measurement." };
    try {
      return { metric, result: await this.compareSeries(series, values) };
    } catch (error) {
      return { metric, error: this.comparisonError(error) };
    }
  }

  private async compare(event: SubmitEvent) {
    event.preventDefault();
    if (this.busy) return;
    this.busy = true;
    this.error = "";
    this.periodMessage = "";
    this.result = undefined;
    this.weather = [];
    const form = new FormData(event.currentTarget as HTMLFormElement);
    const values = { from: String(form.get("from")), until: String(form.get("until")) };
    try {
      if (form.get("series") === "weather") {
        this.weather = await Promise.all(weatherMetrics.map((metric, index) =>
          this.weatherResult(metric, String(form.get(`weather-${index}`) ?? ""), values)));
      } else {
        this.result = await this.compareSeries(String(form.get("series")), values);
      }
    } catch (error) {
      this.error = t(this.comparisonError(error), this.language);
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

  private weatherChart({ metric, result, error }: WeatherResult) {
    const comparison = result?.comparison;
    const number = new Intl.NumberFormat(locale(this.language), { maximumFractionDigits: 2 });
    const display = (value: number) => `${number.format(value)} ${result?.unit ?? ""}`;
    const points = comparison ? [comparison.cases, comparison.references] : [];
    const lower = comparison ? Math.min(...points.map(({ q1 }) => q1)) : 0;
    const upper = comparison ? Math.max(...points.map(({ q3 }) => q3)) : 0;
    const position = (value: number) => upper === lower ? 50 : (value - lower) / (upper - lower) * 100;
    return html`<figure>
      <figcaption>${t(metric, this.language)}${result ? ` · ${result.category}` : ""}</figcaption>
      ${error ? html`<p>${t(error, this.language)}</p>` : nothing}
      ${result && !comparison ? html`<p>${t("Not enough data. Matched attacks: {cases}/20. Reference windows: {references}/40.",
        this.language, { cases: result.cases, references: result.references })}</p>` : nothing}
      ${comparison ? html`
        ${points.map((point, index) => html`<div class="chart-row ${index ? "reference" : "case"}">
          <span>${t(index ? "Comparable moments" : "Before attacks", this.language)}</span>
          <strong>${display(point.median)}</strong>
          <div class="chart-track" aria-hidden="true">
            <span class="range" style=${styleMap({ left: `${position(point.q1)}%`, width: `${position(point.q3) - position(point.q1)}%` })}></span>
            <span class="dot" style=${styleMap({ left: `${position(point.median)}%` })}></span>
          </div>
          <small class="muted">${t("middle 50%:", this.language)} ${display(point.q1)} – ${display(point.q3)}</small>
        </div>`)}
        ${lower !== upper ? html`<div class="axis muted" aria-hidden="true"><span>${display(lower)}</span><span>${display(upper)}</span></div>` : nothing}
        <p>${t("Difference between medians:", this.language)} <strong>${display(comparison.difference)}</strong></p>
      ` : nothing}
    </figure>`;
  }

  private seriesOptions(metric?: WeatherMetric) {
    const choices = [
      ...this.sources.map((item) => ({
        id: "ha:" + item.id, label: `${item.category} · ${item.entity_id}`,
        attribute: item.attribute, unit: item.unit || item.reading.unit,
      })),
      ...this.csvSeries.map((item) => ({
        id: "csv:" + item.id, label: `${item.category} · ${item.source} · ${item.unit}`,
        attribute: undefined, unit: item.unit,
      })),
    ];
    const preferred = metric && this.deelenSeries(metric);
    const suggested = preferred ? { id: "csv:" + preferred.id } : metric && choices.find(({ attribute, unit, label }) => metric === "Air pressure"
      ? attribute === "pressure" || /^(hpa|mbar|kpa|inhg)$/i.test(unit ?? "") || /luchtdruk|air pressure|barometric/i.test(label)
      : attribute === "temperature" || /buitentemperatuur|outdoor temperature/i.test(label));
    return html`${metric ? html`<option value="">${t("Choose a measurement source", this.language)}</option>` : nothing}
      ${choices.map(({ id, label }) => html`<option value=${id} .selected=${Boolean(suggested && suggested.id === id)}>${label}</option>`)}`;
  }

  render() {
    return html`<p class="muted">${t("For each source, compare the median over the 24 full hours before the start hour with reference windows at the same local time and weekday. Each window requires at least 20 hourly values.", this.language)}</p>
      ${this.error ? html`<p role="alert">${this.error}</p>` : nothing}
      ${this.busy ? html`<p role="status">${t("Working…", this.language)}</p>` : nothing}
      ${this.sources.length || this.csvSeries.length ? html`<form @submit=${this.compare}>
        <label>${t("Source", this.language)} <select name="series" required ?disabled=${this.busy} @change=${(event: Event) => {
          this.weatherMode = (event.target as HTMLSelectElement).value === "weather";
          this.result = undefined;
          this.weather = [];
          this.error = "";
        }}>
          <option value="weather">${t("Weather comparison", this.language)}</option>
          ${this.seriesOptions()}
        </select></label>
        ${this.weatherMode ? weatherMetrics.map((metric, index) => html`
          <label>${t(metric, this.language)} <select name=${`weather-${index}`} ?disabled=${this.busy}>
            ${this.seriesOptions(metric)}
          </select></label>`) : nothing}
        <label>${t("Analysis from", this.language)} <input name="from" type="date" required ?disabled=${this.busy} .value=${this.start}></label>
        <label>${t("Analysis until (exclusive)", this.language)} <input name="until" type="date" required ?disabled=${this.busy} .value=${this.end}></label>
        <button ?disabled=${this.busy}>${t("Compare measurements", this.language)}</button>
      </form>` : !this.busy && !this.error ? html`<p>${t("Store measurements from a Home Assistant source or import sensor measurements from CSV.", this.language)}</p>` : nothing}
      ${this.periodMessage ? html`<p role="status">${t(this.periodMessage, this.language)}</p>` : nothing}
      ${this.weather.some(({ result }) => result?.comparison) ? html`<p class="muted">
        ${t("The dot shows the median. The bar shows the middle half of the values.", this.language)}</p>` : nothing}
      ${this.weather.map((item) => this.weatherChart(item))}
      ${this.result ? this.summary(this.result) : nothing}
      ${this.alertSettings ? this.alerts(this.alertSettings) : nothing}
      <p class="muted">${t("Reference windows contain no recorded attack. The diary may be incomplete. Comparing more sources increases the chance of coincidental associations.", this.language)}</p>
    `;
  }
}
customElements.define("headache-insights-patterns", HeadachePatterns);
