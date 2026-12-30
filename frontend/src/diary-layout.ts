import { displayChoices } from "./choices";
import { locale, t, type Language } from "./i18n";
import { css, html, nothing } from "lit";
import type { Episode } from "./attack-wizard";

function duration(record: Episode, language: Language) {
  if (record.status === "active") return t("Ongoing", language);
  if (record.end == null) return t("Unknown", language);
  const seconds = record.end - record.start;
  const minutes = Math.floor(seconds / 60);
  if (!minutes) return seconds ? "< 1 min" : "0 min";
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours ? `${hours} ${t("h", language)}${rest ? ` ${rest} min` : ""}` : `${minutes} min`;
}

export const diaryStyles = css`
  ha-card { display: block; container: diary / inline-size; }
  [hidden] { display: none !important; }
  .card-header { display: flex; align-items: center; gap: .55rem; margin-bottom: 1rem; }
  .card-header h2 { margin: 0; }
  .card-header ha-icon { color: var(--primary-color); }
  .sections { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .25rem;
    padding: .25rem; border: 1px solid var(--divider-color); border-radius: .75rem; }
  .sections button { border-color: transparent; padding: .5rem .3rem; display: flex; justify-content: center;
    align-items: center; gap: .35rem; font-weight: 500; }
  .sections button[aria-pressed="true"] { border-color: var(--primary-color);
    background: color-mix(in srgb, var(--primary-color) 12%, var(--card-background-color)); }
  .sections ha-icon { --mdc-icon-size: 18px; }
  .panel { margin-top: 1rem; }
  .feature { border: 1px solid var(--divider-color); border-radius: .85rem; padding: .9rem; }
  .feature > :first-child { margin-top: 0; }
  .feature > :last-child { margin-bottom: 0; }
  .active-attack { border-inline-start: .2rem solid var(--primary-color); padding-inline-start: .7rem;
    margin-bottom: .85rem; }
  .active-attack strong { display: block; margin-bottom: .2rem; }
  .filters { border-bottom: 1px solid var(--divider-color); padding-bottom: .8rem; }
  .record-heading { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between;
    gap: .35rem; margin-bottom: .45rem; }
  .record-heading > * { margin: 0; }
  .records { width: 100%; border-collapse: collapse; table-layout: fixed; }
  .records th, .records td { text-align: start; padding: .55rem .35rem; vertical-align: middle;
    border-bottom: 1px solid var(--divider-color); overflow-wrap: anywhere; }
  .records thead th { font-size: .84rem; color: var(--secondary-text-color); font-weight: 600; }
  .records tbody th { font-weight: 500; }
  .records tbody tr:last-child > * { border-bottom: 0; }
  .records time span, .record-mobile { display: block; }
  .record-match { display: block; font-weight: normal; overflow-wrap: anywhere; }
  .record-mobile { display: none; }
  .record-type { width: 23%; }
  .record-duration { width: 14%; }
  .record-score { width: 9%; }
  .record-actions { width: 104px; }
  .record-buttons { display: flex; justify-content: flex-end; gap: .25rem; }
  .record-buttons button { padding: .4rem; inline-size: 44px; flex: 0 0 44px; min-height: 44px; }
  .record-buttons ha-icon { --mdc-icon-size: 19px; }
  .record-status { color: var(--primary-color); font-weight: 600; }
  .record-more { margin-top: .65rem; }
  @container diary (max-width: 35rem) {
    .records .record-type, .records .record-duration { display: none; }
    .record-mobile { display: block; margin-top: .25rem; font-size: .86rem; }
    .record-score { width: 12%; }
  }
  @container diary (max-width: 20rem) {
    .sections ha-icon { display: none; }
    .records th, .records td { padding-inline: .2rem; }
    .record-actions { width: 92px; }
  }
`;

export const diarySearchLabels = {
  medication: "Medication",
  symptoms: "Symptoms",
  location: "Pain location",
  notes: "Notes",
} as const;

export interface DiarySnippet {
  field: keyof typeof diarySearchLabels;
  text: string;
}

export function recordings(
  episodes: Episode[], total: number, more: boolean, busy: boolean,
  edit: (episode: Episode) => void, remove: (episode: Episode) => void, next: () => void, language: Language,
  snippets?: Record<string, DiarySnippet>,
) {
  const day = new Intl.DateTimeFormat(locale(language), { day: "numeric", month: "short", year: "numeric" });
  const time = new Intl.DateTimeFormat(locale(language), { hour: "2-digit", minute: "2-digit" });
  return html`<section class="feature" aria-labelledby="recordings-title">
    <div class="record-heading">
      <h3 id="recordings-title">${t(snippets ? "Search results" : "Records", language)}</h3>
      ${episodes.length ? html`<p class="muted">${more ? t("{count} of {total} shown", language, { count: episodes.length, total })
        : total === 1 ? t("1 record", language) : t("{total} records", language, { total })}</p>` : nothing}
    </div>
    ${episodes.length ? html`
      <table class="records" aria-labelledby="recordings-title">
        <thead><tr>
          <th scope="col">${t("Started", language)}</th><th scope="col" class="record-type">Type</th>
          <th scope="col" class="record-duration">${t("Duration", language)}</th><th scope="col" class="record-score">${t("Pain", language)}</th>
          <th scope="col" class="record-actions">${t("Actions", language)}</th>
        </tr></thead>
        <tbody>${episodes.map((record) => {
          const start = new Date(record.start * 1000);
          const match = snippets?.[record.id];
          const length = duration(record, language);
          const category = displayChoices("category", record.category, language) || t("Unknown type", language);
          const durationText = record.status === "active"
            ? html`<span class="record-status">${length}</span>` : length;
          return html`<tr>
            <th scope="row">
              <time datetime=${start.toISOString()}>${day.format(start)}<span class="muted">${time.format(start)}</span></time>
              <span class="record-mobile muted">${category} · ${durationText}</span>
              ${match ? html`<small class="record-match muted">${t(diarySearchLabels[match.field], language)} · ${match.text}</small>` : nothing}
            </th>
            <td class="record-type">${category}</td>
            <td class="record-duration">${durationText}</td>
            <td class="record-score">${record.pain ?? html`<span title="${t("Pain score unknown", language)}" aria-label="${t("Unknown", language)}">–</span>`}</td>
            <td class="record-actions"><div class="record-buttons">
              <button aria-label="${t("Edit", language)}" title="${t("Edit", language)}" ?disabled=${busy} @click=${() => edit(record)}>
                <ha-icon icon="mdi:pencil-outline" aria-hidden="true"></ha-icon></button>
              <button aria-label="${t("Delete", language)}" title="${t("Delete", language)}" ?disabled=${busy} @click=${() => remove(record)}>
                <ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon></button>
            </div></td>
          </tr>`;
        })}</tbody>
      </table>
      ${more ? html`<button class="record-more" ?disabled=${busy} @click=${next}>${t("More records", language)}</button>` : nothing}
    ` : html`<p class="muted">${t(snippets ? "No attacks matched your search." : "No records in this period.", language)}</p>`}
  </section>`;
}
