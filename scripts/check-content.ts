/**
 * Перевіряє навчальні дані: npm run check:content
 *
 * Головне правило курсу: жодна вправа не використовує слова, якого ще не вчили.
 * Йдемо курсом по порядку і для кожного іспанського речення перевіряємо кожне слово.
 */
import { MODULES } from "../src/data/index.ts";
import { NAMES, taughtBy } from "../src/data/lexicon.ts";
import type { Question } from "../src/data/types.ts";
import { say } from "../src/lib/say.ts";
import { tiles, tokens } from "../src/lib/text.ts";

const problems: string[] = [];
const bad = (where: string, what: string) => problems.push(`${where}: ${what}`);
const repeated = (xs: string[]) => xs.filter((x, i) => xs.indexOf(x) !== i);
const cyrillic = /[а-яіїєґ]/i;

const known = new Set(Object.keys(NAMES));
const unused: string[] = [];

/** Кожне слово речення вже має бути вивчене. */
const taught = (where: string, es: string) => {
  if (cyrillic.test(es)) return bad(where, `кирилиця в іспанській: ${es}`);
  for (const t of tokens(es.replaceAll("___", " "))) {
    if (!known.has(t)) bad(where, `слово «${t}» ще не вчили: ${es}`);
  }
};

const question = (where: string, q: Question, spanish: boolean) => {
  if (q.options.length < 2) bad(where, `замало варіантів: ${q.prompt}`);
  if (repeated(q.options).length) bad(where, `однакові варіанти: ${q.prompt}`);
  if (!spanish) return;
  if (!cyrillic.test(q.prompt)) taught(where, q.prompt);
  for (const o of q.options) if (!cyrillic.test(o) && !/\d/.test(o)) taught(where, o);
};

let sentences = 0;
for (const m of MODULES) {
  for (const l of m.lessons) {
    const at = `${l.id} «${l.title}»`;
    if (l.words.length < 6 || l.words.length > 12) bad(at, `нових слів має бути від 6 до 12, а тут ${l.words.length}`);
    for (const f of ["es", "uk", "icon"] as const) for (const x of repeated(l.words.map((w) => w[f]))) bad(at, `повтор ${f}: ${x}`);
    for (const w of l.words) {
      if (/[a-z]/i.test(w.say)) bad(at, `латинська літера у вимові: ${w.say}`);
      const n = tokens(w.es).length;
      if (w.gloss && n > 1 && w.gloss.split("|").length !== n) bad(at, `дослівний переклад не збігається зі словами: ${w.es}`);
      // Артикль перед предметом вивчається окремо, решту фраз треба розкласти дослівно.
      if (!w.gloss && n > 1 && !(n === 2 && /^(el|la|los|las) /.test(w.es))) bad(at, `потрібен дослівний переклад: ${w.es}`);
    }
    for (const [t] of taughtBy(l)) known.add(t);
    for (const w of l.words) taught(at, w.es);
    for (const e of l.rule.examples) taught(at, e.es);
    for (const b of l.rule.pattern ?? []) taught(at, b.es);
    for (const f of l.rule.forms) taught(at, f.es);
    if (l.checks.length < 2) bad(at, "замало запитань до правила");
    for (const q of l.checks) question(at, q, true);

    if (l.sentences.length < 4) bad(at, "замало речень");
    for (const s of l.sentences) {
      sentences++;
      taught(at, s.es);
      const main = tiles(s.es);
      for (const a of s.alt) if ([...tiles(a)].sort().join() !== [...main].sort().join() && !tiles(a).every((t) => [...main, ...s.extra].includes(t))) bad(at, `варіант не складається з плиток: ${a}`);
      for (const x of s.extra) {
        taught(at, x);
        if (main.includes(x)) bad(at, `зайве слово є в реченні: ${x} / ${s.es}`);
      }
    }
    // Нове слово має одразу прозвучати в реченні чи правилі цього уроку, а не лише на картці.
    const seen = new Set([...l.sentences.map((s) => s.es), ...l.rule.examples.map((e) => e.es), ...l.checks.flatMap((q) => [q.prompt, ...q.options])].flatMap(tokens));
    for (const w of l.words) if (!tokens(w.es).some((t) => !["el", "la", "los", "las"].includes(t) && seen.has(t))) unused.push(`${l.id}: ${w.es}`);
  }
  for (const l of m.reading.lines) taught(`${m.id} читання`, l.es);
  for (const q of m.reading.questions) question(`${m.id} читання`, q, false);
  if (m.reading.lines.length < 4) bad(m.id, "закороткий текст");
  const { script } = m.scenario;
  if (script.length < 5) bad(m.id, "закоротка розмова");
  for (const l of script) {
    taught(`${m.id} розмова`, l.es);
    if (!l.suggest.length) bad(m.id, `немає підказки: ${l.es}`);
    for (const s of l.suggest) {
      taught(`${m.id} розмова`, s.es);
      if (!s.uk) bad(m.id, `немає перекладу: ${s.es}`);
    }
  }
}

if (/[a-z]/i.test(say([...known].filter((t) => t !== "b").join(" ")))) bad("вимова", "є латинські літери");

if (unused.length) bad("слова без ужитку в уроці", unused.join(", "));

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\nПомилок: ${problems.length}`);
  process.exit(1);
}
const all = MODULES.flatMap((m) => m.lessons);
console.log(`Усе гаразд: ${MODULES.length} модулів, ${all.length} уроків, ${all.reduce((n, l) => n + l.words.length, 0)} карток, ${sentences} речень. Невивчених слів у вправах немає.`);
