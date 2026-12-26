import { LitElement, css, html, nothing } from "lit";
import { locale, t, type Language } from "./i18n";

const sections = [
  ["days", "Headache days"], ["duration", "Duration"], ["pain", "Pain scores"],
  ["medication", "Medication use"], ["notes", "Attack notes"],
] as const;

interface ConsultReport {
  days?: { days: number; starts: number };
  duration?: { duration_unique: number | null; duration_mean: number | null; closed: number; unknown_duration: number; active: number };
  pain?: { pain_mean: number | null; pain_median: number | null; pain_n: number };
  medication?: { name: string; intakes: number; attacks: number }[];
  notes?: { start: number; text: string }[];
}

class ConsultView extends LitElement {
  static properties = {
    language: { attribute: false }, zone: { attribute: false }, period: { attribute: false }, request: { attribute: false },
    preview: { state: true }, error: { state: true }, busy: { state: true },
  };

  static styles = css`
    form, article { display: grid; gap: .75rem; margin-block: .8rem; }
    fieldset { display: flex; flex-wrap: wrap; gap: .65rem 1rem; border: 1px solid var(--divider-color);
      border-radius: .65rem; min-inline-size: 0; }
    .dates { display: flex; flex-wrap: wrap; gap: .65rem; }
    .dates label { display: grid; gap: .3rem; }
    input, button { font: inherit; color: inherit; }
    button, input[type="date"] { border: 1px solid var(--divider-color); border-radius: .5rem;
      padding: .6rem; background: var(--card-background-color); }
    button { min-height: 44px; cursor: pointer; justify-self: start; }
    article { border: 1px solid var(--divider-color); border-radius: .65rem; padding: 1rem; }
    h4, h5, p, dl, ul { margin: .25rem 0; }
    dt { font-weight: 600; }
    dd { margin-inline-start: 0; margin-bottom: .35rem; }
    .note { white-space: pre-wrap; overflow-wrap: anywhere; }
  `;

  language: Language = "en";
  zone = "UTC";
  period = { from: "", until: "" };
  request?: (fields: object) => Promise<ConsultReport>;
  private preview?: { from: string; until: string; report: ConsultReport };
  private error = "";
  private busy = false;

  private async prepare(event: SubmitEvent) {
    event.preventDefault();
    if (this.busy || !this.request) return;
    this.preview = undefined;
    this.error = "";
    const fields = new FormData(event.currentTarget as HTMLFormElement);
    const from = String(fields.get("from"));
    const until = String(fields.get("until"));
    const include = fields.getAll("include");
    if (!include.length) {
      this.error = "Select at least one section.";
      return;
    }
    this.busy = true;
    try {
      const report = await this.request({ from, until, include, timezone: this.zone });
      if (this.isConnected) this.preview = { from, until, report };
    } catch (error) {
      this.error = (error as { code?: string })?.code === "invalid_period"
        ? "Choose a valid period of up to 366 days." : "Could not prepare the consultation summary.";
    } finally {
      this.busy = false;
    }
  }

  private print() {
    const report = this.renderRoot.querySelector("article");
    if (!report || !this.preview) return;
    const target = window.open("", "_blank");
    if (!target) {
      this.error = "Allow pop-ups to print the consultation summary.";
      return;
    }
    target.opener = null;
    const document = target.document;
    document.documentElement.lang = this.language;
    document.title = t("Consultation summary", this.language);
    const style = document.createElement("style");
    style.textContent = `
      body { margin: 20px; font: 11pt/1.45 system-ui, sans-serif; color: #141414; }
      h4 { font-size: 20pt; margin-top: 0; } h5 { font-size: 13pt; margin-bottom: 0; }
      dt { font-weight: 600; } dd { margin: 0 0 .4rem; }
      section { margin-block: 1rem; } h5 { break-after: avoid; } li { break-inside: avoid; }
      .note { white-space: pre-wrap; overflow-wrap: anywhere; }
      @page { margin: 15mm; }
    `;
    document.head.append(style);
    document.body.append(document.importNode(report, true));
    target.focus();
    target.requestAnimationFrame(() => target.print());
  }

  private summary({ from, until, report }: NonNullable<ConsultView["preview"]>) {
    const number = new Intl.NumberFormat(locale(this.language), { maximumFractionDigits: 2 });
    const date = new Intl.DateTimeFormat(locale(this.language), { dateStyle: "medium", timeZone: this.zone });
    const day = new Intl.DateTimeFormat(locale(this.language), { dateStyle: "medium", timeZone: "UTC" });
    const display = (amount: number | null, divisor = 1, unit = "") => amount == null
      ? t("Unknown", this.language) : number.format(amount / divisor) + (unit ? " " + t(unit, this.language) : "");
    const row = (label: string, value: string) => html`<dt>${t(label, this.language)}</dt><dd>${value}</dd>`;
    return html`<article>
      <h4>${t("Consultation summary", this.language)}</h4>
      <p>${day.format(new Date(from))} – ${day.format(new Date(Date.parse(until) - 86400000))}</p>
      ${report.days ? html`<section><h5>${t("Headache days", this.language)}</h5><dl>
        ${row("Days with records", display(report.days.days))}
        ${row("Recorded starts", display(report.days.starts))}</dl></section>` : nothing}
      ${report.duration ? html`<section><h5>${t("Duration", this.language)}</h5><dl>
        ${row("Total unique duration", display(report.duration.duration_unique, 3600, "hours"))}
        ${row("Average duration of completed attacks", display(report.duration.duration_mean, 3600, "hours"))}
        ${row("Completed attacks", display(report.duration.closed))}
        ${row("Attacks with unknown duration", display(report.duration.unknown_duration + report.duration.active))}
      </dl></section>` : nothing}
      ${report.pain ? html`<section><h5>${t("Pain scores", this.language)}</h5><dl>
        ${row("Average pain", display(report.pain.pain_mean))}
        ${row("Median pain", display(report.pain.pain_median))}
        ${row("Attacks with a pain score", display(report.pain.pain_n))}
      </dl></section>` : nothing}
      ${report.medication ? html`<section><h5>${t("Medication use", this.language)}</h5>
        ${report.medication.length ? html`<ul>${report.medication.map(({ name, intakes, attacks }) => html`
          <li>${name} · ${t("{intakes} recorded intakes, listed separately in {attacks} attacks", this.language, { intakes, attacks })}</li>`)}</ul>`
          : html`<p>${t("No medication recorded.", this.language)}</p>`}
      </section>` : nothing}
      ${report.notes ? html`<section><h5>${t("Attack notes", this.language)}</h5>
        ${report.notes.length ? html`<ul>${report.notes.map(({ start, text }) => html`
          <li><strong>${date.format(new Date(start * 1000))}</strong><p class="note">${text}</p></li>`)}</ul>`
          : html`<p>${t("No attack notes recorded.", this.language)}</p>`}
      </section>` : nothing}
    </article>`;
  }

  render() {
    return html`<form @submit=${this.prepare} @change=${() => { this.preview = undefined; this.error = ""; }}>
      <div class="dates">
        <label>${t("From", this.language)} <input name="from" type="date" required .value=${this.period.from} ?disabled=${this.busy}></label>
        <label>${t("Until (exclusive)", this.language)} <input name="until" type="date" required .value=${this.period.until} ?disabled=${this.busy}></label>
      </div>
      <fieldset ?disabled=${this.busy}><legend>${t("Include in summary", this.language)}</legend>
        ${sections.map(([key, label]) => html`<label><input type="checkbox" name="include" value=${key} ?checked=${key !== "notes"}>
          ${t(label, this.language)}</label>`)}
      </fieldset>
      <button ?disabled=${this.busy}>${t("Preview consultation summary", this.language)}</button>
    </form>
    ${this.error ? html`<p role="alert">${t(this.error, this.language)}</p>` : nothing}
    ${this.preview ? html`${this.summary(this.preview)}
      <button @click=${this.print}>${t("Print summary", this.language)}</button>` : nothing}`;
  }
}

customElements.define("headache-insights-consult", ConsultView);
