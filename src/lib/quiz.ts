import type { Word } from "../data/types.ts";
import { shuffle } from "./text.ts";

export type Round =
  | { kind: "choice"; ask: "es" | "uk" | "audio"; word: Word; options: Word[] }
  | { kind: "pairs"; by: "uk" | "icon"; words: Word[] };

const choice = (ask: "es" | "uk" | "audio", word: Word, pool: Word[]): Round => ({
  kind: "choice",
  ask,
  word,
  options: shuffle([word, ...shuffle(pool.filter((w) => w.id !== word.id)).slice(0, 2)]),
});

/** Десять завдань, кожне зі своїми словами. Спершу беремо слова, позначені «Ще вчу». */
export function buildQuiz(pool: Word[], learning: (w: Word) => boolean): Round[] {
  const shuffled = shuffle(pool);
  const queue = [...shuffled.filter(learning), ...shuffled.filter((w) => !learning(w))];
  const take = (n: number) => queue.splice(0, n);

  const [a, b, c, d, e, f, g, h] = take(8);
  return [
    choice("es", a, pool),
    choice("es", b, pool),
    choice("audio", c, pool),
    { kind: "pairs", by: "uk", words: take(4) },
    choice("uk", d, pool),
    choice("uk", e, pool),
    choice("audio", f, pool),
    { kind: "pairs", by: "icon", words: take(4) },
    choice("es", g, pool),
    choice("uk", h, pool),
  ];
}
