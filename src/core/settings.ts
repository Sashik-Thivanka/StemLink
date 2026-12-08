import { effect, signal } from '@preact/signals';
import type { Locale } from './i18n/catalog';

const STORAGE_KEY = 'stemlink.settings.v1';

type Settings = {
  locale: Locale;
  reduceMotion: boolean;
};

function readSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSettings();
    const parsed = JSON.parse(raw) as Partial<Settings>;
    return {
      locale: parsed.locale === 'si' || parsed.locale === 'ta' ? parsed.locale : 'en',
      reduceMotion: Boolean(parsed.reduceMotion),
    };
  } catch {
    return defaultSettings();
  }
}

function defaultSettings(): Settings {
  const mq =
    typeof matchMedia !== 'undefined' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  return { locale: 'en', reduceMotion: mq?.matches ?? false };
}

export const settings = signal<Settings>(typeof localStorage !== 'undefined' ? readSettings() : defaultSettings());

if (typeof document !== 'undefined') {
  effect(() => {
    const { locale, reduceMotion } = settings.value;
    document.documentElement.lang = locale;
    document.documentElement.dataset.reduceMotion = reduceMotion ? 'true' : 'false';
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings.value));
  });
}

export function setLocale(locale: Locale): void {
  settings.value = { ...settings.value, locale };
}

export function setReduceMotion(reduceMotion: boolean): void {
  settings.value = { ...settings.value, reduceMotion };
}

export function prefersReducedMotion(): boolean {
  if (settings.value.reduceMotion) return true;
  if (typeof matchMedia === 'undefined') return false;
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}