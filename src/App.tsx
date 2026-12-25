import { useEffect } from "react";
import { Icon, Page, TopBar } from "./components/ui.tsx";
import { getModule, STEPS } from "./data/index.ts";
import { go, type Route, type Tab, useRoute } from "./lib/router.ts";
import { stopSpeaking } from "./lib/speech.ts";
import { BuilderStep } from "./screens/BuilderStep.tsx";
import { Learn, ModuleScreen } from "./screens/Learn.tsx";
import { Phrases } from "./screens/Phrases.tsx";
import { ReadingStep } from "./screens/ReadingStep.tsx";
import { RuleStep } from "./screens/RuleStep.tsx";
import { Talk } from "./screens/Talk.tsx";
import { Review, Train } from "./screens/Train.tsx";
import { WordsStep } from "./screens/WordsStep.tsx";

const TABS: { id: Tab; title: string; icon: "book" | "chat" | "search" }[] = [
  { id: "learn", title: "Навчання", icon: "book" },
  { id: "train", title: "Тренування", icon: "chat" },
  { id: "phrases", title: "Шпаргалка", icon: "search" },
];

export function App() {
  const route = useRoute();
  const key = JSON.stringify(route);

  useEffect(() => {
    window.scrollTo(0, 0);
    return stopSpeaking;
  }, [key]);

  // У розмові внизу мікрофон і клавіатура, тому вкладки ховаємо.
  if (route.name === "step" && route.step === "talk") return <Talk key={key} m={getModule(route.id)} from={route.from} />;

  return (
    <>
      <Screen key={key} route={route} />
      <nav aria-label="Головне меню" className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto grid max-w-xl grid-cols-3">
          {TABS.map((t) => {
            const on = t.id === tabOf(route);
            return (
              <button key={t.id} type="button" aria-current={on ? "page" : undefined} onClick={() => go(t.id)} className={`flex min-h-18 flex-col items-center justify-center gap-1 text-base ${on ? "font-bold text-cobalt" : "font-medium text-soft"}`}>
                <span className={`rounded-full px-5 py-0.5 ${on ? "bg-sun" : ""}`}>
                  <Icon name={t.icon} className="size-7" />
                </span>
                {t.title}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

function tabOf(r: Route): Tab {
  if (r.name === "phrases") return "phrases";
  return r.name === "train" || r.name === "review" ? "train" : "learn";
}

function Screen({ route }: { route: Route }) {
  switch (route.name) {
    case "learn":
      return <Learn />;
    case "train":
      return <Train />;
    case "phrases":
      return <Phrases />;
    case "review":
      return <Review />;
    case "module":
      return <ModuleScreen id={route.id} />;
    case "step": {
      const m = getModule(route.id);
      const n = STEPS.findIndex((s) => s.id === route.step);
      const Step = { words: WordsStep, rule: RuleStep, builder: BuilderStep, reading: ReadingStep, talk: () => null }[route.step];
      return (
        <>
          <TopBar title={STEPS[n].title} sub={`Модуль ${m.n} · крок ${n + 1} з 5`} onBack={() => go(m.id)} />
          <Page>
            <Step m={m} />
          </Page>
        </>
      );
    }
  }
}
