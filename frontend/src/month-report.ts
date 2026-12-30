import { displayChoices } from "./choices";
import { locale, t, type Language } from "./i18n";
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
  category: "Self-reported types", factors: "Reported factors",
  symptoms: "Symptoms", impact: "Reported impact",
  medication: "Reported medication", relief: "Reported relief measures",
};
export function reportView(report: MonthlyReport, language: Language) {
  const formatter = new Intl.NumberFormat(locale(language), { maximumFractionDigits: 2 });
  const signed = new Intl.NumberFormat(locale(language), { maximumFractionDigits: 1, signDisplay: "exceptZero" });
  const month = new Intl.DateTimeFormat(locale(language), { month: "long", year: "numeric", timeZone: "UTC" });
  const monthLabel = (key: string) => month.format(new Date(key + "-01T00:00:00Z"));
  const value = (amount: number | null, divisor = 1) =>
    amount == null ? t("Unknown", language) : formatter.format(amount / divisor);
  const hours = (amount: number | null) => amount == null ? t("Unknown", language) : `${value(amount, 3600)} ${t("hours", language)}`;
  const [selected, ...references] = report.periods;
  return html`
    <h4>${monthLabel(report.month)}</h4>
    <p class="muted">${t("Completed calendar month ·", language)} ${report.timezone} ${t("· All recorded types", language)}</p>
    ${selected.records ? html`
      <dl class="metric">
        <dt>${t("Recorded starts", language)}</dt><dd>${selected.starts}</dd>
        <dt>${t("Days with records", language)}</dt><dd>${selected.days} ${t("of", language)} ${selected.calendar_days} ${t("calendar days", language)}</dd>
        <dt>${t("Total unique duration", language)}</dt><dd>${hours(selected.duration_unique)}</dd>
        <dt>${t("Total duration", language)}</dt><dd>${hours(selected.duration_gross)}</dd>
        <dt>${t("Mean / median duration", language)}</dt>
        <dd>${hours(selected.duration_mean)} / ${hours(selected.duration_median)} (${selected.closed}/${selected.starts})</dd>
        <dt>${t("Mean / median pain", language)}</dt>
        <dd>${value(selected.pain_mean)} / ${value(selected.pain_median)} (${selected.pain_n}/${selected.starts})</dd>
      </dl>
      <p class="muted">${selected.unknown_duration} ${t("with unknown duration ·", language)} ${selected.active} ${t("still ongoing. Days without records may be unknown.", language)}</p>` : html`<p>${t("There are no records for this month.", language)}</p>`}
    <h4>${t("Comparison with completed months", language)}</h4>
    <div class="comparison">${references.map((item, index) => {
      const change = report.changes[index];
      return html`<article class="metric">
        <h4>${index ? t("A year earlier", language) : t("Previous month", language)} · ${monthLabel(item.month)}</h4>
        ${item.records ? html`
          <p>${item.starts} starts · ${item.days} ${t("days with records ·", language)} ${hours(item.duration_unique)} ${t("unique duration", language)}</p>
          <p>${t("Average pain:", language)} ${value(item.pain_mean)} (${item.pain_n}/${item.starts})</p>`
          : html`<p>${t("No records", language)}</p>`}
        ${change ? html`<p>${t("Difference from this month:", language)} ${signed.format(change.starts)} starts
          ${change.percent == null ? nothing : html` (${signed.format(change.percent)}%)`}</p>`
          : html`<p class="muted">${t("Difference unavailable.", language)}</p>`}
      </article>`;
    })}</div>
    ${selected.starts ? html`
      <h4>${t("Reported for attacks that started this month", language)}</h4>
      <div class="comparison">${Object.entries(labels).map(([field, label]) => {
        const group = report.groups[field as keyof typeof labels];
        return html`<article class="metric">
          <h4>${t(label, language)}</h4>
          <p class="muted">${t("Entered for", language)} ${group.filled} ${t("of", language)} ${group.total} starts
            ${group.distinct > group.items.length ? html` · Top ${group.items.length} ${t("of", language)} ${group.distinct}` : nothing}</p>
          ${group.items.length ? html`<ul>${group.items.map((item) =>
            html`<li>${displayChoices(field as keyof typeof labels, item.label, language)} · ${item.count}</li>`)}</ul>` : nothing}
        </article>`;
      })}</div>` : nothing}
    <p class="muted">${t("This overview describes your diary. Reported factors and relief measures may coincide with attacks by chance. Headache Insights does not diagnose or recommend treatment.", language)}</p>
  `;
}
