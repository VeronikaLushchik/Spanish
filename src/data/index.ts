import { m1 } from "./m1.ts";
import { m2 } from "./m2.ts";
import { m3 } from "./m3.ts";
import { m4 } from "./m4.ts";
import { m5 } from "./m5.ts";
import { m6 } from "./m6.ts";
import type { FinalId, Lesson, Module, ModuleId, PartId, Phrase, Word } from "./types.ts";

export const MODULES: Module[] = [m1, m2, m3, m4, m5, m6];

/** Частини кожного уроку: спершу слова, потім правило, і лише тоді речення. */
export const PARTS: { id: PartId; title: string }[] = [
  { id: "words", title: "Слова" },
  { id: "rule", title: "Правило" },
  { id: "builder", title: "Речення" },
];

/** Чим завершується модуль. */
export const FINALS: { id: FinalId; title: string; about: string }[] = [
  { id: "reading", title: "Читання і слух", about: "Історія зі знайомих слів" },
  { id: "talk", title: "Жива розмова", about: "Діалог за роллю" },
];

export const getModule = (id: ModuleId): Module => MODULES.find((m) => m.id === id)!;

/** Усі уроки курсу по порядку. */
export const LESSONS: { m: Module; lesson: Lesson }[] = MODULES.flatMap((m) => m.lessons.map((lesson) => ({ m, lesson })));

export const lessonIndex = (id: string) => LESSONS.findIndex((x) => x.lesson.id === id);

export const ALL_WORDS: Word[] = LESSONS.flatMap((x) => x.lesson.words);

/** Найперше, що може знадобитися в скруті. Показується вгорі «Шпаргалки». */
export const EMERGENCY: Phrase[] = (
  [
    ["¡Ayuda!", "аю́да", "Допоможіть!", "🆘"],
    ["Llame al 112, por favor", "я́ме аль сіе́нто до́се, пор фабо́р", "Подзвоніть 112, будь ласка", "📞"],
    ["Necesito un médico", "несесі́то ун ме́діко", "Мені потрібен лікар", "🩺"],
    ["Me encuentro mal", "ме енкуе́нтро маль", "Мені погано", "🤢"],
    ["Me duele aquí", "ме дуе́ле акі́", "Мені болить тут", "👇"],
    ["Me he perdido", "ме е перді́до", "Я заблукала", "🗺️"],
    ["¿Habla ucraniano o inglés?", "а́бла украніа́но о інґле́с", "Ви говорите українською чи англійською?", "🌍"],
  ] as const
).map(([es, say, uk, icon]) => ({ id: `sos:${es}`, es, say, uk, icon, key: true }));
