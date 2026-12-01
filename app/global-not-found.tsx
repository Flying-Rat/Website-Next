import type { Metadata } from 'next';

import { SiteDocument } from './components/SiteDocument';
import { messages } from './i18n/resources';
import { defaultLanguage } from './i18n/settings';
import { siteMetadata } from './lib/seo';
import { SITE_NAME } from './lib/site';
import { NotFoundClient } from './NotFoundClient';

// Served, prerendered, for every URL no page matches. It is built once, so it is in
// the default language.
const { label, body } = messages[defaultLanguage].notFound;

export { siteViewport as viewport } from './lib/seo';
export const metadata: Metadata = {
  ...siteMetadata,
  title: `${label} | ${SITE_NAME}`,
  description: body,
};

export default function GlobalNotFound() {
  return (
    <SiteDocument lang={defaultLanguage} switchTo="/">
      <NotFoundClient />
    </SiteDocument>
  );
}
