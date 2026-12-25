import { useState } from "react";
import { Done } from "../components/Done.tsx";
import { Button, Icon, Page, TopBar } from "../components/ui.tsx";
import { LESSONS, lessonIndex, PARTS } from "../data/index.ts";
import type { PartId } from "../data/types.ts";
import { afterLesson, useCourse } from "../lib/progress.ts";
import { go } from "../lib/router.ts";
import { completeStep } from "../lib/store.ts";
import { plural } from "../lib/text.ts";
import { BuilderPart } from "./BuilderPart.tsx";
import { RulePart } from "./RulePart.tsx";
import { WordsPart } from "./WordsPart.tsx";

const VIEW = { words: WordsPart, rule: RulePart, builder: BuilderPart };

/** Урок: слова, правило, речення. Без частини в адресі показуємо вступ: чого навчимося. */
export function LessonScreen({ id, part }: { id: string; part?: PartId }) {
  const { m, lesson } = LESSONS[lessonIndex(id)];
  const { partDone, nextPart } = useCourse();
  const [finished, setFinished] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const n = PARTS.findIndex((p) => p.id === part);
  const View = part && VIEW[part];

  return (
    <>
      <TopBar title={lesson.title} sub={`Модуль ${m.n} · урок ${lesson.n} з ${m.lessons.length}`} onBack={() => go(m.id)} />
      <Page>
        {View ? (
          <>
            <nav aria-label="Частини уроку" className="mb-5 grid grid-cols-3 gap-1 rounded-2xl bg-cobalt-pale p-1">
              {PARTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-current={p.id === part ? "step" : undefined}
                  onClick={() => go(`${id}-${p.id}`)}
                  className={`flex min-h-13 items-center justify-center gap-1 rounded-xl text-base font-bold ${p.id === part ? "bg-white text-cobalt shadow-sm" : "text-soft"}`}
                >
                  {partDone(lesson, p.id) && <Icon name="check" className="size-5 text-leaf" />}
                  {p.title}
                </button>
              ))}
            </nav>
            {finished ? (
              <Finished id={id} n={n} onAgain={() => (setAttempt(attempt + 1), setFinished(false))} />
            ) : (
              <View
                key={attempt}
                lesson={lesson}
                onDone={() => {
                  completeStep(id, part);
                  setFinished(true);
                  window.scrollTo(0, 0);
                }}
              />
            )}
          </>
        ) : (
          <>
            <p className="text-lg text-soft">Після цього уроку ви</p>
            <h2 className="mt-1 text-2xl leading-snug font-bold">{lesson.goal[0].toLowerCase() + lesson.goal.slice(1)}</h2>
            <ol className="mt-6 grid gap-4 text-lg leading-snug">
              {[
                `Вивчите ${plural(lesson.words.length, "нове слово", "нові слова", "нових слів")}`,
                `Дізнаєтеся правило: ${lesson.rule.title}`,
                `Складете ${plural(lesson.sentences.length, "речення", "речення", "речень")} лише з вивчених слів`,
              ].map((t, i) => (
                <li key={t} className="flex items-center gap-4">
                  <span className={`grid size-12 shrink-0 place-items-center rounded-full text-xl font-bold ${partDone(lesson, PARTS[i].id) ? "bg-leaf text-white" : "bg-cobalt-pale text-cobalt"}`}>
                    {partDone(lesson, PARTS[i].id) ? <Icon name="check" className="size-7" /> : i + 1}
                  </span>
                  {t}
                </li>
              ))}
            </ol>
            <Button className="mt-8 w-full text-lg" onClick={() => go(`${id}-${nextPart(lesson)}`)}>
              {partDone(lesson, "words") ? "Продовжити" : "Почати урок"}
              <Icon name="next" />
            </Button>
          </>
        )}
      </Page>
    </>
  );
}

function Finished({ id, n, onAgain }: { id: string; n: number; onAgain: () => void }) {
  const { m, lesson } = LESSONS[lessonIndex(id)];
  const next = PARTS[n + 1];
  const after = afterLesson(id);
  if (next)
    return (
      <Done
        text={n === 0 ? "Слова вже знайомі. Подивімося, як із них будувати речення." : "Правило зрозуміле. Тепер складемо з ним речення."}
        next={{ to: `${id}-${next.id}`, label: `Далі: ${next.title}` }}
        back={m.id}
        backLabel="До модуля"
        onAgain={onAgain}
      />
    );
  return (
    <Done
      title="Урок пройдено!"
      text={`Тепер ви вмієте сказати: ${lesson.sentences.slice(0, 2).map((s) => s.es).join(" ")}`}
      next={{ to: after.to, label: `Далі: ${after.title}` }}
      back={m.id}
      backLabel="До модуля"
      onAgain={onAgain}
    />
  );
}
