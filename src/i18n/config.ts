// Central language configuration. Add a new language here and in src/i18n/ui.ts,
// then create the matching route wrappers under src/pages/<lang>/.
export const LANGUAGES = [
  {
    code: 'en',
    short: 'EN',
    label: 'English',
    htmlLang: 'en',
    ogLocale: 'en_US',
  },
  {
    code: 'es',
    short: 'ES',
    label: 'Español',
    htmlLang: 'es',
    ogLocale: 'es_ES',
  },
] as const;

export type Lang = (typeof LANGUAGES)[number]['code'];

export const DEFAULT_LANG: Lang = 'en';
export const LOCALE_CODES: Lang[] = ['en', 'es'];

export function getLangFromPath(pathname: string): Lang {
  return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en';
}

export function getLanguage(lang: Lang) {
  return LANGUAGES.find((language) => language.code === lang) ?? LANGUAGES[0];
}

/** Prefix a root-relative path with the language segment when needed. */
export function localizePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === DEFAULT_LANG) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** Remove the language prefix, returning the default-language path. */
export function stripLang(pathname: string): string {
  if (pathname === '/es' || pathname === '/es/') return '/';
  return pathname.replace(/^\/es(?=\/)/, '') || '/';
}

export function normalizePath(pathname: string): string {
  const path = pathname.replace(/\/index\.html$/, '/');
  return path.endsWith('/') ? path : `${path}/`;
}

/**
 * Pages that exist in both languages. Everything else (preview drafts, the 404
 * page) falls back to the selected language's home page.
 */
export function hasEquivalent(pathname: string): boolean {
  const path = normalizePath(stripLang(pathname));
  return !(
    path === '/404/' ||
    path === '/404.html/' ||
    path.startsWith('/writeups/preview/')
  );
}

/** Target URL for the language switch, with a safe fallback to the home page. */
export function getAlternatePath(pathname: string, target: Lang): string {
  if (!hasEquivalent(pathname)) return localizePath(target, '/');
  return localizePath(target, normalizePath(stripLang(pathname)));
}

export function getAlternateLinks(pathname: string): { lang: Lang; href: string }[] {
  if (!hasEquivalent(pathname)) return [];
  const path = normalizePath(stripLang(pathname));
  return LANGUAGES.map((language) => ({
    lang: language.code,
    href: localizePath(language.code, path),
  }));
}
