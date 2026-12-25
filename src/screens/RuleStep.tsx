import { useState } from "react";
import { Choice } from "../components/Choice.tsx";
import { StepDone } from "../components/StepDone.tsx";
import { Button, Icon, Progress, Say } from "../components/ui.tsx";
import type { Module } from "../data/types.ts";
import { completeStep } from "../lib/store.ts";

export function RuleStep({ m }: { m: Module }) {
  // Спершу картки правила, потім одразу вправи.
  const [i, setI] = useState(0);
  const total = m.rule.length + m.ruleQuestions.length;
  const next = () => {
    if (i + 1 === total) completeStep(m.id, "rule");
    setI(i + 1);
    window.scrollTo(0, 0);
  };

  if (i >= total) return <StepDone id={m.id} step="rule" text="Правило засвоєно. Тепер складемо з ним речення." onAgain={() => setI(0)} />;

  const block = m.rule[i];
  const q = m.ruleQuestions[i - m.rule.length];
  return (
    <>
      <Progress value={i} max={total} label="Правило" className="mb-5" />
      {block ? (
        <>
          {i === 0 && <p className="mb-2 text-lg text-soft">{m.ruleTitle}</p>}
          <h2 className="text-2xl leading-tight font-bold">{block.title}</h2>
          <p className="mt-3 text-lg leading-relaxed">{block.text}</p>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {block.examples.map((e) => (
              <li key={e.es} className="flex items-center gap-4 py-3">
                <div className="flex-1 leading-snug">
                  <p lang="es" className="text-xl font-bold text-cobalt">
                    {e.es}
                  </p>
                  <p className="text-soft">{e.uk}</p>
                </div>
                <Say text={e.es} id={`rule:${e.es}`} />
              </li>
            ))}
          </ul>
          {block.tip && <p className="mt-5 rounded-2xl bg-sun-pale p-4 leading-snug">{block.tip}</p>}
          <div className="mt-6 flex gap-3">
            {i > 0 && (
              <Button look="plain" aria-label="Попередня картка" onClick={() => setI(i - 1)}>
                <Icon name="back" />
              </Button>
            )}
            <Button className="flex-1" onClick={next}>
              {i + 1 === m.rule.length ? "Спробувати" : "Зрозуміло"}
              <Icon name="next" />
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="text-lg text-soft">Оберіть правильне</p>
          <h2 className="mt-1 text-2xl leading-snug font-bold">{q.prompt}</h2>
          {q.sub && <p className="mt-1 text-lg text-soft">{q.sub}</p>}
          <div className="mt-5">
            <Choice key={i} lang="es" options={q.options} answer={q.answer} explain={() => q.explain} onNext={next} />
          </div>
          <Button look="quiet" className="mt-3 w-full" onClick={() => setI(0)}>
            Повернутися до правила
          </Button>
        </>
      )}
    </>
  );
}
