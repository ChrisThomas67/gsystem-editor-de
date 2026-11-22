/**
 * Languages of the editor. Texts are written in English in the source as tr`...` (a tagged template);
 * t looks them up in the chosen language's table and falls back to English.
 * Adding a language: a table like i18n/de.ts and an entry in LANGUAGES.
 */
import { DE } from "./i18n/de";

export type Translation = Record<string, string | { s: string[]; o: number[] }>;
export const LANGUAGES = [["en", "English", null], ["de", "Deutsch", DE]] as const;
export type Lang = (typeof LANGUAGES)[number][0];
const LANG_KEY = "gsystem-editor.lang";

export function currentLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (LANGUAGES.some(([key]) => key === saved)) return saved as Lang;
  } catch {
    // Not stored: follow the system.
  }
  const system = (navigator.languages?.[0] ?? navigator.language ?? "en").toLowerCase();
  return LANGUAGES.find(([key]) => system.startsWith(key))?.[0] ?? "en";
}

const LANG = currentLang();
const TABLE: Translation | null = LANGUAGES.find(([key]) => key === LANG)?.[2] ?? null;
/** Locale for dates and times. */
export const LOCALE = LANG === "de" ? "de-DE" : "en-GB";
if (typeof document !== "undefined") document.documentElement.lang = LANG;

export function tr(strings: TemplateStringsArray, ...values: unknown[]): string {
  const entry = TABLE?.[strings.join("\u0001")];
  if (entry === undefined) return strings.reduce((out, s, i) => out + String(values[i - 1]) + s);
  if (typeof entry === "string") return entry;
  return entry.s.reduce((out, s, i) => out + String(values[entry.o[i - 1]]) + s);
}

/** The user's pick: remembered, then the app restarts in that language. */
export function chooseLang(lang: Lang): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Kept for this session only.
  }
  location.reload();
}
