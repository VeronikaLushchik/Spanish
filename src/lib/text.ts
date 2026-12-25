const PROPER = new Set(["Ferrol", "Ucrania", "Galicia", "Olena", "España", "Carmen", "B"]);

/** Речення без розділових знаків, розбите на слова. */
const split = (sentence: string) => sentence.replace(/[¿?¡!.,;:…]/g, " ").split(/\s+/).filter(Boolean);

/** Слова речення для словника і перевірки: усе малими літерами. */
export const tokens = (sentence: string): string[] => split(sentence).map((w) => w.toLowerCase());

/** Плитки для складання речення: власні імена лишаються з великої літери. */
export const tiles = (sentence: string): string[] => split(sentence).map((w) => (PROPER.has(w) ? w : w.toLowerCase()));

export function shuffle<T>(items: readonly T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Для пошуку: без наголосів, регістру і розділових знаків. */
export const fold = (s: string) =>
  s
    .toLowerCase()
    // й та ї зберігаємо: їхні позначки це частина літери, а не наголос.
    .replace(/й/g, "\u0001")
    .replace(/ї/g, "\u0002")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\u0001/g, "й")
    .replace(/\u0002/g, "ї")
    .replace(/[¿?¡!.,;:…’'()]/g, "")
    .trim();

/** «1 слово, 2 слова, 5 слів» */
export function plural(n: number, one: string, few: string, many: string) {
  const d = n % 10;
  const h = n % 100;
  const word = d === 1 && h !== 11 ? one : d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
  return `${n} ${word}`;
}
