"use client";

//
//  DemoCase.tsx
//  The case at the top of the Android page: the iOS page's tutorial case, with nothing printed in
//  it about what the Android app doesn't have (the Gallery, widgets, Control Center).
//

import * as React from "react";
import { Case3D, type CaseArt } from "../../_components/Case3D";
import { SoundToggle } from "../../_components/SoundToggle";
import { TUTORIAL } from "../../_components/art";

function Page({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="flex h-full flex-col bg-white p-[8cqw] text-black">
      <p className="text-[8.6cqw] font-bold leading-[1.05]">{title}</p>
      <ul className="mt-[3cqw] space-y-[2.2cqw] text-[4cqw] leading-[1.3]">
        {lines.map((line) => (
          <li key={line} className="flex gap-[2cqw]">
            <span className="mt-[1.1cqw] h-[2cqw] w-[2cqw] shrink-0 bg-[#FAD02E]" />
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}

const ART: CaseArt = {
  ...TUTORIAL,
  back: (
    <Page
      title="Your Collection"
      lines={["Add a case: its outside, its inside, then its booklet.", "Keep your score, your review and what you paid."]}
    />
  ),
  booklet: (
    <Page
      title="Controls"
      lines={["Drag to turn the case.", "Tap it to open or close it.", "Take the disc out and turn it over.", "Take the booklet out. Tap it to open it."]}
    />
  ),
  pages: [
    <Page key="2" title="Find It" lines={["Sort your shelf.", "Search by title."]} />,
    <Page key="3" title="Theme Music" lines={["Each case can have a theme.", "Hear a 30-second preview."]} />,
  ],
};

export function DemoCase() {
  const [open, setOpen] = React.useState(false);
  const [reading, setReading] = React.useState(false);

  return (
    <div>
      <Case3D
        plastic={{ color: "#0b0b0b" }}
        art={ART}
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
