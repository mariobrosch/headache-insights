import nl from "./nl.json";

export type Language = "en" | "nl";

export function languageFor(value?: string): Language {
  return value?.toLowerCase().split("-")[0] === "nl" ? "nl" : "en";
}

export function locale(language: Language): string {
  return language === "nl" ? "nl-NL" : "en-GB";
}

export function t(message: string, language: Language, values?: Record<string, string | number>): string {
  const translated = language === "nl" && Object.hasOwn(nl, message) ? nl[message as keyof typeof nl] : message;
  return values ? translated.replace(/\{(\w+)\}/g, (token, key: string) => String(values[key] ?? token)) : translated;
}

const englishByDutch = new Map(Object.entries(nl).map(([english, dutch]) => [dutch, english]));

// Wizard selections retain their existing stored values when the UI language changes.
export function choiceLabel(value: string, language: Language): string {
  return language === "en" ? englishByDutch.get(value) ?? value : value;
}
