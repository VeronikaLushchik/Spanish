export type ModuleId = "m1" | "m2" | "m3" | "m4" | "m5" | "m6";
export type StepId = "words" | "rule" | "builder" | "reading" | "talk";

export interface Word {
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

export interface Example {
  es: string;
  uk: string;
}

export interface RuleBlock {
  title: string;
  text: string;
  examples: Example[];
  tip?: string;
}

export interface Question {
  prompt: string;
  /** Переклад або уточнення під запитанням. */
  sub?: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface Sentence {
  uk: string;
  es: string;
  /** Інші правильні порядки слів. */
  alt?: string[];
  /** Зайві слова серед плиток. */
  extra?: string[];
  hint: string;
}

export interface Reading {
  title: string;
  intro: string;
  lines: { who?: string; es: string; uk: string }[];
  questions: Question[];
}

/** Репліка співрозмовника з двома готовими варіантами відповіді на неї. */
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
  words: Word[];
  ruleTitle: string;
  rule: RuleBlock[];
  ruleQuestions: Question[];
  sentences: Sentence[];
  reading: Reading;
  scenario: Scenario;
}

type Row = [es: string, say: string, uk: string, icon: string, key?: 1];

export const words = (id: ModuleId, rows: Row[]): Word[] =>
  rows.map(([es, say, uk, icon, key]) => ({ id: `${id}:${es}`, es, say, uk, icon, key: key === 1 }));
