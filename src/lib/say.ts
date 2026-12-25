/**
 * Проста вимова українськими літерами з наголосом. Іспанська читається за сталими правилами,
 * тому підказку рахуємо, а не пишемо вручну: так вона однакова в усіх уроках.
 */
const ACCENT: Record<string, string> = { á: "a", é: "e", í: "i", ó: "o", ú: "u" };
const VOWEL: Record<string, string> = { a: "а", e: "е", i: "і", o: "о", u: "у", ü: "у" };
const SOFT: Record<string, string> = { a: "я", e: "є", i: "ї", o: "йо", u: "ю" };
const PLAIN: Record<string, string> = { b: "б", v: "б", d: "д", f: "ф", k: "к", m: "м", n: "н", p: "п", r: "р", s: "с", t: "т", w: "в", x: "кс", z: "с", j: "х" };
const STRESS = "\u0301";

const isVowel = (c: string | undefined) => !!c && c in VOWEL;

/** Номер наголошеної голосної серед літер слова або -1, якщо склад один. */
function stressed(word: string, bare: string): number {
  // Голосні ядра складів: i та u поруч з іншою голосною окремого складу не дають.
  const cores: number[] = [];
  for (let i = 0; i < bare.length; i++) {
    if (!isVowel(bare[i])) continue;
    if (bare[i] === "u" && (bare[i - 1] === "q" || (bare[i - 1] === "g" && (bare[i + 1] === "e" || bare[i + 1] === "i") && word[i] !== "ü"))) continue;
    const weak = (k: number) => (bare[k] === "i" || bare[k] === "u" || word[k] === "ü") && !(word[k] in ACCENT);
    const prev = cores.at(-1);
    if (prev !== undefined && prev === i - 1 && (weak(i) || weak(prev))) {
      if (weak(prev)) cores[cores.length - 1] = i;
      continue;
    }
    cores.push(i);
  }
  const marked = [...word].findIndex((c) => c in ACCENT);
  if (cores.length < 2) return -1;
  if (marked >= 0) return marked;
  return /[aeiouns]$/.test(bare) ? cores[cores.length - 2] : cores[cores.length - 1];
}

function sayWord(raw: string): string {
  const word = raw.toLowerCase();
  if (word === "y") return "і";
  const bare = [...word].map((c) => ACCENT[c] ?? c).join("");
  const stress = stressed(word, bare);
  let out = "";
  for (let i = 0; i < bare.length; i++) {
    const c = bare[i];
    const next = bare[i + 1];
    const mark = (k: number) => (k === stress ? STRESS : "");
    if (c === "h") continue;
    if (c === "c" && next === "h") (out += "ч"), i++;
    else if (c === "c") out += next === "e" || next === "i" ? "с" : "к";
    else if (c === "q") (out += "к"), i++;
    else if (c === "g") {
      if (next === "e" || next === "i") out += "х";
      else {
        out += "ґ";
        if (next === "u" && word[i + 1] !== "ü" && (bare[i + 2] === "e" || bare[i + 2] === "i")) i++;
      }
    } else if (c === "ñ") {
      out += "нь";
      if (isVowel(next) && next !== "o") (out += SOFT[next] + mark(i + 1)), i++;
    } else if ((c === "l" && next === "l") || (c === "y" && isVowel(next))) {
      const v = c === "l" ? i + 2 : i + 1;
      if (isVowel(bare[v])) (out += SOFT[bare[v]] + mark(v)), (i = v);
      else out += "й";
    } else if (c === "y") out += "й";
    else if (c === "l") out += isVowel(next) ? "л" : "ль";
    else if (c === "a" && word[i - 1] === "í") out += "я";
    else if (isVowel(c)) out += (word[i] === "ü" ? "у" : VOWEL[c]) + mark(i);
    else out += PLAIN[c] ?? c;
  }
  return out;
}

export const say = (text: string): string =>
  text
    .replace(/[¿?¡!.…:;]/g, "")
    .replace(/[\p{L}]+/gu, sayWord)
    .trim();
