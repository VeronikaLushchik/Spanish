import { useMemo, useState } from "react";
import { Choice } from "../components/Choice.tsx";
import { Flashcard } from "../components/Flashcard.tsx";
import { StepDone } from "../components/StepDone.tsx";
import { Button, Icon, Listen, Progress, VoiceNotice } from "../components/ui.tsx";
import type { Module, Word } from "../data/types.ts";
import { buildQuiz, type Round } from "../lib/quiz.ts";
import { speak } from "../lib/speech.ts";
import { completeStep, getState, useStore } from "../lib/store.ts";
import { shuffle } from "../lib/text.ts";

export function WordsStep({ m }: { m: Module }) {
  const [mode, setMode] = useState<"cards" | "quiz">("cards");
  return (
    <>
      <div className="mb-5 grid grid-cols-2 rounded-2xl bg-cobalt-pale p-1" role="tablist">
        {(["cards", "quiz"] as const).map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={mode === k}
            onClick={() => setMode(k)}
            className={`min-h-13 rounded-xl text-lg font-bold ${mode === k ? "bg-white text-cobalt shadow-sm" : "text-soft"}`}
          >
            {k === "cards" ? "Картки" : "Вправи"}
          </button>
        ))}
      </div>
      {mode === "cards" ? <Cards m={m} onQuiz={() => setMode("quiz")} /> : <Quiz m={m} />}
    </>
  );
}

function Cards({ m, onQuiz }: { m: Module; onQuiz: () => void }) {
  const { marks } = useStore();
  // Повертаємося до першого слова, яке ще не позначене.
  const [i, setI] = useState(() => Math.max(0, m.words.findIndex((w) => !getState().marks[w.id])));
  const word = m.words[i];

  if (!word)
    return (
      <div className="pt-6 text-center">
        <h2 className="text-2xl font-bold">Усі картки переглянуто</h2>
        <p className="mt-2 text-lg leading-snug text-soft">Тепер закріпимо слова короткими вправами.</p>
        <Button className="mt-6 w-full" onClick={onQuiz}>
          До вправ
          <Icon name="next" />
        </Button>
        <Button look="quiet" className="mt-2 w-full" onClick={() => setI(0)}>
          Переглянути картки ще раз
        </Button>
      </div>
    );

  return (
    <>
      <VoiceNotice />
      <div className="-mt-3 mb-1 flex items-center justify-between">
        <button type="button" disabled={i === 0} onClick={() => setI(i - 1)} aria-label="Попередня картка" className="grid size-13 place-items-center rounded-full text-cobalt disabled:text-line">
          <Icon name="back" />
        </button>
        <span className="font-semibold text-soft">
          {i + 1} з {m.words.length}
        </span>
        <button type="button" onClick={() => setI(i + 1)} aria-label="Наступна картка" className="grid size-13 place-items-center rounded-full text-cobalt">
          <Icon name="next" />
        </button>
      </div>
      <Flashcard key={word.id} word={word} mark={marks[word.id]} onMarked={() => setI(i + 1)} />
    </>
  );
}

function Quiz({ m }: { m: Module }) {
  const [attempt, setAttempt] = useState(0);
  // attempt у залежностях: нова спроба означає новий набір завдань.
  const rounds = useMemo(() => buildQuiz(m.words, (w) => getState().marks[w.id] === "learning"), [m, attempt]);
  const [i, setI] = useState(0);
  const next = () => {
    if (i + 1 === rounds.length) completeStep(m.id, "words");
    setI(i + 1);
    window.scrollTo(0, 0);
  };

  if (i >= rounds.length)
    return (
      <StepDone
        id={m.id}
        step="words"
        text="Слова закріплено. Складні завжди можна повторити у вкладці «Тренування»."
        onAgain={() => {
          setAttempt(attempt + 1);
          setI(0);
        }}
      />
    );

  const r = rounds[i];
  return (
    <>
      <Progress value={i} max={rounds.length} label="Вправи" className="mb-6" />
      {r.kind === "pairs" ? <Pairs key={`${attempt}-${i}`} round={r} onNext={next} /> : <WordChoice key={`${attempt}-${i}`} round={r} onNext={next} />}
    </>
  );
}

function WordChoice({ round, onNext }: { round: Extract<Round, { kind: "choice" }>; onNext: () => void }) {
  const { ask, word, options } = round;
  const [reveal, setReveal] = useState(false);
  const toEs = ask === "uk";
  return (
    <>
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
        answer={options.indexOf(word)}
        explain={(p) => `${options[p].es} [${options[p].say}] означає «${options[p].uk}».`}
        onNext={onNext}
      />
    </>
  );
}

function Pairs({ round, onNext }: { round: Extract<Round, { kind: "pairs" }>; onNext: () => void }) {
  const { words, by } = round;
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
        aria-label={side === "uk" && by === "icon" ? w.uk : undefined}
        onClick={() => tap(side, w)}
        className={`min-h-20 w-full rounded-2xl border-2 px-3 py-2 leading-tight font-semibold hyphens-auto ${
          ok ? "border-leaf bg-leaf-pale text-leaf" : on ? "border-cobalt bg-cobalt text-white" : "border-line bg-white"
        } ${side === "uk" && by === "icon" ? "text-4xl" : "text-base"}`}
      >
        {side === "es" ? w.es : by === "icon" ? w.icon : w.uk}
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
