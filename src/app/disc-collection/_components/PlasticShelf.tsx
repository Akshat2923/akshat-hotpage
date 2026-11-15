"use client";

//
//  PlasticShelf.tsx
//  Every case family the app knows, as spines on a shelf. Pull one out the way you do
//  in Stacks (hover, tap, or slide a finger along the row) and the empty case beside
//  it comes round in that plastic, the way onboarding's showcase does.
//

import * as React from "react";
import { Case3D } from "./Case3D";
import { WELCOME } from "./art";
import { GAME_CASES, MOVIE_CASES, type CaseFamily } from "../_lib/disc-data";

const ALL: (CaseFamily & { kind: "Game" | "Movie" })[] = [
  ...GAME_CASES.map((c) => ({ ...c, kind: "Game" as const })),
  ...MOVIE_CASES.map((c) => ({ ...c, kind: "Movie" as const })),
];

export function PlasticShelf() {
  const [pulled, setPulled] = React.useState(0);
  const sliding = React.useRef(false);
  const current = ALL[pulled];

  // Slide along the shelf: whichever spine is under the finger comes out.
  const pick = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-spine]");
    if (el) setPulled(Number(el.dataset.spine));
  };

  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-14">
      <div className="mx-auto w-full max-w-[380px]">
        <Case3D
          plastic={{ color: current.plastic, translucent: current.translucent, light: current.light }}
          art={WELCOME}
          empty
          sway
          aspect="1 / 1"
        />
        <p className="mt-1 text-center" aria-live="polite">
          <span className="text-[17px] font-semibold text-[var(--dc-text)]">{current.name}</span>
          <span className="dc-mono ml-2 text-[11px] tracking-[0.16em] text-[var(--dc-faint)]">
            {current.kind.toUpperCase()} · {current.translucent ? "TRANSLUCENT" : "SOLID"}
          </span>
        </p>
      </div>

      <div>
        <div
          className="dc-shelf flex items-end justify-center gap-[3px] px-1 sm:gap-1"
          style={{ touchAction: "pan-y" }}
          onPointerDown={(e) => {
            sliding.current = true;
            pick(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => sliding.current && e.pointerType !== "mouse" && pick(e.clientX, e.clientY)}
          onPointerUp={() => (sliding.current = false)}
          onPointerCancel={() => (sliding.current = false)}
          onPointerLeave={() => (sliding.current = false)}
        >
          {ALL.map((c, i) => (
            <button
              key={c.name}
              type="button"
              data-spine={i}
              aria-label={c.name}
              aria-pressed={i === pulled}
              onMouseEnter={() => setPulled(i)}
              onFocus={() => setPulled(i)}
              className={`dc-shelf-spine ${c.light ? "dc-shelf-pale" : ""}`}
              style={
                {
                  "--c": c.plastic,
                  "--h": `${(c.height / 190) * 100}%`,
                  "--edge": c.light ? "rgba(0,0,0,.18)" : "rgba(255,255,255,.14)",
                } as React.CSSProperties
              }
            >
              <span className={`dc-shelf-paper ${c.translucent ? "" : "dc-shelf-paper-solid"}`}>
                <span>{c.name}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="dc-plank" />
        <p className="dc-mono mt-4 text-center text-[11px] tracking-[0.18em] text-[var(--dc-faint)]">
          {GAME_CASES.length} GAME CASES · {MOVIE_CASES.length} MOVIE FORMATS · PULL ONE OUT
        </p>
      </div>
    </div>
  );
}
