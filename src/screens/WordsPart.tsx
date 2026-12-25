import { useMemo, useState } from "react";
import { Choice } from "../components/Choice.tsx";
import { Flashcard } from "../components/Flashcard.tsx";
import { Button, Icon, Listen, Progress, VoiceNotice } from "../components/ui.tsx";
import type { Lesson, Word } from "../data/types.ts";
import { type Round, wordRounds } from "../lib/quiz.ts";
import { speak, speechSupported } from "../lib/speech.ts";
import { getState, setMark } from "../lib/store.ts";
import { shuffle } from "../lib/text.ts";

/** Нові слова: картки малими порціями, одразу впізнавання, наприкінці пригадування. */
export function WordsPart({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const rounds = useMemo(() => wordRounds(lesson, (w) => getState().marks[w.id] === "learning"), [lesson]);
  const [i, setI] = useState(0);
  const next = () => {
    if (i + 1 === rounds.length) return onDone();
    setI(i + 1);
    window.scrollTo(0, 0);
  };
  const r = rounds[i];
  const fresh = rounds.slice(0, i + 1).filter((x) => x.kind === "card").length;
  return (
    <>
      <Progress value={i} max={rounds.length} label="Слова" className="mb-5" />
      {r.kind === "card" ? (
        <>
          <VoiceNotice />
          <p className="mb-3 text-lg text-soft">
            Нове слово {fresh} з {lesson.words.length}. Послухайте і повторіть вголос.
          </p>
          <Flashcard key={i} word={r.word} onMarked={next} />
        </>
      ) : r.kind === "pairs" ? (
        <Pairs key={i} words={r.words} onNext={next} />
      ) : (
        <WordChoice key={i} round={r} onNext={next} />
      )}
    </>
  );
}

function WordChoice({ round, onNext }: { round: Extract<Round, { kind: "choice" }>; onNext: () => void }) {
  const { word, options, review } = round;
  const ask = round.ask === "audio" && !speechSupported ? "es" : round.ask;
  const [reveal, setReveal] = useState(false);
  const toEs = ask === "uk";
  return (
    <>
      {review && <p className="mb-2 inline-block rounded-full bg-sun px-4 py-1 text-base font-bold">Пригадаємо</p>}
      <h2 className="text-lg text-soft">{toEs ? "Як це буде іспанською?" : ask === "audio" ? "Послухайте. Що це означає?" : "Що це означає?"}</h2>
      <div className="mt-2 mb-5">
        {toEs ? (
          <p className="text-2xl leading-snug font-bold">
            <span aria-hidden="true">{word.icon} </span>
            {word.uk}
          </p>
        ) : (
          <>
            {(ask === "es" || reveal) && (
              <p lang="es" className="mb-3 text-3xl leading-tight font-bold text-cobalt">
                {word.es}
              </p>
            )}
            <Listen text={word.es} id={`quiz:${word.id}`} />
            {ask === "audio" && !reveal && (
              <Button look="quiet" className="w-full" onClick={() => setReveal(true)}>
                Показати слово
              </Button>
            )}
          </>
        )}
      </div>
      <Choice
        lang={toEs ? "es" : "uk"}
        options={options.map((o) => (toEs ? o.es : o.uk))}
        explain={(p) => `${options[p].es} [${options[p].say}] означає «${options[p].uk}».`}
        onWrong={() => setMark(word.id, "learning")}
        onNext={onNext}
      />
    </>
  );
}

function Pairs({ words, onNext }: { words: Word[]; onNext: () => void }) {
  const [right] = useState(() => shuffle(words));
  const [picked, setPicked] = useState<{ side: "es" | "uk"; word: Word } | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [note, setNote] = useState("");

  const tap = (side: "es" | "uk", word: Word) => {
    if (side === "es") speak(word.es, 1, `pair:${word.id}`);
    if (!picked || picked.side === side) {
      setPicked({ side, word });
      setNote("");
      return;
    }
    if (picked.word.id === word.id) {
      setDone([...done, word.id]);
      setNote(`${word.es}: ${word.uk}`);
    } else {
      setNote("Це не пара. Спробуйте іншу, поспішати нікуди.");
    }
    setPicked(null);
  };

  const cell = (side: "es" | "uk", w: Word) => {
    const ok = done.includes(w.id);
    const on = picked?.side === side && picked.word.id === w.id;
    return (
      <button
        key={w.id}
        type="button"
        lang={side}
        disabled={ok}
        aria-pressed={on}
        onClick={() => tap(side, w)}
        className={`min-h-20 w-full rounded-2xl border-2 px-3 py-2 leading-tight font-semibold hyphens-auto ${
          ok ? "border-leaf bg-leaf-pale text-leaf" : on ? "border-cobalt bg-cobalt text-white" : "border-line bg-white"
        } text-base`}
      >
        {side === "es" ? w.es : w.uk}
      </button>
    );
  };

  const all = done.length === words.length;
  return (
    <>
      <h2 className="mb-4 text-lg text-soft">З’єднайте пари: натисніть ліворуч, потім праворуч</h2>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-3">{words.map((w) => cell("es", w))}</div>
        <div className="grid gap-3">{right.map((w) => cell("uk", w))}</div>
      </div>
      <p aria-live="polite" className={`mt-4 min-h-14 rounded-2xl p-4 leading-snug ${note ? "bg-sun-pale" : ""}`}>
        {all ? "Усі пари знайдено!" : note}
      </p>
      {all && (
        <Button className="mt-2 w-full" onClick={onNext}>
          Далі
          <Icon name="next" />
        </Button>
      )}
    </>
  );
}
