import { choiceLabel, type Language } from "./i18n";

export const fields = ["category", "location", "symptoms", "prodrome", "factors", "impact", "medication", "relief", "notes"] as const;
export type Field = typeof fields[number];
type Choice = [string, string];
const choice = (label: string, icon: string): Choice => [label, icon];
export const groups: Partial<Record<Field, Choice[]>> = {
  category: [choice("Hoofdpijn", "head-outline"), choice("Migraine", "lightning-bolt-outline"), choice("Aura", "eye-outline")],
  symptoms: [choice("Kloppende pijn", "pulse"), choice("Drukkende pijn", "arrow-collapse"), choice("Misselijkheid", "stomach"), choice("Braken", "water-outline"), choice("Lichtgevoelig", "brightness-5"), choice("Geluidsgevoelig", "volume-low"), choice("Nekpijn", "human"), choice("Duizelig", "rotate-3d-variant")],
  prodrome: [choice("Visuele verschijnselen", "eye-outline"), choice("Vermoeidheid", "battery-low"), choice("Moeite met concentreren", "thought-bubble-outline"), choice("Prikkelbaarheid", "weather-lightning"), choice("Honger", "food-apple-outline"), choice("Geeuwen", "sleep")],
  medication: [choice("Geen medicatie", "pill-off")],
  relief: [choice("Rusten", "sofa-outline"), choice("Donkere ruimte", "weather-night"), choice("Slapen", "bed-outline"), choice("Koel kompres", "snowflake"), choice("Warmte", "radiator"), choice("Water", "cup-water")],
  impact: [choice("Geen invloed", "minus-circle-outline"), choice("Werk gemist", "briefcase-outline"), choice("School gemist", "school-outline"), choice("Afspraak gemist", "calendar-remove-outline"), choice("Minder actief", "walk"), choice("Slaap verstoord", "sleep-off"), choice("Moeite met concentreren", "target")],
  factors: [choice("Stress", "flash-outline"), choice("Weinig slaap", "sleep-off"), choice("Fel licht", "brightness-7"), choice("Drukke dag", "calendar-clock"), choice("Weersverandering", "weather-partly-cloudy"), choice("Verandering in routine", "calendar-sync-outline"), choice("Geen idee", "help-circle-outline")],
};
export const regions = {
  front: [
    ["Kruin voor", 50, 5], ["Slaap rechts", 22, 24], ["Voorhoofd", 50, 24], ["Slaap links", 78, 24],
    ["Rond oog rechts", 21, 43], ["Neusbrug", 50, 43], ["Rond oog links", 79, 43],
    ["Wang rechts", 21, 62], ["Wang links", 79, 62], ["Kaak rechts", 21, 81], ["Kin", 50, 81], ["Kaak links", 79, 81],
  ],
  back: [
    ["Kruin achter", 50, 5], ["Achterhoofd rechts", 78, 25], ["Achterhoofd midden", 50, 36], ["Achterhoofd links", 22, 25],
    ["Achter oor rechts", 79, 52], ["Achter oor links", 21, 52], ["Nek rechts", 78, 81], ["Nek midden", 50, 81], ["Nek links", 22, 81],
  ],
} as const;

// Match complete presets only. Some English labels contain a comma themselves.
function translator(pairs: [string, string][], single: boolean) {
  const labels = new Map(pairs);
  const options = [...labels.keys()].map((label) => label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  const pattern = new RegExp(`(^|[,\\n])([ \\t]*)(${options})(?=[ \\t]*(?:[,\\n]|$))`, "g");
  return (text: string) => single ? labels.get(text) ?? text
    : text.replace(pattern, (_, separator, spaces, label) => separator + spaces + labels.get(label));
}

const presets = fields.map((field) => {
  const names = field === "location"
    ? [...regions.front, ...regions.back].map(([name]) => name)
    : (groups[field] ?? []).map(([name]) => name);
  const pairs: [string, string][] = names.map((name) => [name, choiceLabel(name, "en")]);
  return [field, {
    display: translator(pairs, field === "category"),
    store: translator(pairs.map(([nl, en]) => [en, nl]), field === "category"),
  }] as const;
});
const translations = new Map(presets);

export function displayChoices(field: Field, text: string, language: Language) {
  return language === "en" && field !== "notes" ? translations.get(field)!.display(text) : text;
}

export function storedChoices(field: Field, text: string, language: Language) {
  return language === "en" && field !== "notes" ? translations.get(field)!.store(text) : text;
}
