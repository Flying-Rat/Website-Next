import { defaultLanguage, type Language, localizedPath } from '../i18n/settings';

export const SITE_URL = 'https://www.flying-rat.studio';
export const SITE_NAME = 'Flying Rat Studio';

export const SOCIAL_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
};

export const SOCIAL_PROFILES = {
  github: 'https://github.com/Flying-Rat',
  blog: 'https://tech.flying-rat.studio/',
  discord: 'https://discord.gg/M66zD5FsMn',
  facebook: 'https://www.facebook.com/FlyingRatStudio',
  x: 'https://x.com/flyingratstudio',
  youtube: 'https://www.youtube.com/@flyingratstudio/featured',
  twitch: 'https://www.twitch.tv/flyingratstudio',
  instagram: 'https://instagram.com/flyingrat.studio',
};

export const CONTACT_EMAILS = {
  projects: 'martin.pernica@flying-rat.studio',
  general: 'marty@flying-rat.studio',
  jobs: 'marty+jobs@flying-rat.studio',
  press: 'marty+press@flying-rat.studio',
};

/** The languages those addresses are answered in, which is not every language the site is in. */
export const CONTACT_LANGUAGES: Language[] = ['en', 'cs'];

export const PARTNER_URLS = {
  planA: 'https://planacollective.com/',
  zetLabs: 'https://www.zetlabs.ai/',
};

/** Every page, in every language. `id` names its title and description in `meta.pages`. */
export const SITE_PAGES = [
  { id: 'home', path: '/', priority: 1 },
  { id: 'jobs', path: '/jobs', priority: 0.8 },
  { id: 'press', path: '/press', priority: 0.5 },
  { id: 'privacyPolicy', path: '/games/privacy-policy', priority: 0.3 },
  { id: 'credits', path: '/credits', priority: 0.2 },
] as const;

export type SitePage = (typeof SITE_PAGES)[number];

/** An absolute URL for a path on this site; the home page has no trailing slash. */
export function absoluteUrl(path: string, lang: Language = defaultLanguage): string {
  const url = localizedPath(lang, path);
  return url === '/' ? SITE_URL : `${SITE_URL}${url}`;
}
