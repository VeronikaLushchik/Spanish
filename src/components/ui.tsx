import type { ButtonHTMLAttributes, ReactNode } from "react";
import { type Rate, speak, speechSupported, useNoSpanishVoice, useSpeaking } from "../lib/speech.ts";

const paths = {
  book: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 0 6.5 21H20v-3",
  chat: "M4 5h16v11H9l-5 4V5Z",
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 21 21",
  back: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  check: "M5 12.5l4.5 4.5L19 7.5",
  close: "M6 6l12 12M18 6 6 18",
  sound: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4ZM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11",
  stop: "M7 7h10v10H7z",
  mic: "M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3ZM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21",
  send: "M12 19V5M6 11l6-6 6 6",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z",
  restart: "M5 5v5h5M5.5 10A7 7 0 1 1 5 13.5",
} as const;

export function Icon({ name, className = "size-6" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { look?: "main" | "plain" | "quiet" };

export function Button({ look = "main", className = "", ...rest }: BtnProps) {
  const looks = {
    main: "bg-cobalt text-white active:bg-cobalt-deep disabled:bg-line disabled:text-soft",
    plain: "border-2 border-cobalt bg-white text-cobalt active:bg-cobalt-pale disabled:border-line disabled:text-soft",
    quiet: "text-cobalt underline decoration-2 underline-offset-4",
  };
  return (
    <button
      type="button"
      className={`flex min-h-14 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-center font-semibold leading-tight ${looks[look]} ${className}`}
      {...rest}
    />
  );
}

function RateButton({ text, rate, id, dark }: { text: string | string[]; rate: Rate; id: string; dark?: boolean }) {
  const key = `${id}@${rate}`;
  const on = useSpeaking(key);
  const idle = dark ? "bg-cobalt text-white" : "bg-cobalt-pale text-cobalt";
  return (
    <button
      type="button"
      onClick={() => speak(text, rate, key)}
      aria-label={on ? "Зупинити" : rate === 1 ? "Прослухати, звичайна швидкість" : "Прослухати повільно"}
      className={`flex min-h-16 min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl px-2 py-2 font-semibold ${on ? "bg-camellia text-white" : idle}`}
    >
      <Icon name={on ? "stop" : "sound"} />
      <span className="text-left leading-tight">
        <span className="block text-lg">{rate === 1 ? "1.0x" : "0.75x"}</span>
        <span className="block text-sm font-medium">{rate === 1 ? "звичайно" : "повільно"}</span>
      </span>
    </button>
  );
}

/** Дві великі кнопки: звичайна швидкість і повільна. */
export function Listen({ text, id }: { text: string | string[]; id: string }) {
  if (!speechSupported) return null;
  return (
    <div className="flex gap-3">
      <RateButton text={text} rate={1} id={id} dark />
      <RateButton text={text} rate={0.75} id={id} />
    </div>
  );
}

/** Одна кругла кнопка звуку. */
export function Say({ text, id, big }: { text: string; id: string; big?: boolean }) {
  const key = `${id}@say`;
  const on = useSpeaking(key);
  if (!speechSupported) return null;
  return (
    <button
      type="button"
      onClick={() => speak(text, 1, key)}
      aria-label={on ? "Зупинити" : `Прослухати: ${text}`}
      className={`grid shrink-0 place-items-center rounded-full ${big ? "size-18" : "size-13"} ${on ? "bg-camellia text-white" : big ? "bg-cobalt text-white" : "bg-cobalt-pale text-cobalt"}`}
    >
      <Icon name={on ? "stop" : "sound"} className={big ? "size-9" : "size-6"} />
    </button>
  );
}

export function VoiceNotice() {
  const missing = useNoSpanishVoice();
  if (speechSupported && !missing) return null;
  return (
    <p className="rounded-2xl bg-sun-pale p-4 text-base leading-snug">
      {speechSupported
        ? "На цьому пристрої немає іспанського голосу. На iPhone його можна завантажити: Параметри → Доступність → Озвучення вмісту → Голоси → Іспанська."
        : "Цей браузер не вміє озвучувати текст. Відкрийте застосунок у Safari або Chrome."}
    </p>
  );
}

export function Progress({ value, max, label, className = "" }: { value: number; max: number; label: string; className?: string }) {
  return (
    <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label} className={`h-3 overflow-hidden rounded-full bg-line ${className}`}>
      <div className="h-full rounded-full bg-leaf transition-[width] duration-300" style={{ width: `${(value / max) * 100}%` }} />
    </div>
  );
}

export function TopBar({ title, sub, onBack, right }: { title: string; sub?: string; onBack: () => void; right?: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 shrink-0 border-b border-line bg-paper pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex min-h-16 max-w-xl items-center gap-1 px-2 py-1">
        <button type="button" onClick={onBack} aria-label="Назад" className="grid size-14 shrink-0 place-items-center rounded-full text-cobalt active:bg-cobalt-pale">
          <Icon name="back" className="size-7" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-lg leading-tight font-bold">{title}</h1>
          {sub && <p className="text-sm leading-tight text-soft">{sub}</p>}
        </div>
        {right}
      </div>
    </header>
  );
}

export function Page({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <main className={`mx-auto max-w-xl px-4 pt-5 pb-32 ${className}`}>{children}</main>;
}
