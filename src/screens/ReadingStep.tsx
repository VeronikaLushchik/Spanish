import { useState } from "react";
import { Choice } from "../components/Choice.tsx";
import { Done } from "../components/Done.tsx";
import { Es } from "../components/Es.tsx";
import { Button, Listen, Say, VoiceNotice } from "../components/ui.tsx";
import { lessonIndex } from "../data/index.ts";
import type { Module } from "../data/types.ts";
import { completeStep } from "../lib/store.ts";

export function ReadingStep({ m }: { m: Module }) {
  const { title, intro, lines, questions } = m.reading;
  const until = lessonIndex(m.lessons.at(-1)!.id);
  const [text, setText] = useState(true);
  const [translated, setTranslated] = useState(false);
  const [q, setQ] = useState(0);

  if (q >= questions.length)
    return <Done text="Ви зрозуміли цілу історію іспанською." next={{ to: `${m.id}-talk`, label: "Далі: Жива розмова" }} back={m.id} backLabel="До модуля" onAgain={() => setQ(0)} />;

  const next = () => {
    if (q + 1 === questions.length) completeStep(m.id, "reading");
    setQ(q + 1);
  };

  return (
    <>
      <VoiceNotice />
      <h2 className="text-2xl leading-tight font-bold">{title}</h2>
      <p className="mt-1 mb-4 text-lg leading-snug text-soft">{intro}</p>
      <p className="mb-4 rounded-2xl bg-sun-pale p-4 leading-snug">Усі слова тут уже знайомі. Забули якесь? Натисніть на нього.</p>
      <Listen text={lines.map((l) => l.es)} id={`read:${m.id}`} />
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Button look="plain" aria-pressed={!text} onClick={() => setText(!text)}>
          {text ? "Сховати текст" : "Показати текст"}
        </Button>
        <Button look="plain" disabled={!text} aria-pressed={translated} onClick={() => setTranslated(!translated)}>
          {translated ? "Без перекладу" : "Переклад"}
        </Button>
      </div>

      {text ? (
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {lines.map((l, i) => (
            <li key={i} className="flex items-center gap-3 py-3">
              <div className="flex-1 leading-snug">
                {l.who && <p className="text-base font-semibold text-camellia">{l.who}</p>}
                <Es text={l.es} until={until} className="text-xl font-medium" />
                {translated && <p className="mt-1 text-soft">{l.uk}</p>}
              </div>
              <Say text={l.es} id={`line:${m.id}:${i}`} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-2xl bg-cobalt-pale p-5 text-center text-lg leading-snug">Текст сховано. Послухайте кілька разів і дайте відповідь на запитання.</p>
      )}

      <section className="mt-8">
        <p className="text-lg text-soft">
          Запитання {q + 1} з {questions.length}
        </p>
        <h3 className="mt-1 mb-4 text-2xl leading-snug font-bold">{questions[q].prompt}</h3>
        <Choice key={q} options={questions[q].options} explain={(p) => (p === 0 ? questions[q].explain : "Послухайте або перечитайте історію ще раз.")} onNext={next} />
      </section>
    </>
  );
}
