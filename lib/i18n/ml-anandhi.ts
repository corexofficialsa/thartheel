// Converts standard (Unicode) Malayalam into the key codes of the brand
// heading font "ML-TA Anandhi". That font is an older, non-Unicode font: its
// Malayalam letters sit on English keyboard keys (A = അ, I = ക, m = ാ ...).
// The page shows the converted text in Anandhi and keeps the real Malayalam
// text for screen readers and search engines.
//
// The tables were read from the font's own glyph chart. A teacher should
// look over every heading after any text change.

const CONSONANT: Record<string, string> = {
  ക: "I", ഖ: "J", ഗ: "K", ഘ: "L", ങ: "M",
  ച: "N", ഛ: "O", ജ: "P", ഝ: "Q", ഞ: "R",
  ട: "S", ഠ: "T", ഡ: "U", ഢ: "V", ണ: "W",
  ത: "X", ഥ: "Y", ദ: "Z", ധ: "[", ന: "\\",
  പ: "]", ഫ: "^", ബ: "_", ഭ: "`", മ: "a",
  യ: "b", ര: "c", റ: "d", ല: "e", ള: "f",
  ഴ: "g", വ: "h", ശ: "i", ഷ: "j", സ: "k", ഹ: "l",
};

const VOWEL: Record<string, string> = {
  അ: "A", ആ: "B", ഇ: "C", ഈ: "Cu", ഉ: "D", ഊ: "Du", ഋ: "E",
  എ: "F", ഏ: "G", ഐ: "sF", ഒ: "H", ഓ: "Hm", ഔ: "Hu",
};

// Signs written after the letter.
const SIGN_AFTER: Record<string, string> = {
  "ാ": "m", "ി": "n", "ീ": "o", "ു": "p", "ൂ": "q", "ൃ": "r", "ൗ": "u",
};

// Signs written before the letter (e, ee, ai), and the two-part o / oo / au.
const SIGN_BEFORE: Record<string, string> = { "െ": "s", "േ": "t", "ൈ": "ss" };
const SIGN_SPLIT: Record<string, [string, string]> = {
  "ൊ": ["s", "m"], "ോ": ["t", "m"], "ൌ": ["s", "u"],
};

const CHILLU: Record<string, string> = {
  "ൺ": "¨", "ൻ": "≥", "ർ": "¿", "ൽ": "¬", "ൾ": "ƒ",
};

// Letters joined into one shape.
const CONJUNCT: Record<string, string> = {
  "ക്ക": "°", "ക്ഷ": "£", "ക്ത": "‡", "ക്ല": "¢",
  "ങ്ക": "¶", "ങ്ങ": "ß",
  "ച്ച": "®", "ജ്ജ": "÷", "ജ്ഞ": "⁄", "ഞ്ച": "©", "ഞ്ഞ": "™",
  "ട്ട": "´", "ണ്ട": "@", "ണ്ണ": "Æ", "ണ്മ": "◊",
  "ത്ത": "Ø", "ത്ഥ": "∞", "ത്മ": "ﬂ", "ത്സ": "’",
  "ദ്ദ": "±", "ന്ദ": "µ", "ന്ധ": "‘", "ന്ന": "∂", "ന്മ": "∑", "ന്ത": "¥", "ന്ഥ": "Ÿ", "ന്റ": "‚",
  "പ്പ": "À", "മ്പ": "º", "യ്യ": "ø", "ല്ല": "√", "വ്വ": "∆", "ള്ള": "≈",
  "സ്ഥ": "ÿ", "സ്പ": "∏", "സ്സ": "Ã", "സ്ല": "…", "ഗ്ന": "·", "ഗ്ല": "•",
  "ശ്ച": "›", "ശ്ശ": "«", "ഹ്മ": "“", "ഹ്ന": "”", "റ്റ": "‰",
};

const VIRAMA = "്";
const ZWJ = "\u200D";
const ZWNJ = "\u200C";

/** Consonant cluster (letters joined by virama) → Anandhi codes. */
function cluster(letters: string[]): string {
  const key = letters.join(VIRAMA);
  if (CONJUNCT[key]) return CONJUNCT[key];
  if (letters.length === 1) return CONSONANT[letters[0]] ?? letters[0];
  const last = letters[letters.length - 1];
  const rest = letters.slice(0, -1);
  if (last === "ര") return "{" + cluster(rest);
  if (last === "യ") return cluster(rest) + "y";
  if (last === "വ") return cluster(rest) + "z";
  // Longest known start, then a visible virama and the remainder.
  for (let n = letters.length - 1; n >= 1; n--) {
    const head = letters.slice(0, n).join(VIRAMA);
    if (n === 1 || CONJUNCT[head]) {
      return cluster(letters.slice(0, n)) + "v" + cluster(letters.slice(n));
    }
  }
  return key;
}

export function toAnandhi(text: string): string {
  const chars = [...text];
  let out = "";
  let i = 0;
  while (i < chars.length) {
    const ch = chars[i];

    if (CONSONANT[ch]) {
      const letters = [ch];
      i++;
      // Old-style chillu: consonant + virama + ZWJ.
      if (chars[i] === VIRAMA && chars[i + 1] === ZWJ) {
        const chillu = { ണ: "ൺ", ന: "ൻ", ര: "ർ", ല: "ൽ", ള: "ൾ" }[ch];
        if (chillu) {
          out += CHILLU[chillu];
          i += 2;
          continue;
        }
      }
      while (chars[i] === VIRAMA && CONSONANT[chars[i + 1]]) {
        letters.push(chars[i + 1]);
        i += 2;
      }
      let body = cluster(letters);
      const sign = chars[i];
      if (SIGN_AFTER[sign]) {
        body += SIGN_AFTER[sign];
        i++;
      } else if (SIGN_BEFORE[sign]) {
        body = SIGN_BEFORE[sign] + body;
        i++;
      } else if (SIGN_SPLIT[sign]) {
        body = SIGN_SPLIT[sign][0] + body + SIGN_SPLIT[sign][1];
        i++;
      } else if (sign === VIRAMA) {
        body += "v";
        i++;
        if (chars[i] === ZWNJ) i++;
      }
      out += body;
      continue;
    }

    if (VOWEL[ch]) out += VOWEL[ch];
    else if (CHILLU[ch]) out += CHILLU[ch];
    else if (ch === "ം") out += "w";
    else if (ch === "ഃ") out += "x";
    else if (ch === "-" || ch === "–") out += "˛";
    else if (ch !== ZWJ && ch !== ZWNJ) out += ch;
    i++;
  }
  return out;
}

/** Splits a heading into Malayalam parts (for Anandhi) and Latin parts. */
export function anandhiRuns(text: string): { text: string; anandhi: boolean }[] {
  return text
    .split(/([A-Za-z][A-Za-z'’.&]*(?:\s+[A-Za-z][A-Za-z'’.&]*)*)/)
    .filter(Boolean)
    .map((part) =>
      /[A-Za-z]/.test(part) ? { text: part, anandhi: false } : { text: toAnandhi(part), anandhi: true },
    );
}
