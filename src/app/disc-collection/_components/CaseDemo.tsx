"use client";

//
//  CaseDemo.tsx
//  "Pick it up": the case and the moves the app gives it, one button each. Choose its
//  plastic, or put your own cover on it: a photo you pick stays in this browser and
//  goes straight onto the sleeve, the way your capture does in the app.
//

import * as React from "react";
import { Case3D, type DiscState } from "./Case3D";
import { PriceSticker, YOUR_COPY, coverFor } from "./art";
import { SoundToggle } from "./SoundToggle";
import type { Plastic } from "../_lib/plastic";

type Step = {
  label: string;
  open: boolean;
  disc: DiscState;
  pose: "front" | "back";
  line: string;
};

const STEPS: Step[] = [
  { label: "Front", open: false, disc: "in", pose: "front", line: "Your edition, your scuffs, the shop's price tag." },
  { label: "Back", open: false, disc: "in", pose: "back", line: "Turn it over to read the back." },
  { label: "Open", open: true, disc: "in", pose: "front", line: "Open it for the inside art and the booklet." },
  { label: "Disc", open: true, disc: "label", pose: "front", line: "Lift the disc out of the tray." },
  { label: "Flip", open: true, disc: "data", pose: "front", line: "Flip it, and the shiny side throws a rainbow." },
];

/** Disc cases only: a Switch case holds a card, and this one has a disc to lift. */
const PLASTICS: (Plastic & { name: string; banner: string })[] = [
  { name: "PlayStation 5", banner: "PS5", color: "#2980FF", translucent: true },
  { name: "Xbox Series X|S", banner: "XBOX SERIES X|S", color: "#107C10", translucent: true },
  { name: "Wii U", banner: "WII U", color: "#1DACD6" },
  { name: "Wii", banner: "WII", color: "#EDEDED", light: true },
  { name: "Blu-ray", banner: "BLU-RAY", color: "#4D9EFF", translucent: true },
  { name: "DVD", banner: "DVD", color: "#0B0B0B" },
];

export function CaseDemo() {
  const [index, setIndex] = React.useState(0);
  const [plastic, setPlastic] = React.useState(0);
  const [cover, setCover] = React.useState<string | null>(null);
  const input = React.useRef<HTMLInputElement>(null);
  const step = STEPS[index];
  const p = PLASTICS[plastic];

  // A picked photo is an object URL in this tab, never uploaded; let it go when replaced.
  React.useEffect(() => () => {
    if (cover) URL.revokeObjectURL(cover);
  }, [cover]);

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !file.type.startsWith("image/")) return;
    setCover(URL.createObjectURL(file));
    setIndex(0);
  };

  const art = {
    ...YOUR_COPY,
    front: cover ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={cover} alt="" className="h-full w-full object-cover" draggable={false} />
    ) : (
      coverFor(p.banner)
    ),
  };

  return (
    <div className="flex flex-col items-center">
      <Case3D
        plastic={p}
        art={art}
        open={step.open}
        onOpenChange={(open) => setIndex(open ? 2 : 0)}
        disc={step.disc}
        pose={step.pose}
        sticker={cover ? undefined : <PriceSticker />}
        aspect="5 / 4"
        className="max-w-[760px]"
      />

      <div
        role="group"
        aria-label="Show the case"
        className="dc-segments mt-2 flex max-w-full gap-1 overflow-x-auto rounded-full p-1"
      >
        {STEPS.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setIndex(i)}
            aria-pressed={i === index}
            className="dc-segment shrink-0 rounded-full px-4 py-2 text-[14px] font-medium sm:px-5"
          >
            {s.label}
          </button>
        ))}
      </div>
      <p key={index} className="dc-swap mt-4 min-h-[1.6em] text-center text-[15px] text-[var(--dc-muted)]" aria-live="polite">
        {step.line}
      </p>

      <div className="mt-8 flex w-full max-w-[640px] flex-col items-center gap-6 border-t border-[var(--dc-line)] pt-8 sm:flex-row sm:justify-between">
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <p className="dc-mono text-[10.5px] tracking-[0.2em] text-[var(--dc-faint)]">
            PLASTIC · <span className="text-[var(--dc-text)]">{p.name.toUpperCase()}</span>
          </p>
          <div role="group" aria-label="Plastic" className="flex gap-2.5">
            {PLASTICS.map((option, i) => (
              <button
                key={option.name}
                type="button"
                aria-label={option.name}
                aria-pressed={i === plastic}
                onClick={() => setPlastic(i)}
                className="dc-swatch"
                style={
                  {
                    "--c": option.translucent
                      ? `linear-gradient(135deg, ${option.color}, ${option.color}99)`
                      : option.color,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 sm:items-end">
          <input ref={input} type="file" accept="image/*" className="sr-only" tabIndex={-1} onChange={onPick} />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => input.current?.click()}
              className="rounded-full bg-[var(--dc-text)] px-5 py-2.5 text-[14px] font-semibold text-[var(--dc-bg)] transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              {cover ? "Try another cover" : "Put your cover on it"}
            </button>
            {cover && (
              <button type="button" onClick={() => setCover(null)} className="dc-quiet">
                RESET
              </button>
            )}
          </div>
          <p className="text-center text-[12.5px] text-[var(--dc-faint)] sm:text-right">
            A photo of a front cover. It stays in your browser.
          </p>
        </div>
      </div>

      <div className="mt-6">
        <SoundToggle />
      </div>
    </div>
  );
}
