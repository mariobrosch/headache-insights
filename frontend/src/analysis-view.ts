import { locale, t, type Language } from "./i18n";
import { css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";

interface Window {
  from: string;
  through: string;
  partial: boolean;
  records: number;
  starts: number;
  days: number;
  duration_unique: number | null;
  pain_mean: number | null;
  pain_n: number;
}
interface Change {
  starts: number;
  percent: number | null;
}
export interface Analysis {
  months: Window[];
  periods: Window[];
  changes: (Change | null)[];
}

const periodTitles = ["Selected period", "Immediately preceding", "A year earlier"];

export const analysisStyles = css`
  .analysis-table { width: 100%; border-collapse: collapse; }
  .analysis-table th, .analysis-table td {
    border-bottom: 1px solid var(--divider-color);
    padding: .4rem .3rem;
    text-align: start;
  }
  .analysis-table th { font-weight: 500; }
  .analysis-table .trend { min-width: 3rem; width: 38%; }
  .trend-bar { display: block; height: .45rem; border-radius: .2rem; background: var(--primary-color); }
  .comparison { display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: .65rem; }
  .comparison h4 { margin: 0 0 .4rem; }
  .comparison dl { margin: .55rem 0 0; }
  .comparison div { display: flex; justify-content: space-between; gap: .5rem; }
  .comparison dd { margin: 0; text-align: end; }
`;

function comparisonChange(change: Change | null, signed: Intl.NumberFormat, language: Language) {
  if (change == null) return html`<p class="muted">${t("Difference unavailable because records are missing.", language)}</p>`;
  return html`<p>${t("Difference for the selected period:", language)} ${signed.format(change.starts)} starts
    ${change.percent == null ? nothing : html` (${signed.format(change.percent)}%)`}</p>`;
}

export function analysisView(data: Analysis, language: Language) {
  const month = new Intl.DateTimeFormat(locale(language), { month: "short", year: "numeric", timeZone: "UTC" });
  const day = new Intl.DateTimeFormat(locale(language), { dateStyle: "medium", timeZone: "UTC" });
  const number = new Intl.NumberFormat(locale(language), { maximumFractionDigits: 2 });
  const signed = new Intl.NumberFormat(locale(language), { maximumFractionDigits: 1, signDisplay: "exceptZero" });
  const date = (key: string) => new Date(key + "T00:00:00Z");
  const range = (item: Window) => `${day.format(date(item.from))} – ${day.format(date(item.through))}`;
  if (!data.periods.length) return html`<section><h3>${t("Analysis", language)}</h3><p>${t("The selected period has not started yet.", language)}</p></section>`;
  const maxStarts = Math.max(1, ...data.months.map((item) => item.starts));
  return html`
    <section aria-label="${t("Monthly trends", language)}">
      <h3>${t("Monthly trends", language)}</h3>
      <p class="muted">${t("Twelve calendar months through the end of the selected period. A partial month ends on the last selected day or today, whichever comes first.", language)}</p>
      <table class="analysis-table" aria-label="${t("Records by month", language)}">
        <thead><tr><th scope="col">${t("Month", language)}</th><th scope="col" class="trend">Starts</th><th scope="col">${t("Days", language)}</th></tr></thead>
        <tbody>${data.months.map((item) => html`<tr>
          <th scope="row" title=${range(item)}>${month.format(date(item.from))}
            ${item.partial ? html`<small> ${t("· partial month", language)}</small>` : nothing}</th>
          ${item.records ? html`
            <td class="trend">${item.starts}<span class="trend-bar" aria-hidden="true"
              style=${styleMap({ width: `${item.starts / maxStarts * 100}%` })}></span></td>
            <td>${item.days}</td>` : html`<td colspan="2" class="muted">${t("No records", language)}</td>`}
        </tr>`)}</tbody>
      </table>
    </section>
    <section aria-label="${t("Period comparison", language)}">
      <h3>${t("Period comparison", language)}</h3>
      <p class="muted">${t("All three periods have the same number of calendar days. Days without records may still have included headaches.", language)}</p>
      <div class="comparison">${data.periods.map((item, index) => html`
        <article class="metric">
          <h4>${t(periodTitles[index], language)}</h4>
          <p class="muted">${range(item)}${item.partial ? " " + t("· ongoing", language) : ""}</p>
          ${item.records ? html`
            <dl>
              <div><dt>Starts</dt><dd>${item.starts}</dd></div>
              <div><dt>${t("Days with records", language)}</dt><dd>${item.days}</dd></div>
              <div><dt>${t("Unique duration", language)}</dt><dd>${item.duration_unique == null ? t("Unknown", language)
                : `${number.format(item.duration_unique / 3600)} ${t("hours", language)}`}</dd></div>
              <div><dt>${t("Average pain", language)}</dt><dd>${item.pain_mean == null ? t("Unknown", language)
                : `${number.format(item.pain_mean)} (${item.pain_n}/${item.starts})`}</dd></div>
            </dl>` : html`<p>${t("No records", language)}</p>`}
          ${index ? comparisonChange(data.changes[index - 1], signed, language) : nothing}
        </article>`)}
      </div>
    </section>`;
}
