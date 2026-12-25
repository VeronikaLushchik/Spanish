import { LESSONS, lessonIndex } from "../data/index.ts";
import type { Lesson, Word } from "../data/types.ts";
import { shuffle } from "./text.ts";

export type Round =
  | { kind: "card"; word: Word }
  /** Правильне слово в options перше. */
  | { kind: "choice"; ask: "es" | "uk" | "audio"; word: Word; options: Word[]; review?: boolean }
  | { kind: "pairs"; words: Word[] };

const chunk = <T,>(xs: T[], size: number): T[][] => Array.from({ length: Math.ceil(xs.length / size) }, (_, i) => xs.slice(i * size, i * size + size));

/** Хибні варіанти беремо лише з того, що вже показували. */
const choice = (ask: "es" | "uk" | "audio", word: Word, seen: Word[], review = false): Round => {
  const others = shuffle(seen.filter((w) => w.uk !== word.uk && w.es !== word.es));
  return { kind: "choice", ask, word, options: [word, ...others.slice(0, 2)], review };
};

/** Що повторити перед новим уроком: спершу складні слова, потім по одному з недавніх і давніших уроків. */
function toReview(at: number, learning: (w: Word) => boolean): Word[] {
  const before = LESSONS.slice(0, at).map((x) => x.lesson.words);
  const hard = shuffle(before.flat().filter(learning)).slice(0, 2);
  const spaced = [1, 2, 4, 7].flatMap((back) => shuffle(before[at - back] ?? []).slice(0, 1));
  return [...new Set([...hard, ...spaced])].slice(0, 4);
}

/**
 * Слова уроку: пригадуємо старе, потім малими порціями нове.
 * Після кожної порції карток одразу впізнаємо ці самі слова, а наприкінці згадуємо їх самі.
 */
export function wordRounds(lesson: Lesson, learning: (w: Word) => boolean): Round[] {
  const at = lessonIndex(lesson.id);
  const old = LESSONS.slice(0, at).flatMap((x) => x.lesson.words);
  const rounds: Round[] = toReview(at, learning).map((w) => choice("es", w, old, true));

  const seen: Word[] = [];
  const size = lesson.words.length % 4 === 1 ? 3 : 4;
  for (const part of chunk(lesson.words, size)) {
    rounds.push(...part.map((word): Round => ({ kind: "card", word })));
    seen.push(...part);
    const pool = seen.length >= 3 ? seen : [...seen, ...old];
    rounds.push(...shuffle(part).map((w, i) => choice(i % 2 ? "audio" : "es", w, pool)));
  }
  const mixed = shuffle(lesson.words);
  rounds.push({ kind: "pairs", words: mixed.slice(0, 4) }, { kind: "pairs", words: mixed.slice(-4) });
  rounds.push(...shuffle(lesson.words).slice(0, 4).map((w) => choice("uk", w, lesson.words)));
  return rounds;
}
