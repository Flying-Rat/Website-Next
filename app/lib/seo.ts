import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { lang as langParam } from 'next/root-params';

import { messages } from '../i18n/resources';
import {
  defaultLanguage,
  isLanguage,
  type Language,
  LANGUAGES,
  languages,
  localizedPath,
} from '../i18n/settings';
import { absoluteUrl, SITE_NAME, SITE_PAGES, SITE_URL, type SitePage, SOCIAL_IMAGE } from './site';

export const siteViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f6f3' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0b' },
  ],
};

/** What every page shares. Titles, descriptions, links and cards are each page's own. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  formatDetection: {
    telephone: false,
    date: false,
    email: false,
    address: false,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

/** The language of the page being rendered, from its URL. Server only. */
export async function pageLanguage(): Promise<Language> {
  const lang = await langParam();
  if (!isLanguage(lang)) {
    notFound();
  }
  return lang;
}

/** The page at `path` in every language, for `hreflang` links and the sitemap. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(languages.map((lang) => [lang, absoluteUrl(path, lang)])),
    'x-default': absoluteUrl(path, defaultLanguage),
  };
}

export function socialImage(lang: Language) {
  return { ...SOCIAL_IMAGE, alt: messages[lang].meta.socialImageAlt };
}

export function pageMetadata(lang: Language, { id, path }: SitePage): Metadata {
  const { title, description, socialDescription } = messages[lang].meta.pages[id];
  const url = localizedPath(lang, path);
  const image = socialImage(lang);

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title,
      description: socialDescription,
      url,
      siteName: SITE_NAME,
      locale: LANGUAGES[lang].ogLocale,
      alternateLocale: languages
        .filter((other) => other !== lang)
        .map((other) => LANGUAGES[other].ogLocale),
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: socialDescription,
      images: [image],
    },
  };
}

/** A page's `generateMetadata`: its title, description, links and cards in the page's language. */
export function metadataFor(id: SitePage['id']): () => Promise<Metadata> {
  const page = SITE_PAGES.find((candidate) => candidate.id === id);
  if (!page) {
    throw new Error(`No page "${id}" in SITE_PAGES`);
  }
  return async () => pageMetadata(await pageLanguage(), page);
}
