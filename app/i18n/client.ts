'use client';

import { createInstance, type i18n } from 'i18next';
import { usePathname } from 'next/navigation';
import { createContext, createElement, useContext } from 'react';
import { I18nextProvider } from 'react-i18next';

import { messages } from './resources';
import {
  defaultLanguage,
  type Language,
  languages,
  localizedPath,
  splitLocalizedPath,
} from './settings';

const instances = new Map<Language, i18n>();

// One instance per language rather than one switched globally: pages in different
// languages are prerendered side by side, and a shared instance would leak one
// page's language into another.
function instanceFor(lang: Language): i18n {
  let instance = instances.get(lang);
  if (!instance) {
    instance = createInstance();
    void instance.init({
      lng: lang,
      fallbackLng: defaultLanguage,
      supportedLngs: languages,
      defaultNS: 'common',
      ns: 'common',
      resources: Object.fromEntries(
        languages.map((language) => [language, { common: messages[language] }]),
      ),
      initAsync: false,
    });
    instances.set(lang, instance);
  }
  return instance;
}

type LanguageState = { lang: Language; switchTo?: string };

const LanguageContext = createContext<LanguageState>({ lang: defaultLanguage });

/**
 * `switchTo` is the site path the language switch leads to when the current URL has
 * no counterpart in other languages (the 404); by default it keeps the current page.
 */
export function I18nProvider({
  lang,
  switchTo,
  children,
}: LanguageState & { children: React.ReactNode }) {
  return createElement(
    LanguageContext,
    { value: { lang, switchTo } },
    createElement(I18nextProvider, { i18n: instanceFor(lang) }, children),
  );
}

/** The language of the page being shown, which its URL decides. */
export function useLanguage(): Language {
  return useContext(LanguageContext).lang;
}

/** Maps a site path (`/jobs`, `/#projects`) to its URL in the page's language. */
export function useLocalizedPath(): (path: string) => string {
  const lang = useLanguage();
  return (path) => localizedPath(lang, path);
}

/** The URL of the current page in another language. */
export function useLanguageHref(): (lang: Language) => string {
  const { switchTo } = useContext(LanguageContext);
  const { path } = splitLocalizedPath(usePathname());
  return (lang) => localizedPath(lang, switchTo ?? path);
}

export { useTranslation } from 'react-i18next';
