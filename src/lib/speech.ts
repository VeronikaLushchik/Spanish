import { useSyncExternalStore } from "react";

/**
 * Озвучення через Web Speech API.
 * speak() викликається лише з обробників натискань: iOS блокує звук без жесту,
 * і застосунок ніколи не говорить сам.
 */
export type Rate = 1 | 0.75;

const synth: SpeechSynthesis | undefined = typeof window === "undefined" ? undefined : window.speechSynthesis;
export const speechSupported = !!synth && typeof SpeechSynthesisUtterance !== "undefined";

let active: string | null = null;
let run = 0;
// Safari може прибрати з пам’яті репліку, що ще звучить, і тоді onend не прийде.
let alive: SpeechSynthesisUtterance[] = [];
const listeners = new Set<() => void>();

function setActive(key: string | null) {
  active = key;
  listeners.forEach((l) => l());
}

function spanishVoice(): SpeechSynthesisVoice | undefined {
  const lang = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-").toLowerCase();
  const all = synth?.getVoices() ?? [];
  const spain = all.filter((v) => lang(v) === "es-es");
  return (
    spain.find((v) => /enhanced|premium|natural/i.test(v.name)) ??
    spain.find((v) => /m[oó]nica|marisol|google|elvira/i.test(v.name)) ??
    spain[0] ??
    all.find((v) => lang(v).startsWith("es"))
  );
}

// Список голосів завантажується не одразу; перше звернення його запускає.
synth?.getVoices();
synth?.addEventListener?.("voiceschanged", () => listeners.forEach((l) => l()));

/** true лише тоді, коли голоси вже відомі, а іспанського серед них немає. */
export function useNoSpanishVoice(): boolean {
  return useSyncExternalStore(subscribe, () => !!synth && synth.getVoices().length > 0 && !spanishVoice());
}

function clean(text: string) {
  return text.replace(/…/g, "").replace(/\s+/g, " ").trim();
}

export function stopSpeaking() {
  run++;
  alive = [];
  if (synth?.speaking || synth?.pending) synth.cancel();
  if (active) setActive(null);
}

/** key позначає кнопку, яка зараз звучить. Повторне натискання зупиняє. */
export function speak(text: string | string[], rate: Rate, key: string) {
  if (!speechSupported || !synth) return;
  if (active === key) return stopSpeaking();
  stopSpeaking();

  const id = ++run;
  const voice = spanishVoice();
  // Довгий текст читаємо реченнями: Chrome обриває репліки, довші за 15 секунд.
  const parts = (Array.isArray(text) ? text : [text])
    .flatMap((t) => clean(t).match(/[^.!?]+[.!?]*/g) ?? [])
    .map((t) => t.trim())
    .filter(Boolean);
  if (!parts.length) return;

  alive = parts.map((part, i) => {
    const u = new SpeechSynthesisUtterance(part);
    u.lang = "es-ES";
    if (voice) u.voice = voice;
    u.rate = rate;
    u.onend = () => id === run && i === parts.length - 1 && setActive(null);
    u.onerror = () => id === run && setActive(null);
    return u;
  });
  setActive(key);
  alive.forEach((u) => synth.speak(u));
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export const useSpeaking = (key: string) => useSyncExternalStore(subscribe, () => active === key);
