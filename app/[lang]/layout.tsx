import { SiteDocument } from '../components/SiteDocument';
import { languages } from '../i18n/settings';
import { pageLanguage } from '../lib/seo';

// Only the languages in `languages` exist; any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export { siteMetadata as metadata, siteViewport as viewport } from '../lib/seo';

export default async function RootLayout({ children }: LayoutProps<'/[lang]'>) {
  return <SiteDocument lang={await pageLanguage()}>{children}</SiteDocument>;
}
