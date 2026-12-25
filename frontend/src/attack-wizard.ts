import { LitElement, css, html, nothing } from "lit";
import { live } from "lit/directives/live.js";

const fields = ["category", "location", "symptoms", "prodrome", "factors", "impact", "medication", "relief", "notes"] as const;
type Field = typeof fields[number];
export type Episode = Record<Field, string> & {
  id: string; version: number; start: number; end: number | null;
  pain: number | null; status: "active" | "closed" | "unknown";
};
type Choice = [string, string];
const choice = (label: string, icon: string): Choice => [label, icon];
const groups: Partial<Record<Field, Choice[]>> = {
  category: [choice("Hoofdpijn", "head-outline"), choice("Migraine", "lightning-bolt-outline"), choice("Aura", "eye-outline")],
  symptoms: [choice("Kloppende pijn", "pulse"), choice("Drukkende pijn", "arrow-collapse"), choice("Misselijkheid", "stomach"), choice("Braken", "water-outline"), choice("Lichtgevoelig", "brightness-5"), choice("Geluidsgevoelig", "volume-low"), choice("Nekpijn", "human"), choice("Duizelig", "rotate-3d-variant")],
  prodrome: [choice("Visuele verschijnselen", "eye-outline"), choice("Vermoeidheid", "battery-low"), choice("Moeite met concentreren", "thought-bubble-outline"), choice("Prikkelbaarheid", "weather-lightning"), choice("Honger", "food-apple-outline"), choice("Geeuwen", "sleep")],
  medication: [choice("Geen medicatie", "pill-off")],
  relief: [choice("Rusten", "sofa-outline"), choice("Donkere ruimte", "weather-night"), choice("Slapen", "bed-outline"), choice("Koel kompres", "snowflake"), choice("Warmte", "radiator"), choice("Water", "cup-water")],
  impact: [choice("Geen invloed", "minus-circle-outline"), choice("Werk gemist", "briefcase-outline"), choice("School gemist", "school-outline"), choice("Afspraak gemist", "calendar-remove-outline"), choice("Minder actief", "walk"), choice("Slaap verstoord", "sleep-off"), choice("Moeite met concentreren", "target")],
  factors: [choice("Stress", "flash-outline"), choice("Weinig slaap", "sleep-off"), choice("Fel licht", "brightness-7"), choice("Drukke dag", "calendar-clock"), choice("Weersverandering", "weather-partly-cloudy"), choice("Verandering in routine", "calendar-sync-outline"), choice("Geen idee", "help-circle-outline")],
};
const steps = [
  ["Wanneer was de aanval?", "times"], ["Welk type was het?", "category"],
  ["Wat was je hoogste pijnscore?", "pain"], ["Waar zat de pijn?", "location"],
  ["Wat merkte je tijdens de aanval?", "symptoms"], ["Wat merkte je vooraf?", "prodrome"],
  ["Wat heb je genomen?", "medication"], ["Wat heb je geprobeerd ter verlichting?", "relief"],
  ["Wat lukte minder goed?", "impact"], ["Welke factoren vermoed je?", "factors"],
  ["Notitie en overzicht", "notes"],
] as const;
const regions = {
  front: [["Slaap rechts", 22, 38], ["Voorhoofd", 50, 23], ["Slaap links", 78, 38],
    ["Rond oog rechts", 35, 48], ["Rond oog links", 65, 48], ["Kaak rechts", 33, 73], ["Kaak links", 67, 73]],
  back: [["Achterhoofd rechts", 65, 32], ["Achterhoofd links", 35, 32], ["Nek rechts", 63, 81], ["Nek links", 37, 81]],
} as const;
const time = (stamp: number) => new Date(stamp * 1000).toISOString();
const localTime = (stamp: number) => {
  const date = new Date(stamp * 1000);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 23);
};
const split = (value: string) => value.split(/[,\n]/).map((part) => part.trim()).filter(Boolean);

class AttackWizard extends LitElement {
  static properties = {
    episode: { attribute: false }, busy: { type: Boolean }, recent: { attribute: false },
    step: { state: true }, details: { state: true }, start: { state: true }, end: { state: true },
    pain: { state: true }, advanced: { state: true }, backView: { state: true }, error: { state: true },
  };
  static styles = css`
    :host { display: block; margin: 1rem 0; }
    section { border: 1px solid var(--divider-color); border-radius: 1rem; padding: 1rem; }
    header, footer, .row { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; }
    header { justify-content: space-between; }
    footer { border-top: 1px solid var(--divider-color); padding-top: .75rem; margin-top: 1rem; }
    h3,h4 { margin: .45rem 0; }
    h4 { font-size: 1.15rem; }
    p { margin: .5rem 0; }
    .muted { color: var(--secondary-text-color); }
    progress { width: 100%; accent-color: var(--primary-color); }
    button, input, textarea { font: inherit; color: inherit; box-sizing: border-box;
      border-radius: .65rem; background: var(--card-background-color); border: 1px solid var(--divider-color); padding: .6rem; }
    button { cursor: pointer; min-height: 44px; }
    button:disabled { opacity: .6; cursor: default; }
    button[aria-pressed="true"], .primary { border-color: var(--primary-color); }
    button[aria-pressed="true"] { background: color-mix(in srgb, var(--primary-color) 20%, var(--card-background-color)); }
    .primary { background: var(--primary-color); color: var(--text-primary-color, white); }
    label { display: grid; gap: .35rem; margin: .65rem 0; }
    textarea, input:not([type=range]) { width: 100%; min-width: 0; }
    input[type=range] { width: 100%; padding-inline: 0; accent-color: var(--primary-color); }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%, 8rem),1fr)); gap: .45rem; }
    .tile { display: flex; align-items: center; gap: .5rem; text-align: start; overflow-wrap: anywhere; }
    ha-icon { flex: 0 0 auto; color: var(--primary-color); --mdc-icon-size: 21px; }
    .score { font-size: 1.65rem; font-weight: 650; }
    .scale { justify-content: space-between; }
    .head { position: relative; width: min(100%, 14rem); height: 14rem; margin: .75rem auto; }
    .face { position: absolute; inset: .25rem 18% 18%; border: 2px solid var(--primary-color);
      border-radius: 48% 48% 43% 43%; background: color-mix(in srgb, var(--primary-color) 12%, var(--card-background-color)); }
    .neck { position: absolute; bottom: .1rem; left: 36%; width: 28%; height: 28%; border: 2px solid var(--primary-color);
      border-radius: .4rem .4rem 1rem 1rem; }
    .eyes { position: absolute; top: 46%; left: 34%; right: 34%; display: flex; justify-content: space-between; }
    .eyes i { width: .9rem; height: .3rem; background: var(--divider-color); border-radius: 50%; }
    .point { position: absolute; transform: translate(-50%,-50%); width: 44px; height: 44px; border-radius: 50%;
      text-align: center; font-weight: 600; padding: 0; }
    .locations { justify-content: center; }
    .summary { overflow-wrap: anywhere; }
  `;

  episode?: Episode;
  recent: string[] = [];
  busy = false;
  private step = 0;
  private details = Object.fromEntries(fields.map((key) => [key, ""])) as Record<Field, string>;
  private start = "";
  private end = "";
  private startExact?: string;
  private endExact?: string;
  private pain: number | null = null;
  private advanced = false;
  private backView = false;
  private error = "";

  protected firstUpdated() {
    const current = this.episode;
    if (!current) return;
    this.start = localTime(current.start);
    this.startExact = time(current.start);
    if (current.end !== null) {
      this.end = localTime(current.end);
      this.endExact = time(current.end);
    }
    this.pain = current.pain;
    this.details = Object.fromEntries(fields.map((key) => [key, current[key]])) as Record<Field, string>;
  }

  private quick(field: "start" | "end", minutes: number | null) {
    const seconds = minutes == null ? null : Date.now() / 1000 - minutes * 60;
    const value = seconds == null ? "" : localTime(seconds);
    const exact = seconds == null ? undefined : time(seconds);
    if (field === "start") {
      this.start = value;
      this.startExact = exact;
    } else {
      this.end = value;
      this.endExact = exact;
    }
    this.error = "";
  }

  private setDetails(field: Field, value: string) {
    this.details = { ...this.details, [field]: value };
  }

  private selected(field: Field, value: string) {
    return (field === "category" ? [this.details[field].trim()] : split(this.details[field]))
      .some((item) => item.toLowerCase() === value.toLowerCase());
  }

  private toggle(field: Field, value: string) {
    if (field === "category") {
      this.setDetails(field, this.selected(field, value) ? "" : value);
      return;
    }
    const items = split(this.details[field]);
    const remaining = items.filter((item) => item.toLowerCase() !== value.toLowerCase());
    const none = ["Geen medicatie", "Geen invloed", "Geen idee"];
    const updated = remaining.length < items.length ? remaining
      : none.includes(value) ? [value] : [...remaining.filter((item) => !none.includes(item)), value];
    const text = updated.join(", ");
    if (text.length <= 300) this.setDetails(field, text);
  }

  private async go(next: number) {
    if (next > this.step && this.step === 0 && !this.start.trim()) {
      this.error = "Kies eerst een begintijd.";
      return;
    }
    this.error = "";
    this.step = next;
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLElement>("h4")?.focus();
  }

  private save() {
    if (!this.start.trim()) {
      this.step = 0;
      this.error = "Kies eerst een begintijd.";
      return;
    }
    const current = this.episode;
    const end = this.endExact || this.end.trim();
    const episode = {
      ...this.details, start: this.startExact || this.start.trim(), ...(end ? { end } : {}),
      status: current?.status === "active" ? "active" : end ? "closed" : "unknown", pain: this.pain,
    };
    this.dispatchEvent(new CustomEvent("attack-save", { detail: {
      action: current ? "edit" : "add",
      args: current ? { episode, episode_id: current.id, version: current.version } : { episode },
    } }));
  }

  private timeInput(field: "start" | "end", label: string) {
    return html`<label>${label}<input type=${this.advanced ? "text" : "datetime-local"} step="1" maxlength="40"
      .value=${live(this[field])} @input=${(event: Event) => {
        const value = (event.target as HTMLInputElement).value;
        if (field === "start") { this.start = value; this.startExact = undefined; }
        else { this.end = value; this.endExact = undefined; }
      }}></label>`;
  }

  private tiles(field: Field) {
    const choices = [...(groups[field] ?? []), ...(field === "medication"
      ? this.recent.filter((item) => item !== "Geen medicatie").slice(0, 5).map((item) => choice(item, "pill")) : [])];
    return html`<div class="tiles">${choices.map(([label, icon]) => html`
      <button class="tile" aria-pressed=${this.selected(field, label)} @click=${() => this.toggle(field, label)}>
        <ha-icon icon=${"mdi:" + icon} aria-hidden="true"></ha-icon>${label}</button>`)}</div>`;
  }

  private text(field: Field, label: string) {
    return html`<label>${label}<textarea maxlength=${field === "notes" ? 4000 : 300} rows=${field === "notes" ? 4 : 2}
      .value=${live(this.details[field])} @input=${(event: Event) =>
        this.setDetails(field, (event.target as HTMLTextAreaElement).value)}></textarea></label>`;
  }

  private content(field: typeof steps[number][1]) {
    if (field === "times") return html`
      ${this.timeInput("start", "Begintijd")}
      <div class="row"><button @click=${() => this.quick("start", 0)}>Zojuist begonnen</button>
        <button @click=${() => this.quick("start", 60)}>Een uur geleden</button></div>
      ${this.episode?.status === "active" ? html`<p>Deze aanval loopt nog.</p>` : html`
        ${this.timeInput("end", "Eindtijd (optioneel)")}
        <div class="row"><button @click=${() => this.quick("end", 0)}>Zojuist geëindigd</button>
          <button @click=${() => this.quick("end", null)}>Eindtijd onbekend</button></div>`}
      <label><span><input type="checkbox" .checked=${this.advanced} @change=${(event: Event) =>
        { this.advanced = (event.target as HTMLInputElement).checked; }}> ISO-tijd met expliciete UTC-offset invoeren</span></label>
      ${this.advanced ? html`<p class="muted">Bijvoorbeeld 2025-10-26T02:30:00+02:00.</p>` : nothing}`;
    if (field === "pain") return html`
      <label>Pijnscore <span class="score">${this.pain ?? "Niet ingevuld"}</span>
        <input type="range" min="0" max="10" step="1" .value=${String(this.pain ?? 0)}
          @input=${(event: Event) => { this.pain = Number((event.target as HTMLInputElement).value); }}></label>
      <div class="row scale"><span>0 · Geen pijn</span><span>10 · Hoogst denkbare pijn</span></div>
      <div class="row"><button @click=${() => { this.pain = 0; }}>Geen pijn (0)</button>
        <button @click=${() => { this.pain = null; }}>Niet ingevuld</button></div>`;
    if (field === "location") {
      const points = regions[this.backView ? "back" : "front"];
      return html`
        <div class="row locations"><button aria-pressed=${!this.backView} @click=${() => { this.backView = false; }}>Voorkant</button>
          <button aria-pressed=${this.backView} @click=${() => { this.backView = true; }}>Achterkant</button></div>
        <div class="head"><div class="neck" aria-hidden="true"></div><div class="face" aria-hidden="true"></div>
          ${!this.backView ? html`<div class="eyes" aria-hidden="true"><i></i><i></i></div>` : nothing}
          ${points.map(([label, x, y], i) => html`<button class="point" style=${`left:${x}%;top:${y}%`}
            aria-label=${label} title=${label} aria-pressed=${this.selected(field, label)}
            @click=${() => this.toggle(field, label)}>${i + 1}</button>`)}</div>
        <div class="tiles">${points.map(([label], i) => html`<button class="tile" aria-pressed=${this.selected(field, label)}
          @click=${() => this.toggle(field, label)}>${i + 1}. ${label}</button>`)}</div>
        ${this.text("location", "Gekozen plekken en eigen omschrijving")}`;
    }
    if (field === "notes") return html`
      ${this.text("notes", "Notitie (optioneel)")}
      <p class="summary">${this.start || "Begintijd ontbreekt"} · ${this.end || (this.episode?.status === "active" ? "Loopt nog" : "Eindtijd onbekend")}
        · Pijnscore: ${this.pain ?? "Niet ingevuld"}</p>
      ${fields.some((key) => key !== "notes" && this.details[key]) ? html`<ul class="summary">
        ${steps.filter(([, key]) => key !== "times" && key !== "pain" && key !== "notes" && this.details[key])
          .map(([label, key]) => html`<li><strong>${label}</strong> ${this.details[key as Field]}</li>`)}</ul>` : nothing}`;
    return html`${this.tiles(field)}${this.text(field, field === "medication"
      ? "Wat je hebt genomen (eigen naam en eventuele dosis)" : field === "category" ? "Eigen aanvalstype" : "Eigen omschrijving of extra opties")}`;
  }

  render() {
    const [title, field] = steps[this.step];
    const last = this.step === steps.length - 1;
    return html`<section aria-label="Aanval registreren">
      <header><h3>${this.episode ? "Aanval aanpassen" : "Aanval achteraf toevoegen"}</h3>
        <button ?disabled=${this.busy} @click=${() => this.dispatchEvent(new Event("attack-cancel"))}>Annuleren</button></header>
      <p class="muted">Stap ${this.step + 1} van ${steps.length}</p>
      <progress aria-label="Voortgang" max=${steps.length} value=${this.step + 1}></progress>
      <h4 tabindex="-1">${title}</h4>
      ${this.content(field)}
      ${this.error ? html`<p role="alert">${this.error}</p>` : nothing}
      <footer>
        ${this.step ? html`<button ?disabled=${this.busy} @click=${() => this.go(this.step - 1)}>Terug</button>` : nothing}
        ${!last ? html`<button class="primary" ?disabled=${this.busy} @click=${() => this.go(this.step + 1)}>Volgende</button>
          ${this.step ? html`<button ?disabled=${this.busy} @click=${() => this.go(this.step + 1)}>Overslaan</button>` : nothing}` : nothing}
        <button class=${last ? "primary" : ""} ?disabled=${this.busy} @click=${this.save}>${last ? "Aanval opslaan" : "Nu opslaan"}</button>
      </footer>
    </section>`;
  }
}
customElements.define("headache-attack-wizard", AttackWizard);
