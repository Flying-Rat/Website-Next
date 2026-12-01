import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Geist_Mono, Mona_Sans } from 'next/font/google';

import { I18nProvider } from '../i18n/client';
import { messages } from '../i18n/resources';
import { type Language, languageName, languages } from '../i18n/settings';
import {
  CONTACT_EMAILS,
  CONTACT_LANGUAGES,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE,
  SOCIAL_PROFILES,
} from '../lib/site';
import { ConsoleGreeting } from './ConsoleGreeting';
import { ThemeProvider } from './ThemeProvider';

import '../globals.css';

// `subsets` lists what is preloaded. Only Latin is; the extended-Latin files (Czech)
// are still declared and load when first needed.
// Mona Sans ships a width axis; headings use the wide cut (see `.font-display`).
const monaSans = Mona_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mona',
  axes: ['wdth'],
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist-mono',
});

function structuredData(lang: Language) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        legalName: 'GADEN ALPHA s.r.o.',
        url: SITE_URL,
        logo: `${SITE_URL}/press-kit/company/RGB_PNG_fr_horizontal_black.png`,
        image: `${SITE_URL}${SOCIAL_IMAGE.url}`,
        description: messages[lang].meta.pages.home.description,
        foundingDate: '2022',
        vatID: 'CZ09949194',
        email: CONTACT_EMAILS.general,
        numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 30 },
        contactPoint: [
          { contactType: 'sales', email: CONTACT_EMAILS.projects },
          { contactType: 'press', email: CONTACT_EMAILS.press },
          { contactType: 'recruitment', email: CONTACT_EMAILS.jobs },
        ].map((point) => ({
          '@type': 'ContactPoint',
          ...point,
          availableLanguage: CONTACT_LANGUAGES.map(languageName),
        })),
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Bubenská 1477/1',
          postalCode: '170 00',
          addressLocality: 'Prague',
          addressCountry: 'CZ',
        },
        sameAs: Object.values(SOCIAL_PROFILES),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: languages,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };
}

/** The `<html>` document every page renders in: fonts, theme, copy and structured data. */
export function SiteDocument({
  lang,
  switchTo,
  children,
}: {
  lang: Language;
  /** See `I18nProvider`. */
  switchTo?: string;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={lang}
      className={`${monaSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-page text-ink antialiased">
        <I18nProvider lang={lang} switchTo={switchTo}>
          <ThemeProvider>
            {children}
            <ConsoleGreeting />
          </ThemeProvider>
        </I18nProvider>
        <script
          type="application/ld+json"
          // oxlint-disable-next-line react/no-danger -- JSON-LD has to be raw script text; `<` is escaped so the payload cannot close the tag
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData(lang)).replaceAll('<', '\\u003c'),
          }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
