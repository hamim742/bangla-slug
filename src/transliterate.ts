import {
  CONJUNCTS, CONSONANTS, DIGITS, INDEPENDENT_VOWELS, MARKS, NUKTA, VIRAMA, VOWEL_SIGNS,
} from "./map";

const isBengaliChar = (ch: string | undefined): boolean =>
  !!ch && ch >= "ঀ" && ch <= "৿" && !(ch in DIGITS);

/** ড + ় -> ড় etc. so the nukta forms are single characters. */
function composeNukta(text: string): string {
  return text
    .replace(/ড়/g, "ড়")
    .replace(/ঢ়/g, "ঢ়")
    .replace(/য়/g, "য়");
}

/**
 * Convert Bangla script to Latin letters (a readable, slug-friendly romanization).
 * Non-Bangla characters are passed through unchanged.
 */
export function transliterate(input: string): string {
  const chars = Array.from(composeNukta(input.normalize("NFC")));
  let out = "";

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];

    // Conjunct like ক্ষ is 3 chars: treat it as one consonant unit
    const triple = chars.slice(i, i + 3).join("");
    let unit: string | undefined;
    if (triple in CONJUNCTS) {
      unit = CONJUNCTS[triple];
      i += 2;
    } else if (ch in CONSONANTS) {
      unit = CONSONANTS[ch];
    }

    if (unit !== undefined) {
      out += unit;
      const next = chars[i + 1];
      if (next === VIRAMA) { i++; continue; }        // conjunct: no vowel
      if (next && next in VOWEL_SIGNS) continue;     // vowel sign adds its own sound
      // Inherent "o": only when the word continues (schwa is dropped at word end)
      if (next === "ং" || (isBengaliChar(next) && next !== NUKTA && !(next! in MARKS))) out += "o";
      continue;
    }
    if (ch in INDEPENDENT_VOWELS) { out += INDEPENDENT_VOWELS[ch]; continue; }
    if (ch in VOWEL_SIGNS) { out += VOWEL_SIGNS[ch]; continue; }
    if (ch in MARKS) { out += MARKS[ch]; continue; }
    if (ch in DIGITS) { out += DIGITS[ch]; continue; }
    if (ch === VIRAMA || ch === NUKTA) continue;
    if (ch === "।") { out += " "; continue; }

    out += ch;
  }
  return out;
}
