import { useSyncExternalStore } from "react";
import { FINALS, LESSONS, MODULES, PARTS } from "../data/index.ts";
import type { FinalId, ModuleId, PartId } from "../data/types.ts";

export type Tab = "learn" | "train" | "phrases";

export type Route =
  | { name: Tab }
  | { name: "review" }
  | { name: "module"; id: ModuleId }
  | { name: "lesson"; id: string; part?: PartId }
  | { name: "final"; id: ModuleId; step: FinalId; from: "module" | "train" };

/** Адреси прості: #learn, #m1, #m1l2, #m1l2-rule, #m1-reading, #train-m1. */
function parse(hash: string): Route {
  const [a, b] = hash.replace(/^#/, "").split("-");
  if (a === "train" && MODULES.some((m) => m.id === b)) return { name: "final", id: b as ModuleId, step: "talk", from: "train" };
  if (a === "train" || a === "phrases" || a === "review") return { name: a };
  if (LESSONS.some((x) => x.lesson.id === a)) return { name: "lesson", id: a, part: PARTS.find((p) => p.id === b)?.id };
  if (MODULES.some((m) => m.id === a)) {
    const id = a as ModuleId;
    const step = FINALS.find((s) => s.id === b);
    return step ? { name: "final", id, step: step.id, from: "module" } : { name: "module", id };
  }
  return { name: "learn" };
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(
    (l) => {
      window.addEventListener("hashchange", l);
      return () => window.removeEventListener("hashchange", l);
    },
    () => location.hash,
  );
  return parse(hash);
}

export const go = (to: string) => {
  location.hash = to;
};
