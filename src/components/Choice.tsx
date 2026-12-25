import { useState } from "react";
import { shuffle } from "../lib/text.ts";
import { Button, Icon } from "./ui.tsx";

interface Props {
  /** Правильна відповідь перша. На екрані порядок випадковий. */
  options: string[];
  /** Пояснення з’являється одразу після натискання. */
  explain: (picked: number) => string;
  onWrong?: () => void;
  onNext: () => void;
  nextLabel?: string;
  lang?: "es" | "uk";
}

/** Вибір відповіді. Помилка нічого не відбирає: пояснюємо і даємо спробувати ще. */
export function Choice({ options, explain, onWrong, onNext, nextLabel = "Далі", lang }: Props) {
  const [tried, setTried] = useState<number[]>([]);
  const [order] = useState(() => shuffle(options.map((_, i) => i)));
  const last = tried.at(-1);
  const solved = last === 0;
  const pick = (i: number) => {
    if (i !== 0 && tried.length === 0) onWrong?.();
    setTried([...tried, i]);
  };

  return (
    <div>
      <div className="grid gap-3">
        {order.map((i) => {
          const wrong = tried.includes(i) && i !== 0;
          const right = solved && i === 0;
          return (
            <button
              key={i}
              type="button"
              lang={lang}
              disabled={solved || wrong}
              onClick={() => pick(i)}
              className={`flex min-h-16 items-center justify-between gap-3 rounded-2xl border-2 px-5 py-3 text-left text-lg leading-snug font-semibold ${
                right ? "border-leaf bg-leaf-pale text-leaf" : wrong ? "border-line bg-paper text-soft line-through decoration-1" : "border-line bg-white active:border-cobalt active:bg-cobalt-pale"
              }`}
            >
              <span>{options[i]}</span>
              {right && <Icon name="check" className="size-7" />}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {last !== undefined && (
          <div className={`mt-4 rounded-2xl p-4 leading-snug ${solved ? "bg-leaf-pale" : "bg-sun-pale"}`}>
            <p className="font-bold">{solved ? "Правильно!" : "Майже. Спробуйте ще раз."}</p>
            <p className="mt-1">{explain(last)}</p>
          </div>
        )}
      </div>
      {solved && (
        <Button className="mt-4 w-full" onClick={onNext}>
          {nextLabel}
          <Icon name="next" />
        </Button>
      )}
    </div>
  );
}
