import { choiceLabel, t, type Language } from "./i18n";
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
  ["When did the attack happen?", "times"], ["What type was it?", "category"],
  ["What was your highest pain score?", "pain"], ["Where was the pain?", "location"],
  ["What did you notice during the attack?", "symptoms"], ["What did you notice beforehand?", "prodrome"],
  ["What did you take?", "medication"], ["What did you try for relief?", "relief"],
  ["Which activities were affected?", "impact"], ["Which factors do you suspect?", "factors"],
  ["Notes and summary", "notes"],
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
  language: Language = "en";

  static properties = {
    language: { state: true },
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
      this.error = t("Choose a start time first.", this.language);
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
      this.error = t("Choose a start time first.", this.language);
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
        <ha-icon icon=${"mdi:" + icon} aria-hidden="true"></ha-icon>${choiceLabel(label, this.language)}</button>`)}</div>`;
  }

  private text(field: Field, label: string) {
    return html`<label>${label}<textarea maxlength=${field === "notes" ? 4000 : 300} rows=${field === "notes" ? 4 : 2}
      .value=${live(this.details[field])} @input=${(event: Event) =>
        this.setDetails(field, (event.target as HTMLTextAreaElement).value)}></textarea></label>`;
  }

  private content(field: typeof steps[number][1]) {
    if (field === "times") return html`
      ${this.timeInput("start", t("Start time", this.language))}
      <div class="row"><button @click=${() => this.quick("start", 0)}>${t("Started just now", this.language)}</button>
        <button @click=${() => this.quick("start", 60)}>${t("One hour ago", this.language)}</button></div>
      ${this.episode?.status === "active" ? html`<p>${t("This attack is ongoing.", this.language)}</p>` : html`
        ${this.timeInput("end", t("End time (optional)", this.language))}
        <div class="row"><button @click=${() => this.quick("end", 0)}>${t("Ended just now", this.language)}</button>
          <button @click=${() => this.quick("end", null)}>${t("End time unknown", this.language)}</button></div>`}
      <label><span><input type="checkbox" .checked=${this.advanced} @change=${(event: Event) =>
        { this.advanced = (event.target as HTMLInputElement).checked; }}> ${t("Enter an ISO time with an explicit UTC offset", this.language)}</span></label>
      ${this.advanced ? html`<p class="muted">${t("For example, 2025-10-26T02:30:00+02:00.", this.language)}</p>` : nothing}`;
    if (field === "pain") return html`
      <label>${t("Pain score", this.language)} <span class="score">${this.pain ?? t("Not entered", this.language)}</span>
        <input type="range" min="0" max="10" step="1" .value=${String(this.pain ?? 0)}
          @input=${(event: Event) => { this.pain = Number((event.target as HTMLInputElement).value); }}></label>
      <div class="row scale"><span>${t("0 · No pain", this.language)}</span><span>${t("10 · Worst imaginable pain", this.language)}</span></div>
      <div class="row"><button @click=${() => { this.pain = 0; }}>${t("No pain (0)", this.language)}</button>
        <button @click=${() => { this.pain = null; }}>${t("Not entered", this.language)}</button></div>`;
    if (field === "location") {
      const points = regions[this.backView ? "back" : "front"];
      return html`
        <div class="row locations"><button aria-pressed=${!this.backView} @click=${() => { this.backView = false; }}>${t("Front", this.language)}</button>
          <button aria-pressed=${this.backView} @click=${() => { this.backView = true; }}>${t("Rear view", this.language)}</button></div>
        <div class="head"><div class="neck" aria-hidden="true"></div><div class="face" aria-hidden="true"></div>
          ${!this.backView ? html`<div class="eyes" aria-hidden="true"><i></i><i></i></div>` : nothing}
          ${points.map(([label, x, y], i) => html`<button class="point" style=${`left:${x}%;top:${y}%`}
            aria-label=${choiceLabel(label, this.language)} title=${choiceLabel(label, this.language)} aria-pressed=${this.selected(field, label)}
            @click=${() => this.toggle(field, label)}>${i + 1}</button>`)}</div>
        <div class="tiles">${points.map(([label], i) => html`<button class="tile" aria-pressed=${this.selected(field, label)}
          @click=${() => this.toggle(field, label)}>${i + 1}. ${choiceLabel(label, this.language)}</button>`)}</div>
        ${this.text("location", t("Selected areas and your own description", this.language))}`;
    }
    if (field === "notes") return html`
      ${this.text("notes", t("Note (optional)", this.language))}
      <p class="summary">${this.start || t("Start time missing", this.language)} · ${this.end || (this.episode?.status === "active" ? t("Still ongoing", this.language) : t("End time unknown", this.language))}
        ${t("· Pain score:", this.language)} ${this.pain ?? t("Not entered", this.language)}</p>
      ${fields.some((key) => key !== "notes" && this.details[key]) ? html`<ul class="summary">
        ${steps.filter(([, key]) => key !== "times" && key !== "pain" && key !== "notes" && this.details[key])
          .map(([label, key]) => html`<li><strong>${t(label, this.language)}</strong> ${this.details[key as Field]}</li>`)}</ul>` : nothing}`;
    return html`${this.tiles(field)}${this.text(field, field === "medication"
      ? t("What you took (name and optional dose)", this.language) : field === "category" ? t("Custom attack type", this.language) : t("Your description or additional options", this.language))}`;
  }

  render() {
    const [title, field] = steps[this.step];
    const last = this.step === steps.length - 1;
    return html`<section aria-label="${t("Log attack", this.language)}">
      <header><h3>${this.episode ? t("Edit attack", this.language) : t("Log a past attack", this.language)}</h3>
        <button ?disabled=${this.busy} @click=${() => this.dispatchEvent(new Event("attack-cancel"))}>${t("Cancel", this.language)}</button></header>
      <p class="muted">${t("Step", this.language)} ${this.step + 1} ${t("of", this.language)} ${steps.length}</p>
      <progress aria-label="${t("Progress", this.language)}" max=${steps.length} value=${this.step + 1}></progress>
      <h4 tabindex="-1">${t(title, this.language)}</h4>
      ${this.content(field)}
      ${this.error ? html`<p role="alert">${this.error}</p>` : nothing}
      <footer>
        ${this.step ? html`<button ?disabled=${this.busy} @click=${() => this.go(this.step - 1)}>${t("Back", this.language)}</button>` : nothing}
        ${!last ? html`<button class="primary" ?disabled=${this.busy} @click=${() => this.go(this.step + 1)}>${t("Next", this.language)}</button>
          ${this.step ? html`<button ?disabled=${this.busy} @click=${() => this.go(this.step + 1)}>${t("Skip", this.language)}</button>` : nothing}` : nothing}
        <button class=${last ? "primary" : ""} ?disabled=${this.busy} @click=${this.save}>${last ? t("Save attack", this.language) : t("Save now", this.language)}</button>
      </footer>
    </section>`;
  }
}
customElements.define("headache-attack-wizard", AttackWizard);
