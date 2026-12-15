"use client";

//
//  sound.ts
//  The app's own recorded sounds (`Sounds/*.caf`, converted to AAC): the case opening
//  and closing, the disc coming out of the hub and going back, the booklet
//  sliding out of its clips and opening. Played through Web
//  Audio, so they land on the tap rather than a beat after it, as `<audio>` does on
//  iPhone. Nothing loads or plays until someone touches a case.
//

import { useSyncExternalStore } from "react";

export type SoundName =
  | "case-open" | "case-close" | "disc-out" | "disc-in"
  | "booklet-out" | "booklet-in" | "booklet-open" | "booklet-close";

const NAMES: SoundName[] = [
  "case-open", "case-close", "disc-out", "disc-in",
  "booklet-out", "booklet-in", "booklet-open", "booklet-close",
];
const KEY = "dc-sound";

let ctx: AudioContext | null = null;
let loading: Promise<void> | null = null;
const buffers = new Map<SoundName, AudioBuffer>();
const listeners = new Set<() => void>();

let on = true;
try {
  if (typeof window !== "undefined" && window.localStorage.getItem(KEY) === "off") on = false;
} catch {
  // Storage can be blocked; sound just starts on.
}

function load(context: AudioContext) {
  loading ??= Promise.all(
    NAMES.map(async (name) => {
      try {
        const res = await fetch(`/disc-collection/sounds/${name}.m4a`);
        buffers.set(name, await context.decodeAudioData(await res.arrayBuffer()));
      } catch {
        // A sound that won't load is a case that opens quietly.
      }
    }),
  ).then(() => undefined);
  return loading;
}

export function playSound(name: SoundName) {
  if (!on || typeof window === "undefined") return;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx ??= new AC();
  const context = ctx;
  if (context.state === "suspended") void context.resume();
  void load(context).then(() => {
    const buffer = buffers.get(name);
    if (!buffer) return;
    const source = context.createBufferSource();
    const gain = context.createGain();
    gain.gain.value = 0.8;
    source.buffer = buffer;
    source.connect(gain).connect(context.destination);
    source.start();
  });
}

function setSoundOn(next: boolean) {
  on = next;
  try {
    window.localStorage.setItem(KEY, next ? "on" : "off");
  } catch {
    // Remembered for this visit only.
  }
  listeners.forEach((l) => l());
}

export function useSound(): [boolean, (next: boolean) => void] {
  const value = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => on,
    () => true,
  );
  return [value, setSoundOn];
}
