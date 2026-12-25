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

const month = new Intl.DateTimeFormat("nl-NL", { month: "short", year: "numeric", timeZone: "UTC" });
const day = new Intl.DateTimeFormat("nl-NL", { dateStyle: "medium", timeZone: "UTC" });
const number = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 2 });
const signed = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 1, signDisplay: "exceptZero" });
const date = (key: string) => new Date(key + "T00:00:00Z");
const range = (item: Window) => `${day.format(date(item.from))} – ${day.format(date(item.through))}`;
const periodTitles = ["Gekozen periode", "Direct voorafgaand", "Een jaar eerder"];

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

function comparisonChange(change: Change | null) {
  if (change == null) return html`<p class="muted">Verschil onbekend door ontbrekende registraties.</p>`;
  return html`<p>Verschil gekozen periode: ${signed.format(change.starts)} starts
    ${change.percent == null ? nothing : html` (${signed.format(change.percent)}%)`}</p>`;
}

export function analysisView(data: Analysis) {
  if (!data.periods.length) return html`<section><h3>Analyse</h3><p>De gekozen periode is nog niet begonnen.</p></section>`;
  const maxStarts = Math.max(1, ...data.months.map((item) => item.starts));
  return html`
    <section aria-label="Maandtrends">
      <h3>Maandtrends</h3>
      <p class="muted">Twaalf kalendermaanden tot en met het einde van je keuze. Een deelmaand loopt tot de
        laatste gekozen dag of vandaag.</p>
      <table class="analysis-table" aria-label="Registraties per maand">
        <thead><tr><th scope="col">Maand</th><th scope="col" class="trend">Starts</th><th scope="col">Dagen</th></tr></thead>
        <tbody>${data.months.map((item) => html`<tr>
          <th scope="row" title=${range(item)}>${month.format(date(item.from))}
            ${item.partial ? html`<small> · deelmaand</small>` : nothing}</th>
          ${item.records ? html`
            <td class="trend">${item.starts}<span class="trend-bar" aria-hidden="true"
              style=${styleMap({ width: `${item.starts / maxStarts * 100}%` })}></span></td>
            <td>${item.days}</td>` : html`<td colspan="2" class="muted">Geen registraties</td>`}
        </tr>`)}</tbody>
      </table>
    </section>
    <section aria-label="Periodevergelijking">
      <h3>Periodevergelijking</h3>
      <p class="muted">De drie perioden hebben evenveel kalenderdagen. Registratievrije dagen zeggen niets over
        hoofdpijn op die dagen.</p>
      <div class="comparison">${data.periods.map((item, index) => html`
        <article class="metric">
          <h4>${periodTitles[index]}</h4>
          <p class="muted">${range(item)}${item.partial ? " · loopt nog" : ""}</p>
          ${item.records ? html`
            <dl>
              <div><dt>Starts</dt><dd>${item.starts}</dd></div>
              <div><dt>Dagen met registratie</dt><dd>${item.days}</dd></div>
              <div><dt>Unieke duur</dt><dd>${item.duration_unique == null ? "Onbekend"
                : `${number.format(item.duration_unique / 3600)} uur`}</dd></div>
              <div><dt>Gemiddelde pijn</dt><dd>${item.pain_mean == null ? "Onbekend"
                : `${number.format(item.pain_mean)} (${item.pain_n}/${item.starts})`}</dd></div>
            </dl>` : html`<p>Geen registraties</p>`}
          ${index ? comparisonChange(data.changes[index - 1]) : nothing}
        </article>`)}
      </div>
    </section>`;
}
