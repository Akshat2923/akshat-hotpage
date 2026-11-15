"use client";

import { useSound } from "./sound";

/** Sound on or off for the cases, remembered for next time. */
export function SoundToggle() {
  const [on, setOn] = useSound();
  return (
    <button
      type="button"
      onClick={() => setOn(!on)}
      aria-pressed={on}
      className="dc-quiet inline-flex items-center gap-2"
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none" />
        {on ? (
          <path strokeLinecap="round" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" />
        ) : (
          <path strokeLinecap="round" d="M16 9.5l5 5M21 9.5l-5 5" />
        )}
      </svg>
      {on ? "SOUND ON" : "SOUND OFF"}
    </button>
  );
}
