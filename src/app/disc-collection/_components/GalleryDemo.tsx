"use client";

//
//  GalleryDemo.tsx
//  One post from the Gallery, live: heart it or check it, and see what the app shows
//  instead of a number, and what the person who posted it gets.
//

import * as React from "react";
import { plasticVars } from "../_lib/plastic";
import { coverFor } from "./art";

type Mark = "want" | "own" | null;

function names(list: string[]) {
  if (list.length <= 1) return list.join("");
  return `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
}

function Heart({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.8}>
      <path
        strokeLinejoin="round"
        d="M12 20.3s-7.6-4.5-9.3-9.2C1.6 8 3.6 4.6 7.1 4.6c2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.5 0 5.5 3.4 4.4 6.5-1.7 4.7-9.3 9.2-9.3 9.2z"
      />
    </svg>
  );
}

function Check({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <circle cx="12" cy="12" r="9.2" fill={filled ? "currentColor" : "none"} />
      <path
        d="M7.8 12.3l2.8 2.8 5.6-5.8"
        stroke={filled ? "var(--dc-raise)" : "currentColor"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GalleryDemo() {
  const [mark, setMark] = React.useState<Mark>(null);
  const [spoiler, setSpoiler] = React.useState(false);

  const wanted = [...(mark === "want" ? ["you"] : []), "#tapedeck", "Collector #2203"];
  const owned = [...(mark === "own" ? ["you"] : []), "#nightowl"];

  return (
    <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:gap-12">
      {/* The post */}
      <article className="dc-card mx-auto w-full max-w-[420px] overflow-hidden rounded-[28px]">
        <header className="flex items-baseline justify-between px-5 pb-3 pt-4">
          <p className="text-[15px] font-semibold">#shelfwalker</p>
          <p className="dc-mono text-[10px] tracking-[0.16em] text-[var(--dc-faint)]">COLLECTOR #4821</p>
        </header>

        <div className="dc-tile-stage px-10 py-8 sm:px-14">
          <div className="dc-tile mx-auto" style={plasticVars({ color: "#107C10", translucent: true })}>
            <div className="dc-tile-paper">{coverFor("XBOX SERIES X|S")}</div>
          </div>
        </div>

        <div className="space-y-3 px-5 pb-5 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[19px] font-bold tracking-[-0.01em]">Your Copy</p>
              <p className="dc-mono mt-0.5 text-[10.5px] tracking-[0.14em] text-[var(--dc-faint)]">
                XBOX SERIES X|S · CASE #14
              </p>
            </div>
            <p className="shrink-0 text-[19px] font-bold tabular-nums">
              9<span className="text-[13px] font-medium text-[var(--dc-faint)]">/10</span>
            </p>
          </div>

          <p className="text-[14.5px] leading-relaxed text-[var(--dc-muted)]">
            Three years to find this edition with the booklet still in it. And the ending{" "}
            <button
              type="button"
              onClick={() => setSpoiler(true)}
              className={`dc-spoiler ${spoiler ? "is-shown" : ""}`}
              aria-label={spoiler ? undefined : "Spoiler. Tap to show"}
            >
              made the whole hunt worth it
            </button>
            .
          </p>

          <div className="flex items-center gap-1 pt-1">
            <button
              type="button"
              onClick={() => setMark((m) => (m === "want" ? null : "want"))}
              aria-pressed={mark === "want"}
              aria-label="Want it"
              className={`dc-react ${mark === "want" ? "text-[#ff375f]" : ""}`}
            >
              <Heart filled={mark === "want"} />
            </button>
            <button
              type="button"
              onClick={() => setMark((m) => (m === "own" ? null : "own"))}
              aria-pressed={mark === "own"}
              aria-label="Own it"
              className={`dc-react ${mark === "own" ? "text-[#30d158]" : ""}`}
            >
              <Check filled={mark === "own"} />
            </button>
            <p key={mark ?? "none"} className="dc-swap ml-2 text-[13px] text-[var(--dc-faint)]">
              {mark === "want" ? "On your wish list" : mark === "own" ? "In your collection, ready to capture" : ""}
            </p>
          </div>

          <div className="space-y-1 border-t border-[var(--dc-line)] pt-3 text-[13px] text-[var(--dc-muted)]">
            <p>
              <span className="text-[var(--dc-faint)]">Wanted by </span>
              {names(wanted)}
            </p>
            <p>
              <span className="text-[var(--dc-faint)]">Owned by </span>
              {names(owned)}
            </p>
          </div>
        </div>
      </article>

      {/* What they get */}
      <div className="flex flex-col gap-5 md:pt-6">
        <p className="dc-mono text-[11px] tracking-[0.2em] text-[var(--dc-faint)]">
          {mark === "want" ? "WHAT #SHELFWALKER GETS" : "HEART IT TO SEE WHAT THEY GET"}
        </p>
        <div className={`dc-notice ${mark === "want" ? "is-shown" : ""}`} aria-live="polite">
          <div className="flex items-center justify-between">
            <p className="dc-mono text-[10px] tracking-[0.16em] text-[var(--dc-faint)]">DISC COLLECTION</p>
            <p className="text-[11px] text-[var(--dc-faint)]">now</p>
          </div>
          <p className="mt-1.5 text-[15px] font-semibold">Someone wants one of your cases 💛</p>
          <p className="text-[13.5px] text-[var(--dc-muted)]">It&apos;s on their wish list now.</p>
        </div>
        <p className="max-w-sm text-[15px] leading-relaxed text-[var(--dc-muted)]">
          A heart here doesn&apos;t mean &ldquo;nice post.&rdquo; It means &ldquo;I want this
          game.&rdquo; It goes on your wish list, a checklist for your next trip to the store.
          Own it already? Check it, and it waits in your collection with its name and platform
          filled in.
        </p>
      </div>
    </div>
  );
}
