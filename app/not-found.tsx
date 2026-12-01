import type { Metadata } from 'next';

import en from './locales/en.json';
import { NotFoundClient } from './NotFoundClient';

// The root layout's cards describe the home page; a missing URL must not share them.
export const metadata: Metadata = {
  title: `${en.notFound.label} | Flying Rat Studio`,
  description: en.notFound.body,
  keywords: null,
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return <NotFoundClient />;
}
