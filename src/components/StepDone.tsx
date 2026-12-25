import { STEPS } from "../data/index.ts";
import type { ModuleId, StepId } from "../data/types.ts";
import { go } from "../lib/router.ts";
import { Button, Icon } from "./ui.tsx";

export function StepDone({ id, step, text, onAgain }: { id: ModuleId; step: StepId; text: string; onAgain: () => void }) {
  const next = STEPS[STEPS.findIndex((s) => s.id === step) + 1];
  return (
    <div className="pt-8 text-center">
      <div className="mx-auto grid size-24 place-items-center rounded-full bg-leaf text-white">
        <Icon name="check" className="size-14" />
      </div>
      <h2 className="mt-5 text-3xl font-bold">¡Muy bien!</h2>
      <p className="mt-2 text-lg leading-snug text-soft">{text}</p>
      <div className="mt-8 grid gap-3">
        {next && (
          <Button onClick={() => go(`${id}-${next.id}`)}>
            Далі: {next.title}
            <Icon name="next" />
          </Button>
        )}
        <Button look="plain" onClick={() => go(id)}>
          До модуля
        </Button>
        <Button look="quiet" onClick={onAgain}>
          Пройти ще раз
        </Button>
      </div>
    </div>
  );
}
