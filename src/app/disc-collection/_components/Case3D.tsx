"use client";

//
//  Case3D.tsx
//  A game case in pure CSS 3D, built the way the app's `CaseMesh` is: a base (back
//  cover outside, tray inside), a lid hinged at the spine (front cover outside,
//  booklet inside), edges for the plastic, and a disc with a label side and a data
//  side. Drag to turn it, tap to open or close it.
//
//  It sizes itself from its own box, never from the window. The box gets its height
//  from CSS (an aspect ratio), so nothing moves when a phone's toolbar comes and goes
//  while you scroll.
//

import * as React from "react";
import { plasticVars, type Plastic } from "../_lib/plastic";
import { playSound } from "./sound";

export type { Plastic };

// A game case, 135 × 170 mm, at 2 px/mm. Thicker than its 14 mm so it reads.
export const CASE_W = 272;
export const CASE_H = 342;
export const CASE_T = 22;
const DISC = 240; // 120 mm


export type CaseArt = {
  front?: React.ReactNode;
  back?: React.ReactNode;
  spine?: React.ReactNode;
  booklet?: React.ReactNode;
  label?: React.ReactNode;
};

export type DiscState = "in" | "label" | "data";

type Props = {
  plastic: Plastic;
  art: CaseArt;
  /** Controlled when given; otherwise a tap opens and closes it. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disc?: DiscState;
  pose?: "front" | "back";
  /** A slow turn back and forth until someone touches it. */
  sway?: boolean;
  /** Something stuck on the plastic over the front cover, like a shop's price tag. */
  sticker?: React.ReactNode;
  /** Just the plastic: no paper, no disc. Onboarding's empty case. */
  empty?: boolean;
  /** The stage's shape. Its height comes from this, not from the window. */
  aspect?: string;
  className?: string;
};

export function Case3D({
  plastic,
  art,
  open: openProp,
  onOpenChange,
  disc: discProp = "in",
  pose = "front",
  sway = false,
  sticker,
  empty = false,
  aspect = "4 / 5",
  className = "",
}: Props) {
  const stage = React.useRef<HTMLDivElement>(null);
  const [size, setSize] = React.useState<{ w: number; h: number } | null>(null);
  const [ownOpen, setOwnOpen] = React.useState(false);
  const [drag, setDrag] = React.useState({ yaw: 0, pitch: 0 });
  const [dragging, setDragging] = React.useState(false);
  const [touched, setTouched] = React.useState(false);
  const last = React.useRef<{ x: number; y: number; touch: boolean } | null>(null);
  const moved = React.useRef(0);

  const open = openProp ?? ownOpen;
  const paper = { opacity: empty ? 0 : 1 };
  const disc: DiscState = open ? discProp : "in";

  // Only a real change of the box's size changes the framing. The first measurement
  // lands without a transition, so the case doesn't grow in from nothing.
  const [settled, setSettled] = React.useState(false);
  React.useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let raf = 0;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize((s) => (s && Math.abs(s.w - width) < 1 && Math.abs(s.h - height) < 1 ? s : { w: width, h: height }));
      if (!raf) raf = requestAnimationFrame(() => setSettled(true));
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // The app's own sounds, on a change after the first render: the lid, or else the disc.
  const heard = React.useRef({ open, disc });
  React.useEffect(() => {
    const was = heard.current;
    heard.current = { open, disc };
    if (was.open !== open) playSound(open ? "case-open" : "case-close");
    else if (was.disc === "in" && disc !== "in") playSound("disc-out");
    else if (was.disc !== "in" && disc === "in") playSound("disc-in");
  }, [open, disc]);

  // A new pose or state starts from square again.
  React.useEffect(() => setDrag({ yaw: 0, pitch: 0 }), [pose, open, discProp]);

  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOwnOpen(next);
    onOpenChange?.(next);
  };

  // Framing: the whole open case, or the closed one with room to turn.
  let scale = 0;
  if (size) {
    const needW = open ? 2 * CASE_W + 56 : CASE_W + 90;
    const needH = CASE_H + (disc === "in" ? 70 : 110);
    scale = Math.min(size.w / needW, size.h / needH, 1.35);
  }

  const baseYaw = pose === "back" ? 164 : open ? -4 : -18;
  const basePitch = open ? -12 : -7;
  const yaw = baseYaw + drag.yaw;
  const pitch = Math.max(-40, Math.min(30, basePitch + drag.pitch));

  // On touch only sideways drags turn it, so the page still scrolls under a finger.
  const onPointerDown = (e: React.PointerEvent) => {
    last.current = { x: e.clientX, y: e.clientY, touch: e.pointerType !== "mouse" };
    moved.current = 0;
    setDragging(true);
    setTouched(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    // The softbox's glint slides across the plastic, and the disc's rainbow turns,
    // with the pointer. Written straight to CSS, so it never re-renders the case.
    const el = stage.current;
    if (el) {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--gx", ((e.clientX - r.left) / r.width).toFixed(3));
      el.style.setProperty("--gy", ((e.clientY - r.top) / r.height).toFixed(3));
    }
    const from = last.current;
    if (!from) return;
    const dx = e.clientX - from.x;
    const dy = e.clientY - from.y;
    moved.current += Math.abs(dx) + Math.abs(dy);
    last.current = { ...from, x: e.clientX, y: e.clientY };
    setDrag((d) => ({ yaw: d.yaw + dx * 0.5, pitch: from.touch ? d.pitch : d.pitch - dy * 0.3 }));
  };
  const onPointerUp = () => {
    if (last.current && moved.current < 6) setOpen(!open);
    last.current = null;
    setDragging(false);
  };

  const ease = (ms: number, curve = "cubic-bezier(.2,.8,.2,1)") =>
    dragging ? "none" : `transform ${ms}ms ${curve}`;

  const discTransform =
    disc === "in"
      ? `translateZ(${-CASE_T / 2 + 3}px)`
      : disc === "label"
        ? "translateZ(84px) translateY(-14px) rotateX(-10deg)"
        : "translateZ(84px) translateY(-14px) rotateX(-10deg) rotateY(180deg)";

  return (
    <div
      ref={stage}
      className={`dc-stage relative w-full cursor-grab select-none active:cursor-grabbing ${className}`}
      style={{ aspectRatio: aspect, touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      aria-hidden
    >
      <div className="dc-floor" style={{ opacity: size ? 1 : 0 }} />
      <div
        className="absolute inset-0 flex items-center justify-center transition-opacity duration-700"
        style={{ opacity: size ? 1 : 0 }}
      >
        <div
          className="dc-rig"
          style={{
            transform: `scale3d(${scale}, ${scale}, ${scale})`,
            transition: settled ? "transform 800ms cubic-bezier(.2,.8,.2,1)" : "none",
          }}
        >
          <div className={sway && !touched ? "dc-sway" : ""} style={{ transformStyle: "preserve-3d" }}>
            <div
              className="dc-case"
              style={{
                ...plasticVars(plastic),
                width: CASE_W,
                height: CASE_H,
                transform: `rotateX(${pitch}deg) rotateY(${yaw}deg) translateX(${open ? CASE_W / 2 : 0}px)`,
                transition: ease(1000, "cubic-bezier(.25,.8,.25,1)"),
              }}
            >
              {/* Base: back cover outside, tray inside */}
              <div className="dc-face dc-shell" style={{ transform: `translateZ(${-CASE_T / 2}px) rotateY(180deg)` }}>
                <div className="dc-paper" style={paper}>{art.back}</div>
              </div>
              <div className="dc-face dc-tray" style={{ transform: `translateZ(${-CASE_T / 2 + 1}px)` }}>
                <div className="dc-hub" />
              </div>

              {/* Thickness */}
              <div
                className="dc-edge"
                style={{ width: CASE_T, height: CASE_H, left: -CASE_T / 2, transform: "rotateY(-90deg)" }}
              >
                <div className="dc-spine-paper" style={paper}>{art.spine}</div>
              </div>
              <div
                className="dc-edge"
                style={{
                  width: CASE_T,
                  height: CASE_H,
                  left: CASE_W - CASE_T / 2,
                  transform: "rotateY(90deg)",
                  opacity: open ? 0 : 1,
                }}
              />
              <div
                className="dc-edge"
                style={{ width: CASE_W, height: CASE_T, top: -CASE_T / 2, transform: "rotateX(90deg)", opacity: open ? 0 : 1 }}
              />
              <div
                className="dc-edge"
                style={{
                  width: CASE_W,
                  height: CASE_T,
                  top: CASE_H - CASE_T / 2,
                  transform: "rotateX(-90deg)",
                  opacity: open ? 0 : 1,
                }}
              />

              {/* Disc */}
              <div
                className="dc-disc"
                style={{
                  width: DISC,
                  height: DISC,
                  left: (CASE_W - DISC) / 2,
                  top: (CASE_H - DISC) / 2,
                  transform: discTransform,
                  transition: dragging
                    ? "opacity 400ms"
                    : "transform 850ms cubic-bezier(.3,1.2,.4,1), opacity 400ms",
                  opacity: empty ? 0 : 1,
                }}
              >
                <div className="dc-disc-face dc-label">{art.label}</div>
                <div className="dc-disc-face dc-data" />
              </div>

              {/* Lid: front cover outside, booklet inside, hinged at the spine */}
              <div
                className="dc-lid"
                style={{
                  transform: `translateZ(${CASE_T / 2}px) rotateY(${open ? -178 : 0}deg)`,
                  transition: ease(950, "cubic-bezier(.35,1.15,.4,1)"),
                }}
              >
                <div className="dc-face dc-shell">
                  <div className="dc-paper" style={paper}>{art.front}</div>
                  {!empty && sticker}
                </div>
                <div className="dc-face dc-shell" style={{ transform: "rotateY(180deg)" }}>
                  <div className="dc-paper" style={paper}>{art.booklet}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
