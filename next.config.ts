import type { NextConfig } from 'next';

import { defaultLanguage, languages } from './app/i18n/settings';

// Pages live under `app/[lang]`. The default language is served without its prefix
// (`/jobs` shows `/en/jobs`), every other language keeps it (`/cs/jobs`), and the
// prefixed default-language URL redirects so each page has exactly one address.
const prefixed = languages.filter((lang) => lang !== defaultLanguage);
const unprefixedPath =
  prefixed.length > 0 ? `/:path((?!(?:${prefixed.join('|')})(?:/|$)).*)` : '/:path*';

const nextConfig = {
  reactStrictMode: true,
  // Standalone output is what the Dockerfile copies.
  output: 'standalone',
  // Inlined at build time, so the server and the browser agree on the fallback
  // year the footer prints before it hydrates.
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
  reactCompiler: true,
  poweredByHeader: false,
  allowedDevOrigins: ['localhost'],
  experimental: {
    turbopackFileSystemCacheForDev: true,
    // Pages sit under `app/[lang]`, so there is no single root layout for a 404 of
    // an unmatched URL; `app/global-not-found.tsx` is that page.
    globalNotFound: true,
  },
  redirects: async () => [
    { source: `/${defaultLanguage}`, destination: '/', permanent: true },
    { source: `/${defaultLanguage}/:path*`, destination: '/:path*', permanent: true },
  ],
  rewrites: async () => ({
    beforeFiles: [],
    // After files, so public assets and the sitemap, robots.txt and llms.txt routes
    // are served as they are.
    afterFiles: [
      { source: '/', destination: `/${defaultLanguage}` },
      { source: unprefixedPath, destination: `/${defaultLanguage}/:path` },
    ],
    fallback: [],
  }),
} satisfies NextConfig;

export default nextConfig;
