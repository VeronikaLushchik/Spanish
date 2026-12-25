/** Перевіряє навчальні дані: npm run check:content */
import { MODULES } from "../src/data/index.ts";
import { tiles } from "../src/lib/text.ts";

const problems: string[] = [];
const bad = (where: string, what: string) => problems.push(`${where}: ${what}`);
const repeated = (xs: string[]) => xs.filter((x, i) => xs.indexOf(x) !== i);

for (const m of MODULES) {
  if (m.words.length < 16) bad(m.id, "для вправ потрібно щонайменше 16 слів");
  for (const f of ["es", "uk", "icon"] as const) for (const x of repeated(m.words.map((w) => w[f]))) bad(m.id, `повтор ${f}: ${x}`);
  for (const w of m.words) if (/[a-z]/i.test(w.say)) bad(m.id, `латинська літера у вимові: ${w.say}`);
  for (const w of m.words) if (/[а-яіїєґ]/i.test(w.es)) bad(m.id, `кирилиця в іспанській: ${w.es}`);

  for (const q of [...m.ruleQuestions, ...m.reading.questions]) {
    if (!q.options[q.answer]) bad(m.id, `немає правильної відповіді: ${q.prompt}`);
    if (repeated(q.options).length) bad(m.id, `однакові варіанти: ${q.prompt}`);
  }
  for (const s of m.sentences) {
    const main = tiles(s.es);
    for (const a of s.alt ?? []) for (const t of tiles(a)) if (![...main, ...(s.extra ?? [])].includes(t)) bad(m.id, `немає плитки «${t}» для: ${a}`);
    for (const x of s.extra ?? []) if (main.includes(x)) bad(m.id, `зайве слово є в реченні: ${x} / ${s.es}`);
  }
  if (m.reading.lines.length < 4) bad(m.id, "закороткий текст");
  const { script } = m.scenario;
  if (script.length < 5) bad(m.id, "закоротка розмова");
  for (const l of script) if (!l.suggest.length) bad(m.id, `немає підказки: ${l.es}`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Усе гаразд: ${MODULES.length} модулів, ${MODULES.reduce((n, m) => n + m.words.length, 0)} слів і фраз.`);
