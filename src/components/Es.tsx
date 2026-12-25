import { useState } from "react";
import { type Piece, pieces } from "../data/lexicon.ts";
import { say } from "../lib/say.ts";
import { speak } from "../lib/speech.ts";

/** Іспанське речення, де кожне слово можна натиснути: воно прозвучить і пояснить себе. */
export function Es({ text, until, className = "" }: { text: string; until?: number; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const all = pieces(text, until);
  const now = open === null ? null : all[open];
  const tap = (p: Piece, i: number) => {
    setOpen(i === open ? null : i);
    if (i !== open) speak(p.es, 1, `word:${p.es}:${Date.now()}`);
  };
  return (
    <div>
      <p lang="es" className={className}>
        {all.map((p, i) => (
          <span key={i}>
            <button
              type="button"
              aria-expanded={i === open}
              onClick={() => tap(p, i)}
              className={`rounded-md py-1 underline decoration-cobalt/40 decoration-dotted decoration-2 underline-offset-6 ${i === open ? "bg-sun" : ""}`}
            >
              {p.text}
            </button>{" "}
          </span>
        ))}
      </p>
      {now && (
        <p aria-live="polite" className="mt-2 rounded-xl bg-sun-pale px-3 py-2 text-base leading-snug font-normal text-ink">
          <b lang="es">{now.es}</b> <span className="say text-soft">[{say(now.es)}]</span>
          {now.uk && <>: {now.uk}</>}
        </p>
      )}
    </div>
  );
}

/** Розбір: під кожним словом його переклад, щоб було видно, з чого складено речення. */
export function Breakdown({ text, until }: { text: string; until?: number }) {
  return (
    <div className="flex flex-wrap gap-x-2 gap-y-2" aria-label="Розбір речення">
      {pieces(text, until).map((p, i) => (
        <span key={i} className="rounded-xl bg-white px-3 py-1.5 text-center leading-tight">
          <span lang="es" className="block text-lg font-bold text-cobalt">
            {p.es}
          </span>
          <span className="block text-base text-soft">{p.short}</span>
          {p.literal && <span className="block text-sm text-soft">({p.literal})</span>}
        </span>
      ))}
    </div>
  );
}
