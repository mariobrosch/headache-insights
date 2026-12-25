import { css, html, nothing } from "lit";
import type { Episode } from "./attack-wizard";

const day = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", year: "numeric" });
const time = new Intl.DateTimeFormat("nl-NL", { hour: "2-digit", minute: "2-digit" });

function duration(record: Episode) {
  if (record.status === "active") return "Loopt";
  if (record.end == null) return "Onbekend";
  const seconds = record.end - record.start;
  const minutes = Math.floor(seconds / 60);
  if (!minutes) return seconds ? "< 1 min" : "0 min";
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours ? `${hours} u${rest ? ` ${rest} min` : ""}` : `${minutes} min`;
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

export function recordings(
  episodes: Episode[], total: number, more: boolean, busy: boolean,
  edit: (episode: Episode) => void, remove: (episode: Episode) => void, next: () => void,
) {
  return html`<section class="feature" aria-labelledby="recordings-title">
    <div class="record-heading">
      <h3 id="recordings-title">Registraties</h3>
      ${episodes.length ? html`<p class="muted">${more ? `${episodes.length} van ${total} getoond`
        : total === 1 ? "1 registratie" : `${total} registraties`}</p>` : nothing}
    </div>
    ${episodes.length ? html`
      <table class="records" aria-labelledby="recordings-title">
        <thead><tr>
          <th scope="col">Begonnen</th><th scope="col" class="record-type">Type</th>
          <th scope="col" class="record-duration">Duur</th><th scope="col" class="record-score">Pijn</th>
          <th scope="col" class="record-actions">Acties</th>
        </tr></thead>
        <tbody>${episodes.map((record) => {
          const start = new Date(record.start * 1000);
          const length = duration(record);
          const category = record.category || "Type onbekend";
          const durationText = record.status === "active"
            ? html`<span class="record-status">${length}</span>` : length;
          return html`<tr>
            <th scope="row">
              <time datetime=${start.toISOString()}>${day.format(start)}<span class="muted">${time.format(start)}</span></time>
              <span class="record-mobile muted">${category} · ${durationText}</span>
            </th>
            <td class="record-type">${category}</td>
            <td class="record-duration">${durationText}</td>
            <td class="record-score">${record.pain ?? html`<span title="Pijnscore onbekend" aria-label="Onbekend">–</span>`}</td>
            <td class="record-actions"><div class="record-buttons">
              <button aria-label="Aanpassen" title="Aanpassen" ?disabled=${busy} @click=${() => edit(record)}>
                <ha-icon icon="mdi:pencil-outline" aria-hidden="true"></ha-icon></button>
              <button aria-label="Verwijderen" title="Verwijderen" ?disabled=${busy} @click=${() => remove(record)}>
                <ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon></button>
            </div></td>
          </tr>`;
        })}</tbody>
      </table>
      ${more ? html`<button class="record-more" ?disabled=${busy} @click=${next}>Meer registraties</button>` : nothing}
    ` : html`<p class="muted">Geen registraties in deze periode.</p>`}
  </section>`;
}
