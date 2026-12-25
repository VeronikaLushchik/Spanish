import { useState } from "react";
import { Button, Icon, Page, Progress, TopBar } from "../components/ui.tsx";
import { getModule, MODULES } from "../data/index.ts";
import type { ModuleId } from "../data/types.ts";
import { useCourse } from "../lib/progress.ts";
import { go } from "../lib/router.ts";
import { hideTip, useStore } from "../lib/store.ts";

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
  const { next, started, stops } = useCourse();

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
          {next ? (
            <>
              <p className="text-base text-soft">{started ? "Продовжуємо" : "Почнімо"}</p>
              <h2 className="mt-1 text-2xl leading-tight font-bold">{next.title}</h2>
              <p className="mt-1 leading-snug text-soft">
                Модуль {next.m.n}. {next.m.title}
              </p>
              <Button className="mt-4 w-full text-lg" onClick={() => go(next.to)}>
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
            const all = stops(m);
            const n = all.filter((x) => x.done).length;
            return (
              <li key={m.id}>
                <button type="button" onClick={() => go(m.id)} className="flex w-full items-center gap-4 py-4 text-left active:bg-cobalt-pale">
                  <span aria-hidden="true" className={`grid size-16 shrink-0 place-items-center rounded-2xl text-3xl ${m === next?.m ? "bg-sun" : "bg-cobalt-pale"}`}>
                    {m.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg leading-tight font-bold">
                      {m.n}. {m.title}
                    </span>
                    <span className="mt-1 block text-base leading-snug text-soft">{m.about}</span>
                    <span className="mt-2 flex items-center gap-3">
                      <Progress value={n} max={all.length} label={`Модуль ${m.n}`} className="flex-1" />
                      <span className="text-base font-semibold text-soft">{n} з {all.length}</span>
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
  const { stops, lessonsDone } = useCourse();
  const all = stops(m);
  const next = all.find((s) => !s.done);
  const following = MODULES[m.n];
  return (
    <>
      <TopBar title={m.title} sub={`Модуль ${m.n} з 6`} onBack={() => go("learn")} />
      <Page>
        <Progress value={all.filter((s) => s.done).length} max={all.length} label="Прогрес модуля" />
        <p className="mt-4 leading-snug text-soft">Проходьте уроки по порядку: кожен спирається на слова з попередніх.</p>
        <ol className="mt-4 grid gap-3">
          {all.map((s, i) => {
            const isNext = s === next;
            const early = !s.lesson && !lessonsDone(m);
            return (
              <li key={s.to}>
                <button
                  type="button"
                  onClick={() => go(s.to)}
                  className={`flex min-h-20 w-full items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left ${isNext ? "border-cobalt bg-cobalt text-white" : "border-line bg-white active:bg-cobalt-pale"}`}
                >
                  <span className={`grid size-12 shrink-0 place-items-center rounded-full text-xl font-bold ${s.done ? "bg-leaf text-white" : isNext ? "bg-white text-cobalt" : "bg-cobalt-pale text-cobalt"}`}>
                    {s.done ? <Icon name="check" className="size-7" /> : s.lesson ? i + 1 : <Icon name={s.to.endsWith("talk") ? "chat" : "book"} />}
                  </span>
                  <span className="flex-1">
                    <span className="block text-xl leading-tight font-bold">{s.title}</span>
                    <span className={`mt-0.5 block text-base leading-snug ${isNext ? "text-white" : "text-soft"}`}>{early ? "Найкраще після всіх уроків модуля" : s.about}</span>
                    {s.done && <span className="sr-only">Пройдено</span>}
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
