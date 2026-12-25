import { useSyncExternalStore } from "react";
import { MODULES, STEPS } from "../data/index.ts";
import type { ModuleId, StepId } from "../data/types.ts";

export type Tab = "learn" | "train" | "phrases";

export type Route =
  | { name: Tab }
  | { name: "review" }
  | { name: "module"; id: ModuleId }
  | { name: "step"; id: ModuleId; step: StepId; from: "module" | "train" };

/** Адреси прості: #learn, #m1, #m1-words, #train-m1. */
function parse(hash: string): Route {
  const [a, b] = hash.replace(/^#/, "").split("-");
  if (a === "train" && MODULES.some((m) => m.id === b)) return { name: "step", id: b as ModuleId, step: "talk", from: "train" };
  if (a === "train" || a === "phrases" || a === "review") return { name: a };
  if (MODULES.some((m) => m.id === a)) {
    const id = a as ModuleId;
    const step = STEPS.find((s) => s.id === b);
    return step ? { name: "step", id, step: step.id, from: "module" } : { name: "module", id };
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
