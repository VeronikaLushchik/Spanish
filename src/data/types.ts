import { say } from "../lib/say.ts";

export type ModuleId = "m1" | "m2" | "m3" | "m4" | "m5" | "m6";

/** Урок складається з трьох частин, а модуль завершують читання і розмова. */
export type PartId = "words" | "rule" | "builder";
export type FinalId = "reading" | "talk";

export interface Phrase {
  /** Стабільний ключ для localStorage. Не змінюйте текст es без потреби: зникне позначка «Знаю». */
  id: string;
  es: string;
  /** Проста вимова українськими літерами, з наголосом. */
  say: string;
  uk: string;
  icon: string;
  /** Показувати у «Шпаргалці» без пошуку. */
  key: boolean;
}

export interface Word {
  id: string;
  es: string;
  say: string;
  uk: string;
  icon: string;
  /** Дослівний переклад кожного слова у фразі, через |. */
  gloss?: string;
  /** Маленьке пояснення на картці. */
  note?: string;
}

export interface Example {
  es: string;
  uk: string;
}

/** Частина схеми речення: роль і слова, що її займають. */
export interface Block {
  role: string;
  es: string;
}

export interface Form {
  who: string;
  es: string;
  uk: string;
}

export interface Rule {
  title: string;
  text: string[];
  /** Схема: як складається речення. */
  pattern?: Block[];
  /** Форми, яких навчає це правило. Після уроку вони вважаються вивченими. */
  forms: Form[];
  examples: Example[];
  tip?: string;
}

export interface Question {
  prompt: string;
  /** Переклад або уточнення під запитанням. */
  sub?: string;
  /** Правильна відповідь завжди перша, на екрані варіанти перемішуються. */
  options: string[];
  explain: string;
}

export interface Sentence {
  uk: string;
  es: string;
  hint: string;
  /** Зайві слова серед плиток. */
  extra: string[];
  /** Інші правильні порядки слів. */
  alt: string[];
}

export interface Lesson {
  id: string;
  n: number;
  title: string;
  /** Що учениця зможе після уроку. */
  goal: string;
  words: Word[];
  rule: Rule;
  checks: Question[];
  sentences: Sentence[];
}

export interface Reading {
  title: string;
  intro: string;
  lines: { who?: string; es: string; uk: string }[];
  questions: Question[];
}

/** Репліка співрозмовника з готовими варіантами відповіді на неї. */
export interface ScriptLine {
  es: string;
  uk: string;
  suggest: Example[];
}

export interface Scenario {
  title: string;
  partner: string;
  icon: string;
  setting: string;
  goals: string[];
  /** Перша репліка плюс сценарій демо-режиму. Остання репліка завершує розмову. */
  script: ScriptLine[];
}

export interface Module {
  id: ModuleId;
  n: number;
  title: string;
  about: string;
  icon: string;
  /** Коротка місцева порада. */
  local: string;
  lessons: Lesson[];
  reading: Reading;
  scenario: Scenario;
}

/* Коротка форма запису, щоб уроки було легко читати і правити. */

type WordRow = [es: string, uk: string, icon: string, gloss?: string, note?: string];
type FormRow = [who: string, es: string, uk: string];
type ExampleRow = [es: string, uk: string];
type QuestionRow = [prompt: string, sub: string, options: string, explain: string];
type SentenceRow = [uk: string, es: string, hint: string, extra?: string, ...alt: string[]];

interface LessonRows {
  title: string;
  goal: string;
  words: WordRow[];
  rule: { title: string; text: string[]; pattern?: [role: string, es: string][]; forms?: FormRow[]; examples: ExampleRow[]; tip?: string };
  checks: QuestionRow[];
  sentences: SentenceRow[];
}

export const questions = (rows: QuestionRow[]): Question[] =>
  rows.map(([prompt, sub, options, explain]) => ({ prompt, sub: sub || undefined, options: options.split("|"), explain }));

export const lessons = (id: ModuleId, rows: LessonRows[]): Lesson[] =>
  rows.map((l, i) => ({
    id: `${id}l${i + 1}`,
    n: i + 1,
    title: l.title,
    goal: l.goal,
    words: l.words.map(([es, uk, icon, gloss, note]) => ({ id: `${id}l${i + 1}:${es}`, es, say: say(es), uk, icon, gloss: gloss || undefined, note })),
    rule: {
      title: l.rule.title,
      text: l.rule.text,
      pattern: l.rule.pattern?.map(([role, es]) => ({ role, es })),
      forms: (l.rule.forms ?? []).map(([who, es, uk]) => ({ who, es, uk })),
      examples: l.rule.examples.map(([es, uk]) => ({ es, uk })),
      tip: l.rule.tip,
    },
    checks: questions(l.checks),
    sentences: l.sentences.map(([uk, es, hint, extra, ...alt]) => ({ uk, es, hint, extra: extra ? extra.split(" ") : [], alt })),
  }));
