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

const format = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 2 });
const day = (offset: number) => {
  const local = new Date();
  return new Date(Date.UTC(local.getFullYear(), local.getMonth(), local.getDate() + offset)).toISOString().slice(0, 10);
};

class HeadachePatterns extends LitElement {
  static properties = {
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
      this.error = "Bronnen konden niet worden geladen.";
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
      this.error = code === "patterns_mixed_units" ? "De bron bevat verschillende eenheden in deze periode."
        : code === "invalid_period" ? "Kies een geldige periode van maximaal 366 dagen."
        : "De vergelijking kon niet worden gemaakt. Controleer of je de bron nog kunt lezen.";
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
      this.alertMessage = enabled ? "Patroonmeldingen ingeschakeld." : "Patroonmeldingen uitgeschakeld.";
    } catch (error) {
      this.alertMessage = (error as {code?: string}).code === "alert_source_required"
        ? "Kies een HA-bron voor patroonmeldingen." : "De meldingsinstellingen konden niet worden opgeslagen.";
    } finally {
      this.busy = false;
    }
  }

  private alerts(settings: AlertSettings) {
    return html`<section>
      <h4>Patroonmeldingen</h4>
      <p class="muted">Privé in deze kaart, maximaal één keer per 24 uur. Een actuele HA-bron is nodig.</p>
      <form @submit=${this.saveAlertSettings}>
        <label><span><input type="checkbox" name="enabled" .checked=${settings.enabled}>
          Patroonmeldingen inschakelen</span></label>
        <label>Meldingsbron <select name="alert_source">
          <option value="">Kies een HA-bron</option>
          ${this.sources.filter(({reading}) => reading.status !== "disabled").map((item) =>
            html`<option value=${item.id} .selected=${item.id === settings.source_id}>${item.category} · ${item.entity_id}</option>`)}
        </select></label>
        <label>Stil vanaf <input name="quiet_from" type="time" required .value=${clock(settings.quiet_from)}></label>
        <label>Stil tot <input name="quiet_until" type="time" required .value=${clock(settings.quiet_until)}></label>
        <button ?disabled=${this.busy}>Meldingen opslaan</button>
      </form>
      <p class="muted">Stille uren in ${settings.zone}. Gelijke tijden schakelen stille uren uit.</p>
      ${this.alertMessage ? html`<p role="status">${this.alertMessage}</p>` : nothing}
    </section>`;
  }

  private summary(result: Result) {
    const comparison = result.comparison;
    const spread = (item: Spread) =>
      `${format.format(item.median)} (middelste 50%: ${format.format(item.q1)}–${format.format(item.q3)})`;
    return html`
      <h4>${result.category}${result.source ? ` · ${result.source}` : ""}</h4>
      <p>${result.covered} van ${result.eligible} startvensters hadden voldoende sensordekking.
        ${result.cases} startvensters konden worden gekoppeld aan ${result.references} referentievensters.</p>
      ${comparison ? html`
        <ul>
          <li>Mediaan vóór geregistreerde starts: ${spread(comparison.cases)} ${result.unit}</li>
          <li>Mediaan in referentievensters: ${spread(comparison.references)} ${result.unit}</li>
          <li>Verschil tussen medianen: ${format.format(comparison.difference)} ${result.unit}</li>
        </ul>
        ${result.halves ? html`<p>Verschil in de eerste en tweede helft:
          ${result.halves.map((item) => `${format.format(item.difference)} ${result.unit} (${item.cases}/${item.references})`).join(" en ")}.
          De aantallen geven starts/referenties aan.</p>` : html`<p>Te weinig gegevens voor een vergelijking tussen beide helften.</p>`}`
        : html`<p>Onvoldoende gegevens voor een vergelijking. Er zijn minstens 20 gematchte starts en 40 referentievensters nodig.</p>`}
    `;
  }

  render() {
    return html`<p class="muted">Vergelijk per bron de mediaan van 24 volledige uren vóór het startuur met
      referentievensters op dezelfde weekdag en lokale tijd. Per venster moeten minstens 20 uurwaarden bekend zijn.</p>
      ${this.error ? html`<p role="alert">${this.error}</p>` : nothing}
      ${this.busy ? html`<p role="status">Bezig…</p>` : nothing}
      ${this.sources.length || this.csvSeries.length ? html`<form @submit=${this.compare}>
        <label>Bron <select name="series" required>
          ${this.sources.length ? html`<optgroup label="Home Assistant">
            ${this.sources.map((item) => html`<option value=${"ha:" + item.id}>${item.category} · ${item.entity_id}</option>`)}
          </optgroup>` : nothing}
          ${this.csvSeries.length ? html`<optgroup label="CSV-import">
            ${this.csvSeries.map((item) => html`<option value=${"csv:" + item.id}>${item.category} · ${item.source} · ${item.unit}</option>`)}
          </optgroup>` : nothing}
        </select></label>
        <label>Analyse vanaf <input name="from" type="date" required .value=${this.start}></label>
        <label>Analyse tot (exclusief) <input name="until" type="date" required .value=${this.end}></label>
        <button ?disabled=${this.busy}>Vergelijk metingen</button>
      </form>` : !this.busy && !this.error ? html`<p>Sla metingen van een HA-bron op of importeer sensormetingen uit CSV.</p>` : nothing}
      ${this.result ? this.summary(this.result) : nothing}
      ${this.alertSettings ? this.alerts(this.alertSettings) : nothing}
      <p class="muted">Referentievensters bevatten geen geregistreerde aanval. Of het dagboek volledig is,
        blijft onbekend. Bij het vergelijken van meerdere bronnen neemt de kans op toevallige verbanden toe.</p>
    `;
  }
}
customElements.define("headache-insights-patterns", HeadachePatterns);
