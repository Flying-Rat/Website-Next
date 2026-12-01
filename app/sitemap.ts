import type { MetadataRoute } from 'next';

import { languages } from './i18n/settings';
import { languageAlternates } from './lib/seo';
import { absoluteUrl, SITE_PAGES } from './lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PAGES.flatMap(({ path, priority }) =>
    languages.map((lang) => ({
      url: absoluteUrl(path, lang),
      priority,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
