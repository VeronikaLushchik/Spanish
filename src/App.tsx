import { useEffect } from "react";
import { Icon, Page, TopBar } from "./components/ui.tsx";
import { FINALS, getModule } from "./data/index.ts";
import { go, type Route, type Tab, useRoute } from "./lib/router.ts";
import { stopSpeaking } from "./lib/speech.ts";
import { Learn, ModuleScreen } from "./screens/Learn.tsx";
import { LessonScreen } from "./screens/LessonScreen.tsx";
import { Phrases } from "./screens/Phrases.tsx";
import { ReadingStep } from "./screens/ReadingStep.tsx";
import { Talk } from "./screens/Talk.tsx";
import { Review, Train } from "./screens/Train.tsx";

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
  if (route.name === "final" && route.step === "talk") return <Talk key={key} m={getModule(route.id)} from={route.from} />;

  // Під час уроку місце внизу потрібне для кнопок відповіді. Вийти можна стрілкою вгорі.
  const inside = route.name === "lesson" && route.part;

  return (
    <>
      <Screen key={key} route={route} />
      {inside ? null : <nav aria-label="Головне меню" className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white pb-[env(safe-area-inset-bottom)]">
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
      </nav>}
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
    case "lesson":
      return <LessonScreen id={route.id} part={route.part} />;
    case "final": {
      const m = getModule(route.id);
      return (
        <>
          <TopBar title={FINALS[0].title} sub={`Модуль ${m.n}. ${m.title}`} onBack={() => go(m.id)} />
          <Page>
            <ReadingStep m={m} />
          </Page>
        </>
      );
    }
  }
}
