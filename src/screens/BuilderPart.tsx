import { useMemo, useState } from "react";
import { Choice } from "../components/Choice.tsx";
import { Breakdown, Es } from "../components/Es.tsx";
import { Button, Icon, Listen, Progress } from "../components/ui.tsx";
import { LESSONS, lessonIndex } from "../data/index.ts";
import type { Lesson, Sentence } from "../data/types.ts";
import { speak, speechSupported } from "../lib/speech.ts";
import { shuffle, tiles } from "../lib/text.ts";

type Task = { kind: "read"; s: Sentence; options: string[] } | { kind: "build"; s: Sentence; mode: "review" | "new" | "listen" };

/** Від легкого до складного: зрозуміти, скласти самій, скласти на слух. */
function plan(lesson: Lesson): Task[] {
  const at = lessonIndex(lesson.id);
  const old = shuffle(LESSONS.slice(Math.max(0, at - 4), at).flatMap((x) => x.lesson.sentences)).slice(0, 1);
  const read = lesson.sentences.slice(0, 2).map((s): Task => {
    const others = shuffle(lesson.sentences.filter((x) => x !== s)).slice(0, 2);
    return { kind: "read", s, options: [s, ...others].map((x) => x.uk) };
  });
  const listen = speechSupported ? shuffle(lesson.sentences).slice(0, 1) : [];
  return [
    ...old.map((s): Task => ({ kind: "build", s, mode: "review" })),
    ...read,
    ...lesson.sentences.map((s): Task => ({ kind: "build", s, mode: "new" })),
    ...listen.map((s): Task => ({ kind: "build", s, mode: "listen" })),
  ];
}

export function BuilderPart({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const tasks = useMemo(() => plan(lesson), [lesson]);
  const until = lessonIndex(lesson.id);
  const [i, setI] = useState(0);
  const next = () => {
    if (i + 1 === tasks.length) return onDone();
    setI(i + 1);
    window.scrollTo(0, 0);
  };
  const t = tasks[i];
  return (
    <>
      <Progress value={i} max={tasks.length} label="Речення" className="mb-5" />
      {t.kind === "read" ? (
        <>
          <p className="text-lg text-soft">Що означає це речення? Натисніть на слово, щоб побачити переклад.</p>
          <div className="mt-2 mb-5 grid gap-4">
            <Es text={t.s.es} until={until} className="text-2xl leading-snug font-bold text-cobalt" />
            <Listen text={t.s.es} id={`read:${i}`} />
          </div>
          <Choice key={i} options={t.options} explain={(p) => (p === 0 ? t.s.hint : "Натисніть на слова в реченні: переклад підкаже.")} onNext={next} />
        </>
      ) : (
        <Puzzle key={i} s={t.s} mode={t.mode} until={until} onNext={next} />
      )}
    </>
  );
}

interface Tile {
  key: number;
  word: string;
}

function Puzzle({ s, mode, until, onNext }: { s: Sentence; mode: "review" | "new" | "listen"; until: number; onNext: () => void }) {
  const variants = useMemo(() => (mode === "listen" ? [s.es] : [s.es, ...s.alt]).map(tiles), [s]);
  const [bank] = useState<Tile[]>(() => shuffle([...variants[0], ...s.extra].map((word, key) => ({ key, word }))));
  const [line, setLine] = useState<Tile[]>([]);
  const [result, setResult] = useState<"right" | "retry" | null>(null);
  const [hint, setHint] = useState(false);
  const right = result === "right";
  const built = [s.es, ...s.alt].find((v) => tiles(v).join(" ") === line.map((t) => t.word).join(" ")) ?? s.es;

  const matchLength = (v: string[]) => {
    let n = 0;
    while (n < line.length && line[n].word === v[n]) n++;
    return n;
  };

  const say = (t: Tile) => speak(t.word, 1, `tile:${t.key}:${Date.now()}`);
  const add = (t: Tile) => {
    say(t);
    setLine([...line, t]);
    setResult(null);
  };
  const remove = (t: Tile) => {
    say(t);
    setLine(line.filter((x) => x.key !== t.key));
    setResult(null);
  };

  const check = () => setResult(variants.some((v) => v.length === line.length && matchLength(v) === v.length) ? "right" : "retry");

  // Перше натискання показує пораду, наступні ставлять по одному правильному слову.
  const help = () => {
    if (!hint) return setHint(true);
    const best = variants.reduce((a, b) => (matchLength(b) > matchLength(a) ? b : a));
    const kept = line.slice(0, matchLength(best));
    const tile = bank.find((t) => t.word === best[kept.length] && !kept.includes(t));
    setLine(tile ? [...kept, tile] : kept);
    setResult(null);
  };

  return (
    <>
      {mode === "review" && <p className="mb-2 inline-block rounded-full bg-sun px-4 py-1 text-base font-bold">Пригадаємо</p>}
      <h2 className="text-lg text-soft">{mode === "listen" ? "Складіть те, що почуєте" : "Складіть іспанською"}</h2>
      {mode === "listen" ? (
        <div className="mt-3">
          <Listen text={s.es} id={`dictation:${s.es}`} />
        </div>
      ) : (
        <p className="mt-1 text-2xl leading-snug font-bold">{s.uk}</p>
      )}

      <div aria-label="Ваше речення" className={`mt-5 flex min-h-36 flex-wrap content-start gap-2 rounded-2xl border-2 border-dashed p-3 ${right ? "border-leaf bg-leaf-pale" : "border-cobalt/40 bg-cobalt-pale/50"}`}>
        {line.length === 0 && <span className="m-auto text-soft">Натискайте на слова нижче</span>}
        {line.map((t) => (
          <WordTile key={t.key} word={t.word} disabled={right} onClick={() => remove(t)} />
        ))}
      </div>

      {!right && (
        <div className="mt-5 flex min-h-32 flex-wrap content-start justify-center gap-2">
          {bank.map((t) => (
            <WordTile key={t.key} word={t.word} used={line.includes(t)} onClick={() => add(t)} />
          ))}
        </div>
      )}

      <div aria-live="polite">
        {right && (
          <div className="mt-4 rounded-2xl bg-leaf-pale p-4">
            <p className="font-bold">Правильно!</p>
            <p lang="es" className="mt-1 text-xl font-bold text-cobalt">
              {built}
            </p>
            {mode === "listen" && <p className="text-soft">{s.uk}</p>}
            <p className="mt-3 mb-2 text-base text-soft">З чого складено речення:</p>
            <div className="mb-4">
              <Breakdown text={built} until={until} />
            </div>
            <Listen text={built} id={`built:${built}`} />
          </div>
        )}
        {result === "retry" && (
          <p className="mt-3 rounded-2xl bg-sun-pale p-4 leading-snug">
            <b>Ще трішки.</b> Натисніть на слово, щоб прибрати його, або візьміть підказку.
          </p>
        )}
        {hint && !right && <p className="mt-3 rounded-2xl bg-cobalt-pale p-4 leading-snug">{mode === "listen" ? `Це означає: «${s.uk}»` : s.hint}</p>}
      </div>

      {right ? (
        <Button className="mt-4 w-full" onClick={onNext}>
          Далі
          <Icon name="next" />
        </Button>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Button look="plain" onClick={help}>
            <Icon name="bulb" />
            {hint ? "Ще слово" : "Підказка"}
          </Button>
          <Button disabled={line.length === 0} onClick={check}>
            Перевірити
          </Button>
        </div>
      )}
    </>
  );
}

function WordTile({ word, used, disabled, onClick }: { word: string; used?: boolean; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      lang="es"
      disabled={used || disabled}
      onClick={onClick}
      className={`min-h-13 rounded-xl border-2 px-4 text-xl font-semibold ${used ? "border-line bg-line text-transparent" : "border-cobalt/30 bg-white text-ink active:bg-cobalt-pale"}`}
    >
      {word}
    </button>
  );
}
