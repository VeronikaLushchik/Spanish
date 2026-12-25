import { useMemo, useState } from "react";
import { Icon, Page, Say, VoiceNotice } from "../components/ui.tsx";
import { EMERGENCY, MODULES } from "../data/index.ts";
import { PHRASES } from "../data/phrases.ts";
import type { Phrase as PhraseData } from "../data/types.ts";
import { fold } from "../lib/text.ts";

const GROUPS = [{ title: "Терміново", icon: "🆘", words: EMERGENCY }, ...MODULES.map(({ id, title, icon }) => ({ title, icon, words: PHRASES[id] }))];

export function Phrases() {
  const [query, setQuery] = useState("");
  const q = fold(query);

  // Без пошуку показуємо найкорисніші фрази, пошук іде по всіх фразах.
  const groups = useMemo(
    () =>
      GROUPS.map((g) => ({
        ...g,
        words: g.words.filter((w) => (q ? [w.es, w.uk, w.say, g.title].some((t) => fold(t).includes(q)) : w.key)),
      })).filter((g) => g.words.length),
    [q],
  );

  return (
    <>
      <div className="sticky top-0 z-10 border-b border-line bg-paper pt-[env(safe-area-inset-top)]">
        <div className="mx-auto max-w-xl px-4 pt-5 pb-3">
          <h1 className="text-3xl font-bold">Шпаргалка</h1>
          <div className="relative mt-3">
            <Icon name="search" className="pointer-events-none absolute top-4 left-4 size-6 text-soft" />
            <input
              id="phrase-search"
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Пошук фрази"
              aria-label="Пошук фрази українською або іспанською"
              className="min-h-14 w-full rounded-2xl border-2 border-line bg-white pr-14 pl-13 text-lg placeholder:text-soft"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Очистити пошук" className="absolute top-0 right-0 grid size-14 place-items-center text-soft">
                <Icon name="close" />
              </button>
            )}
          </div>
        </div>
      </div>
      <Page>
        <VoiceNotice />
        {groups.length === 0 && <p className="py-8 text-center text-lg leading-snug text-soft">Нічого не знайшлося. Спробуйте коротше слово або іншу мову.</p>}
        {groups.map((g) => (
          <section key={g.title} className="mb-8">
            <h2 className="text-xl font-bold">
              <span aria-hidden="true">{g.icon} </span>
              {g.title}
            </h2>
            <ul className="mt-1 divide-y divide-line">
              {g.words.map((w) => (
                <Phrase key={w.id} w={w} />
              ))}
            </ul>
          </section>
        ))}
        <p className="rounded-2xl bg-cobalt-pale p-4 text-base leading-snug">Не чути звуку? Перевірте гучність і вимкніть беззвучний режим на iPhone.</p>
      </Page>
    </>
  );
}

function Phrase({ w }: { w: PhraseData }) {
  return (
    <li className="flex items-center gap-4 py-4">
      <div className="min-w-0 flex-1 leading-snug">
        <p className="text-lg font-semibold">{w.uk}</p>
        <p lang="es" className="mt-1 text-2xl leading-tight font-bold text-cobalt">
          {w.es}
        </p>
        <p className="say mt-1 text-base text-soft">[{w.say}]</p>
      </div>
      <Say big text={w.es} id={`phrase:${w.id}`} />
    </li>
  );
}
