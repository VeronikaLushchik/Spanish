import { tokens } from "../lib/text.ts";
import { LESSONS, MODULES } from "./index.ts";
import type { Lesson, ModuleId } from "./types.ts";

/** Імена: їх не вчимо, але пояснюємо, якщо на них натиснути. */
export const NAMES: Record<string, string> = {
  olena: "Олена",
  carmen: "Кармен, жіноче ім’я",
  ferrol: "Ферроль, ваше місто",
  manolo: "Маноло, чоловіче ім’я",
  antonio: "Антоніо, чоловіче ім’я",
  lolo: "Лоло, ім’я собаки",
  lucía: "Лусія, жіноче ім’я",
  pilar: "Пілар, жіноче ім’я",
  b: "літера B, квартира",
};

const ARTICLES = new Set(["el", "la", "los", "las", "un", "una"]);

/** Слова, яких навчає один урок, з перекладом кожного окремо. */
export function taughtBy(lesson: Lesson): [token: string, uk: string][] {
  const out: [string, string][] = [];
  for (const w of lesson.words) {
    const parts = tokens(w.es);
    const uk = w.uk.replace(/\s*\([^)]*\)/g, "").replace(/\?$/, "");
    if (w.gloss) w.gloss.split("|").forEach((g, i) => parts[i] && out.push([parts[i], g]));
    else out.push([parts.at(-1)!, uk]);
  }
  // Після закритої категорії форм переклад уже готовий.
  for (const f of lesson.rule.forms) {
    const parts = tokens(f.es);
    out.push([parts.at(-1)!, f.uk]);
  }
  return out;
}

/** Переклади кожного слова разом із номером уроку, де його вчили. */
const lexicon = new Map<string, { at: number; uk: string }[]>(Object.entries(NAMES).map(([k, uk]) => [k, [{ at: 0, uk }]]));
/** Сталі фрази: пояснюємо їх цілком, бо дослівно вони не складаються. */
const phrases: { at: number; parts: string[]; uk: string; literal: string }[] = [];

LESSONS.forEach(({ lesson }, at) => {
  for (const [token, uk] of taughtBy(lesson)) lexicon.set(token, [...(lexicon.get(token) ?? []), { at, uk }]);
  for (const w of lesson.words) {
    const parts = tokens(w.es);
    if (w.gloss && parts.length > 1) phrases.push({ at, parts, uk: w.uk, literal: w.gloss.replaceAll("|", " + ") });
  }
});
phrases.sort((a, b) => b.parts.length - a.parts.length);

/** Шматок речення: одне слово або стала фраза. */
export interface Piece {
  /** Як написано в реченні, з розділовими знаками. */
  text: string;
  /** Без розділових знаків: для озвучення і вимови. */
  es: string;
  /** Повний переклад або undefined, якщо курс цього слова не вчить. */
  uk?: string;
  /** Короткий підпис для розбору речення. */
  short: string;
  /** Для сталої фрази: дослівно, слово за словом. */
  literal?: string;
}

const GOING = new Set(["voy", "vas", "va", "vamos", "van"]);

/** Слово a має три значення, і підказує їх лише сусіднє слово. */
function meaningOfA(before: string | undefined, after: string | undefined): string {
  if (before && GOING.has(before)) return "зв’язка (між «іду» і дією)";
  return after === "las" ? "о (котрій годині)" : "до; на; кому";
}

const brief = (uk: string) => uk.split(/[;,(]/)[0].trim();

/** Розкладає речення на слова і фрази з перекладом. Значення беремо з останнього уроку, який учениця вже дійшла. */
export function pieces(sentence: string, until = Infinity): Piece[] {
  const raw = sentence.split(/\s+/).filter((w) => tokens(w).length);
  const plain = raw.map((w) => tokens(w)[0]);
  const out: Piece[] = [];
  for (let i = 0; i < raw.length; ) {
    // Фраза не переходить через розділовий знак.
    const fits = (parts: string[]) => parts.every((t, k) => plain[i + k] === t && (k === parts.length - 1 || !/[.,;:!?…]$/.test(raw[i + k])));
    const phrase = phrases.find((p) => p.at <= until && fits(p.parts));
    const n = phrase?.parts.length ?? 1;
    const text = raw.slice(i, i + n).join(" ");
    const token = plain[i];
    const all = lexicon.get(token) ?? [];
    const uk = phrase?.uk ?? (token === "a" ? meaningOfA(plain[i - 1], plain[i + 1]) : undefined) ?? (all.filter((x) => x.at <= until).at(-1) ?? all[0])?.uk;
    const article = !phrase && ARTICLES.has(token);
    out.push({ text, es: text.replace(/[¿?¡!.,;:…]/g, ""), uk, short: article ? (token.startsWith("un") ? "один" : "артикль") : brief(uk ?? ""), literal: phrase?.literal });
    i += n;
  }
  return out;
}

/** Слова, вивчені до кінця модуля. Живий співрозмовник тримається цього словника. */
export function knownWords(id: ModuleId): string[] {
  const until = MODULES.findIndex((m) => m.id === id);
  const known = new Set<string>();
  for (const m of MODULES.slice(0, until + 1)) for (const l of m.lessons) for (const [t] of taughtBy(l)) known.add(t);
  return [...known];
}
