import { useState } from "react";
import { Flashcard } from "../components/Flashcard.tsx";
import { Button, Icon, Page, Progress, TopBar } from "../components/ui.tsx";
import { ALL_WORDS, MODULES } from "../data/index.ts";
import { useCourse } from "../lib/progress.ts";
import { go } from "../lib/router.ts";
import { getState, useStore } from "../lib/store.ts";
import { plural, shuffle } from "../lib/text.ts";

export function Train() {
  const { marks, steps } = useStore();
  const { lessonsDone } = useCourse();
  const hard = ALL_WORDS.filter((w) => marks[w.id] === "learning").length;
  return (
    <Page className="!pt-[calc(env(safe-area-inset-top)+1.5rem)]">
      <h1 className="text-3xl font-bold">Тренування</h1>

      <section className="mt-5 rounded-3xl bg-camellia-pale p-5">
        <h2 className="text-xl font-bold">Повторити складні слова</h2>
        <p className="mt-1 leading-snug">
          {hard ? `Чекають на повторення: ${plural(hard, "слово", "слова", "слів")}.` : "Поки порожньо. Тут з’являться слова, які ви позначите «Ще вчу» або в яких помилитеся."}
        </p>
        {hard > 0 && (
          <Button className="mt-4 w-full !bg-camellia" onClick={() => go("review")}>
            Повторити
            <Icon name="next" />
          </Button>
        )}
      </section>

      <h2 className="mt-8 text-xl font-bold">Живі розмови</h2>
      <ul className="mt-2 divide-y divide-line">
        {MODULES.map((m) => (
          <li key={m.id}>
            <button type="button" onClick={() => go(`train-${m.id}`)} className="flex min-h-20 w-full items-center gap-4 py-3 text-left active:bg-cobalt-pale">
              <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-cobalt-pale text-3xl">
                {m.scenario.icon}
              </span>
              <span className="flex-1 leading-snug">
                <span className="block text-lg font-bold">{m.scenario.title}</span>
                <span className="block text-base text-soft">{lessonsDone(m) ? m.scenario.partner : `Найкраще після уроків модуля ${m.n}`}</span>
              </span>
              {steps[`${m.id}:talk`] ? (
                <span className="text-leaf">
                  <Icon name="check" className="size-7" />
                  <span className="sr-only">Пройдено</span>
                </span>
              ) : (
                <Icon name="next" className="size-6 text-cobalt" />
              )}
            </button>
          </li>
        ))}
      </ul>
    </Page>
  );
}

export function Review() {
  // Набір фіксуємо на початку, щоб картки не зникали під час повторення.
  const [deck, setDeck] = useState(() => shuffle(ALL_WORDS.filter((w) => getState().marks[w.id] === "learning")));
  const [i, setI] = useState(0);
  const [known, setKnown] = useState(0);
  const word = deck[i];
  const left = deck.filter((w) => getState().marks[w.id] === "learning");

  return (
    <>
      <TopBar title="Складні слова" sub={word ? `${i + 1} з ${deck.length}` : undefined} onBack={() => go("train")} />
      <Page>
        {word ? (
          <>
            <Progress value={i} max={deck.length} label="Повторення" className="mb-5" />
            <Flashcard
              key={word.id}
              word={word}
              hidden
              onMarked={(m) => {
                if (m === "know") setKnown(known + 1);
                setI(i + 1);
              }}
            />
          </>
        ) : (
          <div className="pt-8 text-center">
            <h2 className="text-3xl font-bold">{deck.length ? "Готово!" : "Складних слів немає"}</h2>
            {deck.length > 0 && (
              <p className="mt-2 text-lg leading-snug text-soft">
                Уже знаєте: {known}. Ще вчимо: {left.length}.
              </p>
            )}
            <div className="mt-8 grid gap-3">
              {left.length > 0 && (
                <Button
                  onClick={() => {
                    setDeck(shuffle(left));
                    setI(0);
                    setKnown(0);
                  }}
                >
                  Повторити ще раз
                </Button>
              )}
              <Button look="plain" onClick={() => go("train")}>
                До тренувань
              </Button>
            </div>
          </div>
        )}
      </Page>
    </>
  );
}
