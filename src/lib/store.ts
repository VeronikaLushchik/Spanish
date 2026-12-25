import { useSyncExternalStore } from "react";
import type { FinalId, ModuleId, PartId } from "../data/types.ts";

/** Уся пам’ять застосунку живе тут, в одному записі localStorage. v2: курс поділено на короткі уроки. */
const KEY = "espanol-ferrol:v2";

export type Mark = "know" | "learning";

export interface ChatMessage {
  id: string;
  from: "me" | "partner";
  es: string;
  uk?: string;
  /** Готові відповіді на цю репліку. */
  suggest?: { es: string; uk: string }[];
  /** Як краще сказати попередню фразу учениці. */
  better?: { es: string; note: string };
  voice?: boolean;
}

export interface ChatState {
  messages: ChatMessage[];
  finished: boolean;
}

interface State {
  /** Пройдене: «m1l2:words» для частини уроку, «m1:reading» для завершення модуля. */
  steps: Record<string, true>;
  marks: Record<string, Mark>;
  chats: Partial<Record<ModuleId, ChatState>>;
  tipHidden: boolean;
}

const EMPTY: State = { steps: {}, marks: {}, chats: {}, tipHidden: false };

function read(): State {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    return EMPTY;
  }
}

let state = read();
const listeners = new Set<() => void>();

function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Приватний режим або переповнена пам’ять: працюємо далі без збереження.
  }
  listeners.forEach((l) => l());
}

// Інша вкладка змінила прогрес.
window.addEventListener("storage", (e) => {
  if (e.key !== KEY) return;
  state = read();
  listeners.forEach((l) => l());
});

export function useStore(): State {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}

export const getState = () => state;

export const completeStep = (id: string, s: PartId | FinalId) => {
  if (!state.steps[`${id}:${s}`]) set({ steps: { ...state.steps, [`${id}:${s}`]: true } });
};

export const setMark = (wordId: string, mark: Mark) => set({ marks: { ...state.marks, [wordId]: mark } });

export const saveChat = (m: ModuleId, chat: ChatState) => set({ chats: { ...state.chats, [m]: chat } });

export const clearChat = (m: ModuleId) => {
  const chats = { ...state.chats };
  delete chats[m];
  set({ chats });
};

export const hideTip = () => set({ tipHidden: true });
