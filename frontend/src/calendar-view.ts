import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { locale, t, type Language } from "./i18n";

export type CalendarDays = Record<string, { count: number; max_pain: number | null }>;

const painBands = [
  { max: 0, color: "none", label: "0" },
  { max: 3, color: "low", label: ">0–3" },
  { max: 6, color: "moderate", label: ">3–6" },
  { max: 10, color: "high", label: ">6–10" },
] as const;

export function dateKey(date: Date): string {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export function calendarView(
  month: string, selected: string, days: CalendarDays, busy: boolean, language: Language,
  navigate: (month: string) => void, select: (day: string) => void,
) {
  const today = dateKey(new Date());
  const first = new Date(month + "-01T12:00:00");
  const shift = (offset: number) => dateKey(new Date(first.getFullYear(), first.getMonth() + offset, 1, 12)).slice(0, 7);
  const dayFormat = new Intl.DateTimeFormat(locale(language), { dateStyle: "full" });
  const monthFormat = new Intl.DateTimeFormat(locale(language), { month: "long", year: "numeric" });
  const weekday = new Intl.DateTimeFormat(locale(language), { weekday: "short" });
  const blanks = (first.getDay() + 6) % 7;
  const length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  return html`
    <div class="calendar-controls">
      <button @click=${() => navigate(shift(-1))} aria-label=${t("Previous month", language)}>‹</button>
      <strong aria-live="polite">${monthFormat.format(first)}</strong>
      <button @click=${() => navigate(shift(1))} aria-label=${t("Next month", language)}
        ?disabled=${month >= today.slice(0, 7)}>›</button>
    </div>
    <div class="calendar-days">
      ${Array.from({ length: 7 }, (_, index) => html`<span aria-hidden="true">${weekday.format(new Date(2026, 0, 5 + index))}</span>`)}
      ${Array.from({ length: blanks + length }, (_, index) => {
        if (index < blanks) return html`<span></span>`;
        const day = index - blanks + 1;
        const date = new Date(first.getFullYear(), first.getMonth(), day, 12);
        const key = dateKey(date);
        const entry = days[key];
        const count = entry?.count ?? 0;
        const pain = entry?.max_pain;
        const band = pain == null ? undefined : painBands.find(({ max }) => pain <= max);
        const description = [dayFormat.format(date)];
        if (count) {
          description.push(t(count === 1 ? "1 attack start" : "{count} attack starts", language, { count }));
          description.push(pain == null ? t("Pain score unknown", language)
            : t("Highest pain: {pain}/10", language, { pain: pain.toLocaleString(locale(language)) }));
        }
        return html`<button aria-label=${description.join(" · ")} title=${count ? description.join(" · ") : ""}
          data-pain=${ifDefined(band?.color)} aria-current=${ifDefined(key === today ? "date" : undefined)}
          aria-pressed=${selected === key} ?disabled=${busy || key > today} @click=${() => select(key)}>${day}${count ? html`<span class="calendar-count" aria-hidden="true">${count}</span>` : ""}</button>`;
      })}
    </div>
    <div class="calendar-legend">
      <span>${t("Highest pain per day", language)}</span>
      ${painBands.map(({ color, label }) => html`<span><i data-pain=${color} aria-hidden="true"></i>${label}</span>`)}
      <span><i aria-hidden="true"></i>${t("Unknown", language)}</span>
    </div>`;
}
