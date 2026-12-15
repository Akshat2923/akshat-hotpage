"use client";

//
//  Case3D.tsx
//  A case in pure CSS 3D, built the way the app's `CaseMesh` is: a base (back cover
//  outside, tray inside), a lid hinged at the spine (front cover outside, the insert
//  inside), edges for the plastic, a disc with a label side and a data side, and, new
//  in 1.4, a booklet in the lid's clips that comes out and opens. Drag to turn it, tap
//  to open or close it.
//
//  It sizes itself from its own box, never from the window. The box gets its height
//  from CSS (an aspect ratio), so nothing moves when a phone's toolbar comes and goes
//  while you scroll.
//

import * as React from "react";
import { plasticVars, type Plastic } from "../_lib/plastic";
import { playSound } from "./sound";

export type { Plastic };

/** 2 px to the millimeter. Depth is drawn thicker than it is, so it reads. */
const PX = 2;
const DISC = 240; // 120 mm

export type CaseArt = {
  front?: React.ReactNode;
  back?: React.ReactNode;
  spine?: React.ReactNode;
  /** The booklet's cover, in the lid's clips; or the insert, if there's no booklet. */
  booklet?: React.ReactNode;
  /** The booklet's first spread, inside its cover. With these, the booklet comes out. */
  pages?: [React.ReactNode, React.ReactNode];
  /** The insert's inside, under the booklet once it's out. */
  inside?: React.ReactNode;
  label?: React.ReactNode;
};

export type DiscState = "in" | "label" | "data";

type Props = {
  plastic: Plastic;
  art: CaseArt;
  /** Width × height × depth, in millimeters. A PS5 case by default. */
  mm?: [number, number, number];
  /** Controlled when given; otherwise a tap opens and closes it. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disc?: DiscState;
  /** Out of the case and open, when the case is open and has pages. */
  bookletOpen?: boolean;
  pose?: "front" | "back";
  /** A slow turn back and forth until someone touches it. */
  sway?: boolean;
  /** Change it to spin the case once round, the Gallery's Twirl. */
  twirl?: number;
  /** Closer than the framing would have it, the Gallery's Close-up. */
  zoom?: number;
  /** Something stuck on the plastic over the front cover, like a shop's price tag. */
  sticker?: React.ReactNode;
  /** Just the plastic: no paper, no disc. Onboarding's empty case. */
  empty?: boolean;
  /** No sounds: for changes nobody asked for, like an animation playing on its own. */
  quiet?: boolean;
  /** The stage's shape. Its height comes from this, not from the window. */
  aspect?: string;
  className?: string;
};

export function Case3D({
  plastic,
  art,
  mm = [135, 170, 14],
  open: openProp,
  onOpenChange,
  disc: discProp = "in",
  bookletOpen: bookletProp = false,
  pose = "front",
  sway = false,
  twirl = 0,
  zoom = 1,
  sticker,
  empty = false,
  quiet = false,
  aspect = "4 / 5",
  className = "",
}: Props) {
  const W = mm[0] * PX;
  const H = mm[1] * PX;
  const T = Math.max(14, mm[2] * 1.6);
  const BW = W - 34;
  const BH = H - 38;
  const hasBooklet = !!art.pages && !empty;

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
  const booklet = open && hasBooklet && bookletProp;
  const disc: DiscState = open && !booklet ? discProp : "in";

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

  // The app's own sounds, on a change after the first render: the lid, the booklet,
  // or else the disc.
  const heard = React.useRef({ open, disc, booklet });
  React.useEffect(() => {
    const was = heard.current;
    heard.current = { open, disc, booklet };
    if (quiet) return;
    if (was.open !== open) playSound(open ? "case-open" : "case-close");
    else if (was.booklet !== booklet) {
      playSound(booklet ? "booklet-out" : "booklet-close");
      if (booklet) window.setTimeout(() => playSound("booklet-open"), 520);
      else window.setTimeout(() => playSound("booklet-in"), 560);
    } else if (was.disc === "in" && disc !== "in") playSound("disc-out");
    else if (was.disc !== "in" && disc === "in") playSound("disc-in");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, disc, booklet]);

  // A new pose or state starts from square again.
  React.useEffect(() => setDrag({ yaw: 0, pitch: 0 }), [pose, open, discProp, bookletProp, twirl]);

  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOwnOpen(next);
    onOpenChange?.(next);
  };

  // Framing: the whole open case, or the closed one with room to turn.
  let scale = 0;
  if (size) {
    const needW = open ? 2 * W + 56 : W + 90;
    const needH = H + (disc === "in" && !booklet ? 70 : 120);
    scale = Math.min(size.w / needW, size.h / needH, 1.35) * zoom;
  }

  const baseYaw = pose === "back" ? 164 : open ? -4 : -18;
  const basePitch = open ? (booklet ? -8 : -12) : -7;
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

  // The disc comes to you: up off the hub, toward the viewer, and over in your hand.
  const discTransform =
    disc === "in"
      ? `translateZ(${-T / 2 + 3}px)`
      : disc === "label"
        ? "translateZ(96px) translateY(-10px) rotateX(-8deg) rotateZ(-8deg)"
        : "translateZ(96px) translateY(-10px) rotateX(-8deg) rotateY(180deg) rotateZ(8deg)";

  // The booklet, in the lid's inside frame: out of its clips, over to the hinge so its
  // spread sits in the middle, toward the viewer, then open.
  const bookletTransform = booklet
    ? `translate3d(${W / 2 + BW / 2}px, -6px, 118px) rotateX(4deg)`
    : "translate3d(0, 0, 3px)";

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
            <div key={twirl} className={twirl ? "dc-twirl" : ""} style={{ transformStyle: "preserve-3d" }}>
              <div
                className="dc-case"
                style={{
                  ...plasticVars(plastic),
                  width: W,
                  height: H,
                  transform: `rotateX(${pitch}deg) rotateY(${yaw}deg) translateX(${open ? W / 2 : 0}px)`,
                  transition: ease(1000, "cubic-bezier(.25,.8,.25,1)"),
                }}
              >
                {/* Base: back cover outside, tray inside */}
                <div className="dc-face dc-shell" style={{ transform: `translateZ(${-T / 2}px) rotateY(180deg)` }}>
                  <div className="dc-paper" style={paper}>{art.back}</div>
                </div>
                <div className="dc-face dc-tray" style={{ transform: `translateZ(${-T / 2 + 1}px)` }}>
                  <div className="dc-hub" />
                </div>

                {/* Thickness */}
                <div className="dc-edge" style={{ width: T, height: H, left: -T / 2, transform: "rotateY(-90deg)" }}>
                  <div className="dc-spine-paper" style={paper}>{art.spine}</div>
                </div>
                <div
                  className="dc-edge"
                  style={{ width: T, height: H, left: W - T / 2, transform: "rotateY(90deg)", opacity: open ? 0 : 1 }}
                />
                <div
                  className="dc-edge"
                  style={{ width: W, height: T, top: -T / 2, transform: "rotateX(90deg)", opacity: open ? 0 : 1 }}
                />
                <div
                  className="dc-edge"
                  style={{ width: W, height: T, top: H - T / 2, transform: "rotateX(-90deg)", opacity: open ? 0 : 1 }}
                />

                {/* Disc */}
                <div
                  className="dc-disc"
                  style={{
                    width: DISC,
                    height: DISC,
                    left: (W - DISC) / 2,
                    top: (H - DISC) / 2,
                    transform: discTransform,
                    transition: dragging ? "opacity 400ms" : "transform 900ms cubic-bezier(.3,1.15,.4,1), opacity 400ms",
                    opacity: empty || W < DISC ? 0 : 1,
                  }}
                >
                  <div className="dc-disc-face dc-label">{art.label}</div>
                  <div className="dc-disc-face dc-data" />
                </div>

                {/* Lid: front cover outside, the insert inside, hinged at the spine */}
                <div
                  className="dc-lid"
                  style={{
                    transform: `translateZ(${T / 2}px) rotateY(${open ? -178 : 0}deg)`,
                    transition: ease(950, "cubic-bezier(.35,1.15,.4,1)"),
                  }}
                >
                  <div className="dc-face dc-shell">
                    <div className="dc-paper" style={paper}>{art.front}</div>
                    {!empty && sticker}
                  </div>
                  <div className="dc-face dc-shell" style={{ transform: "rotateY(180deg)" }}>
                    <div className="dc-paper" style={paper}>{hasBooklet ? art.inside : art.booklet}</div>
                  </div>

                  {/* The booklet, in its clips on the inside of the lid */}
                  {hasBooklet && (
                    <div className="dc-booklet-mount">
                      <div
                        className="dc-booklet"
                        style={{
                          width: BW,
                          height: BH,
                          left: (W - BW) / 2,
                          top: (H - BH) / 2,
                          transform: bookletTransform,
                          transition: dragging
                            ? "none"
                            : `transform 750ms cubic-bezier(.3,1.1,.4,1) ${booklet ? 0 : 520}ms`,
                        }}
                      >
                        <div className="dc-bpage">{art.pages![1]}</div>
                        <div
                          className="dc-leaf"
                          style={{
                            transform: `rotateY(${booklet ? -172 : 0}deg)`,
                            transition: dragging
                              ? "none"
                              : `transform 700ms cubic-bezier(.35,1.05,.4,1) ${booklet ? 520 : 0}ms`,
                          }}
                        >
                          <div className="dc-bpage dc-bpage-cover">{art.booklet}</div>
                          <div className="dc-bpage dc-bpage-back">{art.pages![0]}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
