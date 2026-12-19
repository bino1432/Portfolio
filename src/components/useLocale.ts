import { useEffect, useSyncExternalStore } from "react";
import {
  defaultLocale,
  htmlLang,
  locales,
  type Locale,
} from "@/content/translations";

const STORAGE_KEY = "locale";
const listeners = new Set<() => void>();

// Holds the choice for this visit, even when localStorage is blocked.
let chosenLocale: Locale | null = null;

function getSnapshot(): Locale {
  if (chosenLocale) return chosenLocale;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return locales.find((locale) => locale === stored) ?? defaultLocale;
  } catch {
    return defaultLocale;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setLocale(locale: Locale) {
  chosenLocale = locale;
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // The choice just won't be remembered on the next visit.
  }
  listeners.forEach((listener) => listener());
}

/** Current language, remembered between visits. The server renders Portuguese. */
export function useLocale() {
  const locale = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => defaultLocale,
  );

  useEffect(() => {
    document.documentElement.lang = htmlLang[locale];
  }, [locale]);

  return [locale, setLocale] as const;
}
