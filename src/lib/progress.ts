import { FINALS, LESSONS, MODULES, PARTS } from "../data/index.ts";
import type { Lesson, Module, PartId } from "../data/types.ts";
import { useStore } from "./store.ts";

/** Один пункт шляху: урок або завершальний крок модуля. */
export interface Stop {
  to: string;
  m: Module;
  title: string;
  about: string;
  lesson?: Lesson;
  done: boolean;
}

export function useCourse() {
  const { steps } = useStore();
  const partDone = (l: Lesson, p: PartId) => !!steps[`${l.id}:${p}`];
  const lessonDone = (l: Lesson) => PARTS.every((p) => partDone(l, p.id));
  const nextPart = (l: Lesson): PartId => PARTS.find((p) => !partDone(l, p.id))?.id ?? "words";

  const stops = (m: Module): Stop[] => [
    ...m.lessons.map((lesson) => ({ to: lesson.id, m, lesson, title: lesson.title, about: lesson.goal, done: lessonDone(lesson) })),
    ...FINALS.map((f) => ({ to: `${m.id}-${f.id}`, m, title: f.title, about: f.about, done: !!steps[`${m.id}:${f.id}`] })),
  ];
  return {
    partDone,
    nextPart,
    stops,
    lessonsDone: (m: Module) => m.lessons.every(lessonDone),
    next: MODULES.flatMap(stops).find((s) => !s.done),
    started: Object.keys(steps).length > 0,
  };
}

/** Куди йти після уроку: наступний урок модуля або читання. */
export function afterLesson(id: string): { to: string; title: string } {
  const i = LESSONS.findIndex((x) => x.lesson.id === id);
  const here = LESSONS[i];
  const next = LESSONS[i + 1];
  return next && next.m === here.m ? { to: next.lesson.id, title: next.lesson.title } : { to: `${here.m.id}-reading`, title: FINALS[0].title };
}
