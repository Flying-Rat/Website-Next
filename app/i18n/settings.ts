// The one list of languages the site is served in. Routes, the switcher, metadata,
// the sitemap and the rewrites in next.config.ts are all generated from it.
// Adding a language: add it here, add its locale file to `resources.ts`, and give
// the `Record<Language, ...>` data (projects, privacy policy) its text.
export const LANGUAGES = {
  en: { ogLocale: 'en_US' },
  cs: { ogLocale: 'cs_CZ' },
  ja: { ogLocale: 'ja_JP' },
} as const;

export type Language = keyof typeof LANGUAGES;

export const languages = Object.keys(LANGUAGES) as Language[];

/** Served without a prefix (`/jobs`); every other language is prefixed (`/cs/jobs`). */
export const defaultLanguage: Language = 'en';

export function isLanguage(value: string): value is Language {
  return Object.hasOwn(LANGUAGES, value);
}

/** The URL of a site path (`/jobs`, `/`, `/#projects`) in a language. */
export function localizedPath(lang: Language, path: string): string {
  if (lang === defaultLanguage) {
    return path;
  }
  return path === '/' || path.startsWith('/#') ? `/${lang}${path.slice(1)}` : `/${lang}${path}`;
}

/** The language a URL is in and the site path it shows, the inverse of `localizedPath`. */
export function splitLocalizedPath(pathname: string): { lang: Language; path: string } {
  const [, first = '', ...rest] = pathname.split('/');
  if (isLanguage(first)) {
    return { lang: first, path: `/${rest.join('/')}` };
  }
  return { lang: defaultLanguage, path: pathname || '/' };
}

/** A language's English name (`cs` → "Czech"), for structured data and llms.txt. */
export function languageName(lang: Language): string {
  return new Intl.DisplayNames(['en'], { type: 'language' }).of(lang) ?? lang;
}
