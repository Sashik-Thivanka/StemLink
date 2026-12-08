import { settings } from '../settings';
import { catalogs, format, type StringKey } from './catalog';

export type { Locale, StringKey } from './catalog';
export { setLocale } from '../settings';

export function t(key: StringKey, vars?: Record<string, string | number>): string {
  const locale = settings.value.locale;
  const table = catalogs[locale];
  const text = table[key] ?? catalogs.en[key] ?? key;
  return vars ? format(text, vars) : text;
}

export function localeLabel(): string {
  const locale = settings.value.locale;
  if (locale === 'si') return t('ror.language.si');
  if (locale === 'ta') return t('ror.language.ta');
  return t('ror.language.en');
}