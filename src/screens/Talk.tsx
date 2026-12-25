import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Es } from "../components/Es.tsx";
import { Button, Icon, Listen, TopBar, VoiceNotice } from "../components/ui.tsx";
import type { Module } from "../data/types.ts";
import { demoReply, detectMode, explainError, liveReply, type Mode, myMessage, opening } from "../lib/chat.ts";
import { MAX_SECONDS, type RecorderError, useRecorder } from "../lib/recorder.ts";
import { go } from "../lib/router.ts";
import { type ChatMessage, type ChatState, clearChat, completeStep, getState, saveChat } from "../lib/store.ts";

type Input = { text: string } | { audio: Blob };

const MIC_ERRORS: Record<RecorderError, string> = {
  denied: "Немає доступу до мікрофона. Дозвольте його в налаштуваннях браузера або напишіть відповідь текстом.",
  unsupported: "Тут запис голосу недоступний. Напишіть відповідь текстом.",
  empty: "Запис вийшов надто коротким. Спробуйте ще раз.",
};

/** На iPhone клавіатура не зменшує сторінку, тому висоту беремо з visualViewport. */
function useVisibleHeight() {
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const apply = () => {
      document.documentElement.style.setProperty("--visible", `${vv.height}px`);
      window.scrollTo(0, 0);
    };
    apply();
    vv.addEventListener("resize", apply);
    return () => {
      vv.removeEventListener("resize", apply);
      document.documentElement.style.removeProperty("--visible");
    };
  }, []);
}

export function Talk({ m, from }: { m: Module; from: "module" | "train" }) {
  useVisibleHeight();
  const s = m.scenario;
  const [mode, setMode] = useState<Mode | null>(null);
  const [chat, setChat] = useState<ChatState>(() => getState().chats[m.id] ?? { messages: [opening(m.id)], finished: false });
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<{ input: Input; why: string } | null>(null);
  const [draft, setDraft] = useState("");
  const [recordings, setRecordings] = useState<Record<string, string>>({});
  const session = useRef(0);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let on = true;
    detectMode().then((x) => on && setMode(x));
    return () => {
      on = false;
      session.current++;
    };
  }, []);

  const count = chat.messages.length;
  useLayoutEffect(() => {
    if (count > 1) end.current?.scrollIntoView({ block: "end" });
  }, [count, busy, failed, chat.finished]);

  const update = (c: ChatState) => {
    setChat(c);
    saveChat(m.id, c);
  };

  const finish = (messages: ChatMessage[]) => {
    update({ messages, finished: true });
    completeStep(m.id, "talk");
  };

  /** messages вже містить мою репліку останньою. */
  const answer = async (messages: ChatMessage[], input: Input, how: Mode) => {
    const run = session.current;
    setBusy(true);
    setFailed(null);
    try {
      const mine = messages.filter((x) => x.from === "me").length;
      const r = how === "live" ? await liveReply(m.id, messages.slice(0, -1), input) : await demoReply(m.id, mine);
      if (run !== session.current) return;
      const last = messages.at(-1)!;
      const all = [...messages.slice(0, -1), r.heard ? { ...last, es: r.heard } : last, r.message];
      if (r.finished) finish(all);
      else update({ messages: all, finished: false });
    } catch (e) {
      if (run === session.current) setFailed({ input, why: explainError(e) });
    } finally {
      if (run === session.current) setBusy(false);
    }
  };

  const send = (input: Input) => {
    if (busy || !mode) return;
    const mine = "text" in input ? myMessage(input.text) : myMessage("", true);
    if ("audio" in input) setRecordings((x) => ({ ...x, [mine.id]: URL.createObjectURL(input.audio) }));
    // Попередня репліка могла лишитися без відповіді: замінюємо її новою.
    const base = failed ? chat.messages.slice(0, -1) : chat.messages;
    const messages = [...base, mine];
    setChat({ messages, finished: false });
    setDraft("");
    void answer(messages, input, mode);
  };

  const restart = () => {
    session.current++;
    clearChat(m.id);
    setBusy(false);
    setFailed(null);
    setChat({ messages: [opening(m.id)], finished: false });
  };

  const rec = useRecorder((audio) => send({ audio }));
  const mine = chat.messages.filter((x) => x.from === "me").length;

  return (
    <div className="flex flex-col" style={{ height: "var(--visible, 100dvh)" }}>
      <TopBar
        title={s.partner}
        sub={mode === "demo" ? "Демо-режим" : s.title}
        onBack={() => go(from === "train" ? "train" : m.id)}
        right={
          count > 1 && (
            <button type="button" onClick={restart} aria-label="Почати розмову спочатку" className="grid size-14 place-items-center rounded-full text-cobalt">
              <Icon name="restart" />
            </button>
          )
        }
      />

      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto max-w-xl px-4 py-5">
          <VoiceNotice />
          <section className="mb-5 rounded-2xl bg-sun-pale p-4 leading-snug">
            <p className="font-medium">{s.setting}</p>
            <details>
              <summary className="flex min-h-12 cursor-pointer items-center font-semibold text-cobalt underline underline-offset-4">Що спробувати сказати</summary>
              <ul className="list-disc pl-5">
                {s.goals.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </details>
            {mode === "demo" && <p className="mt-1 text-base text-soft">У демо-режимі співрозмовник іде за сценарієм і не аналізує вашу відповідь.</p>}
          </section>

          <div className="grid grid-cols-1 gap-5" aria-live="polite">
            {chat.messages.map((x, i) =>
              x.from === "me" ? (
                <Mine key={x.id} msg={x} audio={recordings[x.id]} />
              ) : (
                <Partner key={x.id} msg={x} icon={s.icon} fresh={i === count - 1 && !chat.finished} onPick={setDraft} />
              ),
            )}
            {busy && <p className="pl-14 text-soft">{s.partner.split(",")[0]} відповідає…</p>}
          </div>

          {failed && (
            <div className="mt-5 rounded-2xl bg-camellia-pale p-4">
              <p className="leading-snug font-semibold">{failed.why}</p>
              <div className="mt-3 grid gap-3">
                <Button onClick={() => answer(chat.messages, failed.input, "live")}>Спробувати ще раз</Button>
                <Button
                  look="plain"
                  onClick={() => {
                    setMode("demo");
                    void answer(chat.messages, failed.input, "demo");
                  }}
                >
                  Продовжити в демо-режимі
                </Button>
              </div>
            </div>
          )}

          {chat.finished && (
            <div className="mt-6 rounded-3xl bg-leaf-pale p-5 text-center">
              <h2 className="text-2xl font-bold">¡Muy bien! Розмову завершено</h2>
              <p className="mt-1 leading-snug">Повторіть її за кілька днів: щоразу буде легше.</p>
              <div className="mt-4 grid gap-3">
                <Button onClick={() => go(from === "train" ? "train" : m.id)}>{from === "train" ? "До тренувань" : "До модуля"}</Button>
                <Button look="plain" onClick={restart}>
                  Поговорити ще раз
                </Button>
              </div>
            </div>
          )}
          <div ref={end} className="h-2" />
        </div>
      </main>

      {!chat.finished && (
        <footer className="shrink-0 border-t border-line bg-white pb-[max(env(safe-area-inset-bottom),0.5rem)]">
          <div className="mx-auto max-w-xl px-4 pt-3">
            {rec.error && <p className="mb-2 rounded-xl bg-camellia-pale p-3 text-base leading-snug">{MIC_ERRORS[rec.error]}</p>}
            {rec.status === "recording" ? (
              <div className="flex items-center gap-3 pb-2">
                <Button look="plain" className="min-h-18 shrink-0" aria-label="Скасувати запис" onClick={rec.cancel}>
                  <Icon name="close" className="size-7" />
                </Button>
                <button type="button" onClick={rec.send} className="rec-pulse flex min-h-18 min-w-0 flex-1 items-center justify-center gap-3 rounded-2xl bg-camellia px-4 text-lg font-bold text-white">
                  <Icon name="send" className="size-7" />
                  Надіслати
                  <span className="tabular-nums" aria-label={`Записано ${rec.seconds} секунд із ${MAX_SECONDS}`}>
                    0:{String(Math.min(rec.seconds, 59)).padStart(2, "0")}
                  </span>
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  disabled={busy || !mode || rec.status === "asking"}
                  onClick={rec.start}
                  className="flex min-h-18 w-full items-center justify-center gap-3 rounded-2xl bg-camellia text-xl font-bold text-white disabled:opacity-50"
                >
                  <Icon name="mic" className="size-8" />
                  {rec.status === "asking" ? "Дозвольте мікрофон…" : "Говорити"}
                </button>
                <form
                  className="mt-3 flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (draft.trim()) send({ text: draft.trim() });
                  }}
                >
                  <input
                    id="reply"
                    lang="es"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    maxLength={400}
                    autoComplete="off"
                    enterKeyHint="send"
                    placeholder="Або напишіть тут"
                    aria-label="Ваша відповідь іспанською"
                    aria-describedby="reply-hint"
                    className="min-h-14 min-w-0 flex-1 rounded-2xl border-2 border-line bg-paper px-4 text-lg placeholder:text-soft"
                  />
                  <button type="submit" disabled={busy || !mode || !draft.trim()} aria-label="Надіслати" className="grid size-14 shrink-0 place-items-center rounded-2xl bg-cobalt text-white disabled:bg-line disabled:text-soft">
                    <Icon name="send" />
                  </button>
                </form>
                <div className="flex items-center justify-between gap-3 py-2 text-sm leading-snug text-soft">
                  <p id="reply-hint">На iPhone можна натиснути мікрофон на іспанській клавіатурі</p>
                  {mode === "live" && mine >= 3 && !busy && !failed && (
                    <button type="button" onClick={() => finish(chat.messages)} className="min-h-11 shrink-0 px-2 text-base font-semibold text-cobalt underline underline-offset-4">
                      Завершити
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}

function Mine({ msg, audio }: { msg: ChatMessage; audio?: string }) {
  return (
    <div className="ml-auto max-w-[85%] rounded-3xl rounded-br-md bg-cobalt px-5 py-3 text-white">
      {msg.voice && <p className="text-base">🎤 Голосове повідомлення</p>}
      {msg.es && (
        <p lang="es" className="text-xl leading-snug font-medium">
          {msg.es}
        </p>
      )}
      {audio && <audio controls preload="metadata" src={audio} className="mt-2 h-12 w-60 max-w-full" />}
    </div>
  );
}

function Partner({ msg, icon, fresh, onPick }: { msg: ChatMessage; icon: string; fresh: boolean; onPick: (es: string) => void }) {
  const [translated, setTranslated] = useState(false);
  return (
    <div className="flex items-start gap-2">
      <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-cobalt-pale text-2xl">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="rounded-3xl rounded-tl-md border-2 border-line bg-white p-4">
          <Es text={msg.es} className="text-xl leading-snug font-medium" />
          {translated && <p className="mt-2 border-t border-line pt-2 leading-snug text-soft">{msg.uk}</p>}
          {msg.uk && (
            <button type="button" aria-expanded={translated} onClick={() => setTranslated(!translated)} className="min-h-12 font-semibold text-cobalt underline underline-offset-4">
              {translated ? "Сховати переклад" : "Показати переклад"}
            </button>
          )}
          <Listen text={msg.es} id={`chat:${msg.id}`} />
        </div>
        {fresh && !!msg.suggest?.length && (
          <Hint title="Підказка для відповіді">
            {msg.suggest.map((x) => (
              <button key={x.es} type="button" onClick={() => onPick(x.es)} className="block w-full rounded-xl bg-white p-3 text-left leading-snug">
                <span lang="es" className="block text-lg font-bold text-cobalt">
                  {x.es}
                </span>
                <span className="block text-base text-soft">{x.uk}</span>
              </button>
            ))}
            <p className="text-sm text-soft">Натисніть на фразу, щоб вставити її у відповідь.</p>
          </Hint>
        )}
        {msg.better && (
          <Hint title="Як сказати краще">
            <p lang="es" className="text-lg leading-snug font-bold text-cobalt">
              {msg.better.es}
            </p>
            <p className="text-base leading-snug">{msg.better.note}</p>
          </Hint>
        )}
      </div>
    </div>
  );
}

function Hint({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group mt-2 rounded-2xl bg-cobalt-pale">
      <summary className="flex min-h-13 cursor-pointer list-none items-center gap-2 px-4 font-semibold text-cobalt [&::-webkit-details-marker]:hidden">
        <Icon name="bulb" />
        <span className="flex-1">{title}</span>
        <Icon name="next" className="size-5 transition-transform group-open:rotate-90" />
      </summary>
      <div className="grid gap-2 px-3 pb-3">{children}</div>
    </details>
  );
}
