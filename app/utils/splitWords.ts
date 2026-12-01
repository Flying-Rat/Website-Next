import type { Language } from '../i18n/settings';

// Japanese is written without spaces, so it has no words to split on, and a line
// should break between phrases rather than inside one. A phrase is close to a run
// of kanji, katakana or Latin, the hiragana that inflects it and the punctuation
// that closes it ("開発チームです。"), which needs no dictionary to find. A real
// segmenter (`Intl.Segmenter`) cuts differently in each browser and in Node, and
// the pieces are rendered on both sides, so it would break hydration.
const JAPANESE_PHRASE =
  /[^\p{Script=Hiragana}、。！？：）」』]*\p{Script=Hiragana}*[、。！？：）」』]*/gu;

/** Copy as the pieces a line may break between, and what is written between two of them. */
export function splitWords(text: string, lang: Language): { words: string[]; gap: string } {
  if (lang === 'ja') {
    return { words: text.match(JAPANESE_PHRASE)?.filter(Boolean) ?? [text], gap: '' };
  }
  // An ordinary space only: a non-breaking one ties a Czech one-letter word to the next.
  return { words: text.split(' '), gap: ' ' };
}
