import { getModule } from "../data/index.ts";
import { knownWords } from "../data/lexicon.ts";
import type { ModuleId } from "../data/types.ts";
import type { ChatMessage } from "./store.ts";

export type Mode = "live" | "demo";

export interface ChatReply {
  /** Що саме сервер почув у голосовому. */
  heard?: string;
  message: ChatMessage;
  finished: boolean;
}

/** Сервер відповів помилкою і назвав причину. Інші помилки означають проблему зі зв’язком. */
export class ChatError extends Error {}

export function explainError(e: unknown): string {
  if (!(e instanceof ChatError)) return "Не вдалося отримати відповідь. Перевірте інтернет.";
  switch (e.message) {
    case "QUOTA":
      return "Ліміт запитів до Gemini вичерпано. Спробуйте трохи пізніше.";
    case "KEY":
      return "Ключ Gemini не працює. Його треба перевірити в налаштуваннях сайту.";
    case "BUSY":
    case "TIMEOUT":
      return "Сервер зараз перевантажений. Спробуйте ще раз за хвилину.";
    default:
      return `Не вдалося отримати відповідь (код: ${e.message}).`;
  }
}

const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

// Шлях від кореня сайту, щоб збігався з функцією на сервері.
const ENDPOINT = "/api/chat";

/** Питаємо сервер, чи підключено Gemini. Немає відповіді: працюємо в демо-режимі. */
export async function detectMode(): Promise<Mode> {
  try {
    const r = await fetch(ENDPOINT, { cache: "no-store", signal: AbortSignal.timeout(6000) });
    if (!r.ok || !r.headers.get("content-type")?.includes("json")) return "demo";
    return (await r.json()).ready === true ? "live" : "demo";
  } catch {
    return "demo";
  }
}

export function opening(id: ModuleId): ChatMessage {
  const line = getModule(id).scenario.script[0];
  return { id: uid(), from: "partner", ...line };
}

export const myMessage = (es: string, voice = false): ChatMessage => ({ id: uid(), from: "me", es, voice });

/** Демо: співрозмовник іде за готовим сценарієм, а відповідь учениці порівнюємо зі зразком. */
export async function demoReply(id: ModuleId, turn: number): Promise<ChatReply> {
  await new Promise((r) => setTimeout(r, 700));
  const { script } = getModule(id).scenario;
  const i = Math.min(turn, script.length - 1);
  const model = script[i - 1].suggest[0];
  return {
    message: {
      id: uid(),
      from: "partner",
      ...script[i],
      better: { es: model.es, note: `Зразок відповіді: ${model.uk}` },
    },
    finished: i === script.length - 1,
  };
}

/** Справжня розмова: текст або аудіо йдуть на /api/chat. */
export async function liveReply(id: ModuleId, history: ChatMessage[], input: { text: string } | { audio: Blob }): Promise<ChatReply> {
  const form = new FormData();
  form.set("scenario", id);
  form.set("words", knownWords(id).join(" "));
  form.set("history", JSON.stringify(history.map(({ from, es }) => ({ from, es }))));
  if ("text" in input) form.set("text", input.text);
  else form.set("audio", input.audio, "voice");

  const r = await fetch(ENDPOINT, { method: "POST", body: form, signal: AbortSignal.timeout(45_000) });
  if (!r.ok) {
    const reason = await r.json().then((d) => d?.error, () => undefined);
    throw new ChatError(typeof reason === "string" ? reason : `HTTP_${r.status}`);
  }
  const d = await r.json();
  if (typeof d?.es !== "string" || !d.es) throw new Error("chat: bad reply");
  return {
    heard: d.heard || undefined,
    message: { id: uid(), from: "partner", es: d.es, uk: d.uk, suggest: d.suggest, better: d.better ?? undefined },
    finished: d.finished === true,
  };
}
