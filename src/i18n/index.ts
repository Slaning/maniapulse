/**
 * Locale primitives. Chinese is the source language and keeps the root URLs,
 * English lives under /en so existing links and search indexes stay valid.
 */
export const locales = ['zh', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'zh';

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string; ogLocale: string }> = {
  zh: { label: '中文', short: '中', htmlLang: 'zh-CN', ogLocale: 'zh_CN' },
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
};

/** Drops the trailing slash Astro may add for directory routes. */
function normalize(pathname: string) {
  return pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function localeFromPath(pathname: string): Locale {
  const path = normalize(pathname);
  return path === '/en' || path.startsWith('/en/') ? 'en' : defaultLocale;
}

/** Prefixes an internal path with the locale segment; Chinese stays at the root. */
export function localePath(locale: Locale, path: string): string {
  const clean = normalize(path);
  if (locale === defaultLocale) return clean;
  return clean === '/' ? '/en' : `/en${clean}`;
}

/** The current page in another language. */
export function switchPath(pathname: string, to: Locale): string {
  const current = localeFromPath(pathname);
  const base = current === defaultLocale ? normalize(pathname) : normalize(pathname).slice(3) || '/';
  return localePath(to, base);
}
