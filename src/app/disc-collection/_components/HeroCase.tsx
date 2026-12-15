"use client";

//
//  HeroCase.tsx
//  The tutorial case every new collector gets in 1.4, swaying in the studio. Tap it
//  to open it; "Read the booklet" opens it and takes its manual out, the way the
//  printed cover says to.
//

import * as React from "react";
import { Case3D } from "./Case3D";
import { TUTORIAL } from "./art";
import { SoundToggle } from "./SoundToggle";

export function HeroCase() {
  const [open, setOpen] = React.useState(false);
  const [reading, setReading] = React.useState(false);

  return (
    <div>
      <Case3D
        plastic={{ color: "#0b0b0b" }}
        art={TUTORIAL}
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setReading(false);
        }}
        bookletOpen={reading}
        sway
        aspect="1 / 1"
      />
      <div className="-mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
        <button
          type="button"
          onClick={() => {
            if (reading) {
              setReading(false);
            } else if (open) {
              setReading(true);
            } else {
              // The lid first, then the booklet out of its clips.
              setOpen(true);
              window.setTimeout(() => setReading(true), 650);
            }
          }}
          className="dc-button dc-button-quiet !px-4 !py-2 !text-[12.5px]"
          aria-pressed={reading}
        >
          {reading ? "Put the booklet back" : "Read the booklet"}
        </button>
        <p className="dc-caps">Drag to turn · Tap to open</p>
        <SoundToggle />
      </div>
    </div>
  );
}
