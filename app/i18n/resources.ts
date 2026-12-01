import csCommon from '../locales/cs.json';
import enCommon from '../locales/en.json';
import jaCommon from '../locales/ja.json';
import { tieShortWordsDeep } from '../utils/czechTypography';
import type { Language } from './settings';

export type Messages = typeof enCommon;

/** Every language's copy, as the pages render it. Shared by the server (metadata) and the client. */
export const messages: Record<Language, Messages> = {
  en: enCommon,
  cs: tieShortWordsDeep(csCommon),
  ja: jaCommon,
};
