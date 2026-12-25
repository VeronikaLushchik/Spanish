import { useState } from "react";
import { Button, Icon, Page, Progress, TopBar } from "../components/ui.tsx";
import { getModule, MODULES, STEPS } from "../data/index.ts";
import type { ModuleId } from "../data/types.ts";
import { go } from "../lib/router.ts";
import { hideTip, useStore } from "../lib/store.ts";

function useProgress() {
  const { steps } = useStore();
  const done = (id: ModuleId) => STEPS.filter((s) => steps[`${id}:${s.id}`]).length;
  const nextStep = (id: ModuleId) => STEPS.find((s) => !steps[`${id}:${s.id}`]);
  return { steps, done, nextStep };
}

const installed = () =>
  window.matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone === true;

function InstallTip() {
  const { tipHidden } = useStore();
  const [isApp] = useState(installed);
  if (tipHidden || isApp) return null;
  return (
    <div className="mb-4 flex items-start gap-1 rounded-2xl bg-sun-pale py-1 pl-4">
      <p className="flex-1 py-3 text-base leading-snug">Щоб додати на екран iPhone: Поділитися → На початковий екран</p>
      <button type="button" onClick={hideTip} aria-label="Закрити підказку" className="grid size-13 shrink-0 place-items-center text-soft">
        <Icon name="close" />
      </button>
    </div>
  );
}

export function Learn() {
  const { done, nextStep } = useProgress();
  const current = MODULES.find((m) => nextStep(m.id));
  const step = current && nextStep(current.id);
  const started = MODULES.some((m) => done(m.id) > 0);

  return (
    <>
      <header className="tile-pattern pt-[env(safe-area-inset-top)] text-white">
        <div className="mx-auto max-w-xl px-4 pt-8 pb-20">
          <h1 className="text-4xl leading-none font-bold">¡Hola!</h1>
          <p className="mt-3 text-xl leading-snug font-medium">Іспанська для життя і роботи у Ферролі</p>
        </div>
      </header>
      <Page className="-mt-14 !pt-0">
        <section className="mb-5 rounded-3xl border-2 border-line bg-white p-5">
          {current && step ? (
            <>
              <p className="text-base text-soft">{started ? "Продовжуємо" : "Почнімо"}</p>
              <h2 className="mt-1 text-2xl leading-tight font-bold">{step.title}</h2>
              <p className="mt-1 leading-snug text-soft">
                Модуль {current.n}. {current.title}
              </p>
              <Button className="mt-4 w-full text-lg" onClick={() => go(`${current.id}-${step.id}`)}>
                {started ? "Продовжити" : "Почати"}
                <Icon name="next" />
              </Button>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold">Усі модулі пройдено!</h2>
              <p className="mt-1 leading-snug text-soft">Тепер розмовляйте щодня потроху: оберіть будь-який діалог.</p>
              <Button className="mt-4 w-full" onClick={() => go("train")}>
                До розмов
              </Button>
            </>
          )}
        </section>
        <InstallTip />
        <ol className="divide-y divide-line">
          {MODULES.map((m) => {
            const n = done(m.id);
            return (
              <li key={m.id}>
                <button type="button" onClick={() => go(m.id)} className="flex w-full items-center gap-4 py-4 text-left active:bg-cobalt-pale">
                  <span aria-hidden="true" className={`grid size-16 shrink-0 place-items-center rounded-2xl text-3xl ${m === current ? "bg-sun" : "bg-cobalt-pale"}`}>
                    {m.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg leading-tight font-bold">
                      {m.n}. {m.title}
                    </span>
                    <span className="mt-1 block text-base leading-snug text-soft">{m.about}</span>
                    <span className="mt-2 flex items-center gap-3">
                      <Progress value={n} max={5} label={`Модуль ${m.n}`} className="flex-1" />
                      <span className="text-base font-semibold text-soft">{n} з 5</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </Page>
    </>
  );
}

export function ModuleScreen({ id }: { id: ModuleId }) {
  const m = getModule(id);
  const { steps, done, nextStep } = useProgress();
  const next = nextStep(id);
  const following = MODULES[m.n];
  return (
    <>
      <TopBar title={m.title} sub={`Модуль ${m.n} з 6`} onBack={() => go("learn")} />
      <Page>
        <Progress value={done(id)} max={5} label="Прогрес модуля" />
        <ol className="mt-5 grid gap-3">
          {STEPS.map((s, i) => {
            const ok = steps[`${id}:${s.id}`];
            const isNext = next?.id === s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(`${id}-${s.id}`)}
                  className={`flex min-h-20 w-full items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left ${isNext ? "border-cobalt bg-cobalt text-white" : "border-line bg-white active:bg-cobalt-pale"}`}
                >
                  <span className={`grid size-12 shrink-0 place-items-center rounded-full text-xl font-bold ${ok ? "bg-leaf text-white" : isNext ? "bg-white text-cobalt" : "bg-cobalt-pale text-cobalt"}`}>
                    {ok ? <Icon name="check" className="size-7" /> : i + 1}
                  </span>
                  <span className="flex-1">
                    <span className="block text-xl leading-tight font-bold">{s.title}</span>
                    <span className={`block text-base ${isNext ? "text-white" : "text-soft"}`}>{s.about}</span>
                    {ok && <span className="sr-only">Пройдено</span>}
                  </span>
                  <Icon name="next" />
                </button>
              </li>
            );
          })}
        </ol>
        {!next && following && (
          <Button className="mt-5 w-full" onClick={() => go(following.id)}>
            Наступний модуль: {following.title}
          </Button>
        )}
        <aside className="mt-6 rounded-2xl bg-sun-pale p-4">
          <h2 className="font-bold">Корисно знати</h2>
          <p className="mt-1 leading-snug">{m.local}</p>
        </aside>
      </Page>
    </>
  );
}
