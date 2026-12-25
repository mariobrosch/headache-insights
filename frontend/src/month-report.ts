import { html, nothing } from "lit";

interface Summary {
  month: string;
  calendar_days: number;
  records: number;
  starts: number;
  days: number;
  closed: number;
  unknown_duration: number;
  active: number;
  duration_unique: number | null;
  duration_gross: number | null;
  duration_mean: number | null;
  duration_median: number | null;
  pain_mean: number | null;
  pain_median: number | null;
  pain_n: number;
}
interface Group {
  filled: number;
  total: number;
  distinct: number;
  items: { label: string; count: number }[];
}
export interface MonthlyReport {
  month: string;
  timezone: string;
  calculation_version: number;
  periods: [Summary, Summary, Summary];
  changes: ({ starts: number; percent: number | null } | null)[];
  groups: Record<keyof typeof labels, Group>;
}

const labels = {
  category: "Zelfgerapporteerde typen", factors: "Gemelde factoren",
  symptoms: "Symptomen", impact: "Ervaren impact",
  medication: "Gemelde medicatie", relief: "Gemelde verlichting",
};
const formatter = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 2 });
const signed = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 1, signDisplay: "exceptZero" });
const month = new Intl.DateTimeFormat("nl-NL", { month: "long", year: "numeric", timeZone: "UTC" });
const monthLabel = (key: string) => month.format(new Date(key + "-01T00:00:00Z"));
const value = (amount: number | null, divisor = 1) =>
  amount == null ? "Onbekend" : formatter.format(amount / divisor);
const hours = (amount: number | null) => amount == null ? "Onbekend" : `${value(amount, 3600)} uur`;

export function reportView(report: MonthlyReport) {
  const [selected, ...references] = report.periods;
  return html`
    <h4>${monthLabel(report.month)}</h4>
    <p class="muted">Afgesloten kalendermaand · ${report.timezone} · Alle geregistreerde typen</p>
    ${selected.records ? html`
      <dl class="metric">
        <dt>Geregistreerde starts</dt><dd>${selected.starts}</dd>
        <dt>Dagen met registratie</dt><dd>${selected.days} van ${selected.calendar_days} kalenderdagen</dd>
        <dt>Totale unieke duur</dt><dd>${hours(selected.duration_unique)}</dd>
        <dt>Bruto duur</dt><dd>${hours(selected.duration_gross)}</dd>
        <dt>Gemiddelde / mediane duur</dt>
        <dd>${hours(selected.duration_mean)} / ${hours(selected.duration_median)} (${selected.closed}/${selected.starts})</dd>
        <dt>Gemiddelde / mediane pijn</dt>
        <dd>${value(selected.pain_mean)} / ${value(selected.pain_median)} (${selected.pain_n}/${selected.starts})</dd>
      </dl>
      <p class="muted">${selected.unknown_duration} met onbekende duur · ${selected.active} nog actief.
        Dagen zonder registratie kunnen onbekend zijn.</p>` : html`<p>Voor deze maand zijn er geen registraties.</p>`}
    <h4>Vergelijking met afgesloten maanden</h4>
    <div class="comparison">${references.map((item, index) => {
      const change = report.changes[index];
      return html`<article class="metric">
        <h4>${index ? "Een jaar eerder" : "Vorige maand"} · ${monthLabel(item.month)}</h4>
        ${item.records ? html`
          <p>${item.starts} starts · ${item.days} dagen met registratie · ${hours(item.duration_unique)} unieke duur</p>
          <p>Gemiddelde pijn: ${value(item.pain_mean)} (${item.pain_n}/${item.starts})</p>`
          : html`<p>Geen registraties</p>`}
        ${change ? html`<p>Verschil met deze maand: ${signed.format(change.starts)} starts
          ${change.percent == null ? nothing : html` (${signed.format(change.percent)}%)`}</p>`
          : html`<p class="muted">Verschil onbekend.</p>`}
      </article>`;
    })}</div>
    ${selected.starts ? html`
      <h4>Gemeld bij aanvallen die deze maand begonnen</h4>
      <div class="comparison">${Object.entries(labels).map(([field, label]) => {
        const group = report.groups[field as keyof typeof labels];
        return html`<article class="metric">
          <h4>${label}</h4>
          <p class="muted">Ingevuld bij ${group.filled} van ${group.total} starts
            ${group.distinct > group.items.length ? html` · Top ${group.items.length} van ${group.distinct}` : nothing}</p>
          ${group.items.length ? html`<ul>${group.items.map((item) =>
            html`<li>${item.label} · ${item.count}</li>`)}</ul>` : nothing}
        </article>`;
      })}</div>` : nothing}
    <p class="muted">Dit overzicht beschrijft je dagboek. Gemelde factoren en verlichting kunnen
      toevallig samenvallen met aanvallen. Headache Insights stelt geen diagnoses en geeft geen behandeladvies.</p>
  `;
}
