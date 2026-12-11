const INTERNATIONAL_MORSE_MAP: Record<string, string> = {
  A: '.-',
  B: '-...',
  C: '-.-.',
  D: '-..',
  E: '.',
  F: '..-.',
  G: '--.',
  H: '....',
  I: '..',
  J: '.---',
  K: '-.-',
  L: '.-..',
  M: '--',
  N: '-.',
  O: '---',
  P: '.--.',
  Q: '--.-',
  R: '.-.',
  S: '...',
  T: '-',
  U: '..-',
  V: '...-',
  W: '.--',
  X: '-..-',
  Y: '-.--',
  Z: '--..',
  '0': '-----',
  '1': '.----',
  '2': '..---',
  '3': '...--',
  '4': '....-',
  '5': '.....',
  '6': '-....',
  '7': '--...',
  '8': '---..',
  '9': '----.',
  '.': '.-.-.-',
  ',': '--..--',
  '?': '..--..',
  '/': '-..-.',
  '-': '-....-',
  '@': '.--.-.',
};

/**
 * Converts a website/brand name into standard International Morse Code,
 * preserving word boundaries and gracefully skipping unsupported characters.
 */
export function toInternationalMorse(input: string | null | undefined): string {
  if (!input || typeof input !== 'string') return '';
  const words = input.trim().toUpperCase().split(/\s+/).filter(Boolean);
  const encodedWords = words
    .map((word) => {
      const chars = Array.from(word)
        .map((ch) => INTERNATIONAL_MORSE_MAP[ch])
        .filter((code): code is string => Boolean(code));
      return chars.join(' ');
    })
    .filter(Boolean);

  return encodedWords.join(' / ');
}

/**
 * Derives a bold 1-character monogram from the current website name.
 */
export function getBrandMonogram(websiteName: string | null | undefined): string {
  if (!websiteName || typeof websiteName !== 'string') return 'D';
  const match = websiteName.trim().match(/[A-Za-z0-9]/);
  return match ? match[0].toUpperCase() : 'D';
}
