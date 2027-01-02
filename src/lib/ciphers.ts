export interface CipherOptions {
  keepCase: boolean;
  keepPunctuation: boolean;
}

const isLetter = (char: string): boolean => /[a-zA-Z]/.test(char);

// Runs `shift` over each letter as a 0-25 index (with its position among the letters, which
// Vigenère needs) and applies the case and punctuation options to the result.
function mapLetters(
  text: string,
  options: CipherOptions,
  shift: (index: number, letterNumber: number) => number,
): string {
  let letterNumber = 0;
  let out = "";
  for (const char of text) {
    if (!isLetter(char)) {
      if (options.keepPunctuation) out += char;
      continue;
    }
    const base = char === char.toUpperCase() ? 65 : 97;
    const index = (((shift(char.charCodeAt(0) - base, letterNumber) % 26) + 26) % 26) + base;
    letterNumber++;
    const letter = String.fromCharCode(index);
    out += options.keepCase ? letter : letter.toLowerCase();
  }
  return out;
}

export const caesar = (text: string, shift: number, options: CipherOptions): string =>
  mapLetters(text, options, (i) => i + shift);

export const rot13 = (text: string, options: CipherOptions): string => caesar(text, 13, options);

export const atbash = (text: string, options: CipherOptions): string =>
  mapLetters(text, options, (i) => 25 - i);

/** Every Caesar decoding of `text`, shifts 1 to 25. */
export const caesarBruteForce = (
  text: string,
  options: CipherOptions,
): { shift: number; result: string }[] =>
  Array.from({ length: 25 }, (_, i) => ({ shift: i + 1, result: caesar(text, -(i + 1), options) }));

/** Non-letters in the keyword are ignored. With no letters left, the text comes back as is. */
export function vigenere(
  text: string,
  keyword: string,
  decode: boolean,
  options: CipherOptions,
): string {
  const key = keyword.replace(/[^a-zA-Z]/g, "").toUpperCase();
  if (!key) return text;
  return mapLetters(text, options, (i, n) => {
    const k = key.charCodeAt(n % key.length) - 65;
    return decode ? i - k : i + k;
  });
}
