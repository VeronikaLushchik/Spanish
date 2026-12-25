import { useState } from "react";
import { Choice } from "../components/Choice.tsx";
import { Es } from "../components/Es.tsx";
import { Button, Icon, Progress, Say } from "../components/ui.tsx";
import { lessonIndex } from "../data/index.ts";
import type { Block, Form, Lesson } from "../data/types.ts";

/** Закінчення на зразок «-ar» не розриваємо між рядками. */
const keep = (t: string) => t.replace(/(^|[\s«])-(?=\p{L})/gu, "$1-\u2060");

/** Одне правило за урок: пояснення, схема речення, приклади, потім запитання. */
export function RulePart({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const { rule, checks } = lesson;
  const until = lessonIndex(lesson.id);
  const [i, setI] = useState(0);
  const go = (n: number) => {
    if (n > checks.length) return onDone();
    setI(n);
    window.scrollTo(0, 0);
  };
  const q = checks[i - 1];

  return (
    <>
      <Progress value={i} max={checks.length + 1} label="Правило" className="mb-5" />
      {!q ? (
        <>
          <h2 className="text-2xl leading-tight font-bold">{rule.title}</h2>
          {rule.text.map((t) => (
            <p key={t} className="mt-3 text-lg leading-relaxed">
              {keep(t)}
            </p>
          ))}
          {rule.pattern && <Pattern blocks={rule.pattern} />}
          {rule.forms.length > 0 && <Forms forms={rule.forms} />}
          <h3 className="mt-6 text-lg font-bold">Приклади</h3>
          <p className="text-base text-soft">Натисніть на будь-яке слово, щоб побачити переклад.</p>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {rule.examples.map((e) => (
              <li key={e.es} className="flex items-center gap-4 py-3">
                <div className="flex-1 leading-snug">
                  <Es text={e.es} until={until} className="text-xl font-bold text-cobalt" />
                  <p className="text-soft">{e.uk}</p>
                </div>
                <Say text={e.es} id={`rule:${e.es}`} />
              </li>
            ))}
          </ul>
          {rule.tip && <p className="mt-5 rounded-2xl bg-sun-pale p-4 leading-snug">{keep(rule.tip)}</p>}
          <Button className="mt-6 w-full" onClick={() => go(1)}>
            Зрозуміло, спробую
            <Icon name="next" />
          </Button>
        </>
      ) : (
        <>
          <p className="text-lg text-soft">Оберіть правильне</p>
          <h2 className="mt-1 text-2xl leading-snug font-bold">{q.prompt}</h2>
          {q.sub && <p className="mt-1 text-lg text-soft">{q.sub}</p>}
          <div className="mt-5">
            <Choice key={i} options={q.options} explain={() => keep(q.explain)} onNext={() => go(i + 1)} />
          </div>
          <Button look="quiet" className="mt-3 w-full" onClick={() => go(0)}>
            Повернутися до правила
          </Button>
        </>
      )}
    </>
  );
}

/** Схема речення: над кожною частиною її роль. */
function Pattern({ blocks }: { blocks: Block[] }) {
  return (
    <figure className="mt-5 rounded-2xl bg-cobalt-pale p-4">
      <figcaption className="mb-3 text-base font-bold">Як складаємо</figcaption>
      <div className="flex flex-wrap gap-2">
        {blocks.map((b, i) => (
          <span key={i} className="flex flex-col justify-end text-center">
            <span className="mb-1 text-base leading-tight text-soft">{b.role}</span>
            <span lang="es" className="rounded-xl border-2 border-cobalt/30 bg-white px-3 py-2 text-xl leading-tight font-bold text-cobalt">
              {b.es}
            </span>
          </span>
        ))}
      </div>
    </figure>
  );
}

function Forms({ forms }: { forms: Form[] }) {
  return (
    <>
      <h3 className="mt-6 text-lg font-bold">Форми</h3>
      <ul className="mt-1 divide-y divide-line border-y border-line">
        {forms.map((f) => (
          <li key={f.es} className="flex items-center gap-3 py-2">
            <span className="flex-1 leading-snug">
              {!f.uk.startsWith(f.who) && <span className="block text-base text-soft">{f.who}</span>}
              <span lang="es" className="text-xl font-bold text-cobalt">
                {f.es}
              </span>{" "}
              <span className="text-base">{f.uk}</span>
            </span>
            <Say text={f.es} id={`form:${f.es}`} />
          </li>
        ))}
      </ul>
    </>
  );
}
