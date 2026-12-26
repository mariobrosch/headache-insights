import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { locale, t, type Language } from "./i18n";

export function dateKey(date: Date): string {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export function calendarView(
  month: string, selected: string, counts: Record<string, number>, busy: boolean, language: Language,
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
        const count = counts[key];
        const description = count ? dayFormat.format(date) + " · " +
          t(count === 1 ? "1 attack start" : "{count} attack starts", language, { count }) : dayFormat.format(date);
        return html`<button aria-label=${description} aria-current=${ifDefined(key === today ? "date" : undefined)}
          aria-pressed=${selected === key} ?disabled=${busy || key > today} @click=${() => select(key)}>${day}${count ? html`<span class="calendar-count" aria-hidden="true">${count}</span>` : ""}</button>`;
      })}
    </div>`;
}
