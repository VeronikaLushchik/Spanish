import { go } from "../lib/router.ts";
import { Button, Icon } from "./ui.tsx";

interface Props {
  title?: string;
  text: string;
  next?: { to: string; label: string };
  back: string;
  backLabel: string;
  onAgain: () => void;
}

export function Done({ title = "¡Muy bien!", text, next, back, backLabel, onAgain }: Props) {
  return (
    <div className="pt-8 text-center">
      <div className="mx-auto grid size-24 place-items-center rounded-full bg-leaf text-white">
        <Icon name="check" className="size-14" />
      </div>
      <h2 className="mt-5 text-3xl font-bold">{title}</h2>
      <p className="mt-2 text-lg leading-snug text-soft">{text}</p>
      <div className="mt-8 grid gap-3">
        {next && (
          <Button onClick={() => go(next.to)}>
            {next.label}
            <Icon name="next" />
          </Button>
        )}
        <Button look="plain" onClick={() => go(back)}>
          {backLabel}
        </Button>
        <Button look="quiet" onClick={onAgain}>
          Пройти ще раз
        </Button>
      </div>
    </div>
  );
}
