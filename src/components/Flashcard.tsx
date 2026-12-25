import { useState } from "react";
import type { Word } from "../data/types.ts";
import { type Mark, setMark } from "../lib/store.ts";
import { Button, Icon, Listen } from "./ui.tsx";

/** hidden: спершу згадати самій, потім відкрити переклад (для повторення). */
export function Flashcard({ word, mark, hidden, onMarked }: { word: Word; mark?: Mark; hidden?: boolean; onMarked: (m: Mark) => void }) {
  const [open, setOpen] = useState(!hidden);
  const choose = (m: Mark) => {
    setMark(word.id, m);
    onMarked(m);
  };
  return (
    <div>
      <div className="rounded-3xl border-2 border-line bg-white px-5 py-4 text-center">
        <div className="text-5xl leading-tight" aria-hidden="true">
          {word.icon}
        </div>
        <p lang="es" className="mt-2 text-3xl leading-tight font-bold text-cobalt">
          {word.es}
        </p>
        <p className="say mt-1 text-lg text-soft">[{word.say}]</p>
        {open ? (
          <p className="mt-3 border-t border-line pt-3 text-2xl leading-snug font-semibold">{word.uk}</p>
        ) : (
          <Button look="plain" className="mt-4 w-full" onClick={() => setOpen(true)}>
            Показати переклад
          </Button>
        )}
        <div className="mt-4">
          <Listen text={word.es} id={word.id} />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          aria-pressed={mark === "learning"}
          onClick={() => choose("learning")}
          className={`min-h-16 rounded-2xl border-2 border-camellia text-lg font-bold ${mark === "learning" ? "bg-camellia text-white" : "bg-camellia-pale text-camellia"}`}
        >
          Ще вчу
        </button>
        <button
          type="button"
          aria-pressed={mark === "know"}
          onClick={() => choose("know")}
          className={`flex min-h-16 items-center justify-center gap-2 rounded-2xl border-2 border-leaf text-lg font-bold ${mark === "know" ? "bg-leaf text-white" : "bg-leaf-pale text-leaf"}`}
        >
          <Icon name="check" /> Знаю
        </button>
      </div>
    </div>
  );
}
