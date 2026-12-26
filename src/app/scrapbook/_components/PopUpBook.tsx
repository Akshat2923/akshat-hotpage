"use client";

//
//  PopUpBook.tsx
//  The page is a pop-up book. Scrolling opens it, turns its pages and shuts it again, and
//  real screenshots of the app stand up out of the fold as it goes. It's bound like the first
//  book in the app: red cloth, a night-blue spine, gold foil and gilt edges.
//
//  Everything follows one number, how many turns in it is, so it can be left half open, run
//  backwards, or stepped with the buttons. `fold.ts` has the geometry. Only transforms and
//  opacity change as it moves.
//

import * as React from "react";
import Image from "next/image";
import icon from "@/assets/scrapbook/icon.png";
import { END, LEDE, SPREADS, TITLE, type Card } from "../_lib/scrapbook-data";
import { along, clamp, mix, place, screensFor, scrollLength, smooth, stand, turnsAt, type Panel, type Vec } from "../_lib/fold";
import { StoreLink } from "./StoreLink";

const TURNS = SPREADS.length + 1;

type Size = {
  width: number;
  height: number;
  depth: number;
  portrait: boolean;
  stageWidth: number;
  stageHeight: number;
  /** How far up an open book and its words go, so they sit in the middle of a tall phone. */
  raise: number;
};

/** What's kept clear under an open book, for the words and the buttons. */
const foot = (portrait: boolean) => (portrait ? 176 : 168);
/** The eye: how far off, in page widths, and how far down the stage. */
const EYE = 4.6;
const EYE_LINE = 0.42;

function measure(stage: HTMLElement): Size {
  const stageWidth = stage.clientWidth;
  const stageHeight = stage.clientHeight;
  const portrait = stageWidth < 768 && stageHeight > stageWidth;
  // Taller pages on a phone held upright, where there's height to spare and no width.
  const shape = portrait ? 1.55 : 1.2;
  // Room for the bar at the top, and the words and buttons at the bottom. An open book with a
  // pop-up standing in it is about a fifth taller on screen than its page is.
  const room = (stageHeight - 76 - foot(portrait)) / 1.2;
  const width = Math.max(110, Math.min(stageWidth * (portrait ? 0.425 : 0.36), 500, room / shape));
  const height = width * shape;
  // The site's bar is two rows deep on a phone.
  const raise = portrait ? Math.max(0, (stageHeight - 120 - foot(portrait) - height * 1.25) / 2) : 0;
  return { width, height, depth: width * 0.075, portrait, stageWidth, stageHeight, raise };
}

type Piece = Panel & { total: number; pad: number; corner: number };

/** A card as its panels: two if it stands across the fold, one if it's clear of it. */
function panels(card: Card, size: Size): Piece[] {
  const pad = size.width * 0.018;
  const shape = card.image.height / card.image.width;
  const inner = card.width ? card.width * size.width - pad * 2 : (card.height! * size.height - pad * 2) / shape;
  const total = inner + pad * 2;
  const height = inner * shape + pad * 2;
  const middle = (card.across ?? 0) * size.width;
  const from = middle - total / 2;
  const to = middle + total / 2;
  const shared = { total, height, pad, corner: card.corner * inner, foot: card.foot * size.height };
  if (from >= 0) return [{ ...shared, side: "right", gap: from, width: total }];
  if (to <= 0) return [{ ...shared, side: "left", gap: -to, width: total }];
  return [
    { ...shared, side: "left", gap: 0, width: -from },
    { ...shared, side: "right", gap: 0, width: to },
  ];
}

const Chevron = ({ back = false }: { back?: boolean }) => (
  <svg viewBox="0 0 8 13" className="h-[13px] w-2" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
    <path d={back ? "M6.5 1.5l-5 5 5 5" : "M1.5 1.5l5 5-5 5"} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** What's printed on one side of a spread. */
const Page = ({ spread, side }: { spread: number; side: "left" | "right" }) => (
  <div className={`pb-page pb-page-${side}`}>
    <span>{SPREADS[spread].words[side === "left" ? 0 : 1]}</span>
    <i className="pb-shade" />
  </div>
);

export function PopUpBook() {
  const section = React.useRef<HTMLElement>(null);
  const stage = React.useRef<HTMLDivElement>(null);
  const world = React.useRef<HTMLDivElement>(null);
  const [size, setSize] = React.useState<Size | null>(null);
  const [stop, setStop] = React.useState(0);

  // Measured before the first paint that has the book in it.
  React.useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const read = () =>
      setSize((old) => {
        const next = measure(el);
        return old && old.stageWidth === next.stageWidth && old.stageHeight === next.stageHeight ? old : next;
      });
    read();
    const watcher = new ResizeObserver(read);
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  React.useEffect(() => {
    const root = section.current;
    const table = world.current;
    if (!size || !root || !table) return;

    const all = (name: string) => Array.from(table.querySelectorAll<HTMLElement>(`[data-${name}]`));
    const leaves = all("leaf");
    const spreads = SPREADS.map((_, i) => all("spread").filter((el) => el.dataset.spread === String(i)));
    const pieces = SPREADS.map((spread) => spread.cards.flatMap((card) => panels(card, size)));
    const spine = all("spine")[0];
    const ground = all("ground")[0];
    const blocks = Array.from(root.querySelectorAll<HTMLElement>("[data-block]"));
    const skies = Array.from(root.querySelectorAll<HTMLElement>("[data-sky]"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = window.matchMedia("(hover: hover)").matches;

    const { width: W, height: H, depth: D, portrait, stageWidth, stageHeight, raise } = size;
    const lip = W * 0.02;

    const pose = (turns: number, lean: [number, number]) => {
      const angle = (leaf: number) => 180 * smooth(turns - leaf);
      const opened = smooth(angle(0) / 180);
      const closed = smooth(angle(TURNS - 1) / 180);
      const shut = 1 - opened + closed;

      // The camera: over a shut cover to read it, and lower for an open spread.
      const tilt = mix(portrait ? 47 : 52, portrait ? 26 : 30, shut) + lean[1] * 3;
      const cos = Math.cos((tilt * Math.PI) / 180);
      // On a phone, as big as fits under the words.
      const shutZoom = portrait ? clamp((stageHeight - 500) / (H * 0.98), 0.7, 1.25) : 1.12;
      const zoom = mix(1, shutZoom, shut);
      const aside = portrait ? 0 : Math.min(stageWidth * 0.19, 330);
      const shutX = aside - (W / 2) * zoom;
      const x = shutX * (1 - opened) - shutX * closed;
      // Where its middle goes for its near edge to be drawn there, which perspective brings closer.
      const eye = W * EYE;
      const near = ((H / 2) * zoom * Math.sin((tilt * Math.PI) / 180)) / eye;
      const standOn = (edge: number) => {
        const line = stageHeight * EYE_LINE;
        return line + (edge - line) * (1 - near) - (H / 2) * cos * zoom;
      };
      const openY = standOn(stageHeight - foot(portrait) - raise - D * 0.8);
      const shutY = portrait ? standOn(stageHeight - 100) : stageHeight * 0.5 + 4;
      const y = mix(openY, shutY, shut);
      const turn = -7 * (1 - opened) + 7 * closed + lean[0] * -4;
      table.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${zoom}) rotateX(${tilt}deg) rotateZ(${turn}deg) translate3d(0, ${-H / 2}px, 0)`;

      leaves.forEach((el, i) => {
        const degrees = angle(i);
        const isCover = i === 0 || i === TURNS - 1;
        // Of the pages lying still, only the top one on each side shows.
        const shows = isCover || (i >= Math.floor(turns) - 1 && i <= Math.floor(turns) + 1);
        el.style.visibility = shows ? "visible" : "hidden";
        if (!shows) return;
        // Each pile's in order: the first page is on top on the right, and the last on the left.
        const lift = isCover ? 0 : 0.4 * mix(TURNS - i, i, degrees / 180);
        el.style.transform = `translate3d(0, 0, ${lift}px) rotateY(${-degrees}deg)`;
        el.style.setProperty("--turned", String(Math.sin((degrees * Math.PI) / 180).toFixed(3)));
      });

      pieces.forEach((list, i) => {
        const left = angle(i);
        const right = angle(i + 1);
        const shows = left - right > 1.5;
        list.forEach((piece, j) => {
          const [panel, shadow] = [spreads[i][j * 2 + 1], spreads[i][j * 2]];
          panel.style.visibility = shadow.style.visibility = shows ? "visible" : "hidden";
          if (!shows) return;
          const at = stand(piece, left, right);
          panel.style.transform = at.panel;
          panel.style.setProperty("--dim", ((1 - at.open) * 0.4 + (piece.side === "left" ? 0.07 : 0)).toFixed(3));
          shadow.style.transform = at.shadow;
          shadow.style.opacity = (at.open * 0.42).toFixed(3);
        });
      });

      // The spine bends to stay joined to both boards.
      const first = along(angle(0));
      const last = along(angle(TURNS - 1));
      const a: Vec = [-first[2] * D, -lip, first[0] * D];
      const b: Vec = [last[2] * D, -lip, -last[0] * D];
      const wide = 2 * D;
      spine.style.transform = place(a, [(b[0] - a[0]) / wide, 0, (b[2] - a[2]) / wide], [0, 1, 0]);

      const middle = (W / 2) * (closed - (1 - opened)) * -1;
      ground.style.transform = `translate3d(${middle}px, 0, ${-D - 1}px) scaleX(${mix(1, 0.52, shut)})`;

      blocks.forEach((el, i) => {
        const shows = clamp(1.15 - Math.abs(turns - i) * 3);
        el.style.opacity = shows.toFixed(3);
        el.style.pointerEvents = shows > 0.5 ? "auto" : "none";
      });
      skies.forEach((el, i) => {
        // Each fades in over the one before, so the screen's never see-through between them.
        el.style.opacity = i === 0 ? "1" : smooth(turns - i + 1).toFixed(3);
      });
    };

    let frame = 0;
    let before = 0;
    let shown = -1;
    let leanAt: [number, number] = [0, 0];
    let leanTo: [number, number] = [0, 0];

    const wanted = () => {
      const run = root.offsetHeight - stageHeight;
      const screens = (clamp(-root.getBoundingClientRect().top / run) * run) / stageHeight;
      const turns = turnsAt(screens, TURNS);
      // With Reduce Motion the book's only ever at rest: it changes from one spread to the next.
      return still.matches ? Math.round(turns) : turns;
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - before) / 1000 || 0.016);
      before = now;
      const target = wanted();
      const gap = target - shown;
      shown = shown < 0 || still.matches || Math.abs(gap) < 0.0004 ? target : shown + gap * (1 - Math.exp(-dt / 0.085));
      const ease = 1 - Math.exp(-dt / 0.16);
      leanAt = [leanAt[0] + (leanTo[0] - leanAt[0]) * ease, leanAt[1] + (leanTo[1] - leanAt[1]) * ease];
      pose(shown, still.matches ? [0, 0] : leanAt);
      setStop(Math.round(shown));
      const leaning = Math.abs(leanTo[0] - leanAt[0]) + Math.abs(leanTo[1] - leanAt[1]) > 0.002;
      frame = shown !== target || leaning ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      if (frame) return;
      before = performance.now();
      frame = requestAnimationFrame(step);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      leanTo = [(event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1];
      wake();
    };

    shown = wanted();
    pose(shown, leanAt);
    setStop(Math.round(shown));
    root.dataset.ready = "";
    window.addEventListener("scroll", wake, { passive: true });
    still.addEventListener("change", wake);
    if (canHover) window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      still.removeEventListener("change", wake);
      window.removeEventListener("pointermove", move);
    };
  }, [size]);

  // Where the last press was headed, so pressing again on the way there goes one further.
  const heading = React.useRef<{ stop: number; at: number } | null>(null);
  const turn = (by: number) => {
    const last = heading.current;
    const from = last && performance.now() - last.at < 1000 ? last.stop : stop;
    const next = clamp(from + by, 0, TURNS);
    heading.current = { stop: next, at: performance.now() };
    goTo(next);
  };

  const goTo = (next: number) => {
    const root = section.current;
    if (!root || !size) return;
    const top = root.getBoundingClientRect().top + window.scrollY;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: top + screensFor(next) * size.stageHeight,
      behavior: still ? "auto" : "smooth",
    });
  };

  const px = (value: number) => `${value}px`;
  const lip = size ? size.width * 0.02 : 0;
  const board = size ? Math.max(3, size.width * 0.014) : 0;

  /** A cover with half the pages in it. `top` is where it starts, in the leaf's own space. */
  const half = (which: "front" | "back") => {
    if (!size) return null;
    const { width: W, height: H, depth: D } = size;
    const isFront = which === "front";
    // The front's lies above its page while it's shut, and the back's below.
    const outer = isFront ? D : -D;
    const inner = isFront ? D - board : -D + board;
    const boardTop = isFront ? D : -D + board;
    const blockTop = isFront ? D - board : 0;
    const strip = (o: Vec, x: Vec, width: number, height: number, name: string) => (
      <div className={name} style={{ width, height, transform: place(o, x, [0, 0, -1]) }} />
    );
    return (
      <>
        <div className="pb-cloth pb-inside" style={{ width: W + lip, height: H + lip * 2, transform: `translate3d(0, ${-lip}px, ${inner}px)` }} />
        <div
          className={`pb-cloth pb-cover pb-cover-${which}`}
          style={{
            width: W + lip,
            height: H + lip * 2,
            transform: `translate3d(0, ${-lip}px, ${outer}px)${isFront ? "" : " rotateY(180deg)"}`,
          }}
        >
          <div className="pb-foil">
            <b>Scrapbook</b>
            {isFront && <em>A pop-up book of your photos</em>}
          </div>
          <i className="pb-shade" />
        </div>
        {strip([0, H + lip, boardTop], [1, 0, 0], W + lip, board, "pb-board")}
        {strip([W + lip, H + lip, boardTop], [0, -1, 0], H + lip * 2, board, "pb-board")}
        {strip([0, H, blockTop], [1, 0, 0], W, D - board, "pb-gilt")}
        {strip([W, H, blockTop], [0, -1, 0], H, D - board, "pb-gilt pb-gilt-side")}
      </>
    );
  };

  return (
    <section
      ref={section}
      className="pb-book-scroll relative"
      style={{ height: `${(scrollLength(TURNS) + 1) * 100}svh` }}
      aria-label="Pop-Up Scrapbook"
    >
      <div ref={stage} className="sticky top-0 h-[100svh] overflow-hidden" style={{ "--raise": px(size?.raise ?? 0) } as React.CSSProperties}>
        {Array.from({ length: TURNS + 1 }, (_, i) => (
          <div key={i} data-sky className={`pb-sky pb-sky-${i}`} style={{ opacity: i === 0 ? 1 : 0 }} />
        ))}

        {/* The book. What's on it is said in the words below, so it's skipped by screen readers. */}
        <div
          className="pb-table"
          aria-hidden
          onClick={(event) => turn(event.clientX > window.innerWidth / 2 || stop === 0 ? 1 : -1)}
          style={size ? { perspective: px(size.width * EYE), perspectiveOrigin: `50% ${EYE_LINE * 100}%` } : undefined}
        >
          {size && (
            <div ref={world} className="pb-world" style={{ "--w": px(size.width), "--h": px(size.height) } as React.CSSProperties}>
              <div data-ground className="pb-ground" />
              <div data-spine className="pb-cloth pb-spine" style={{ width: size.depth * 2, height: size.height + lip * 2 }} />

              <div data-leaf className="pb-leaf">
                {half("front")}
                <Page spread={0} side="left" />
              </div>
              {SPREADS.slice(1).map((_, i) => (
                <div key={i} data-leaf className="pb-leaf">
                  <Page spread={i} side="right" />
                  <Page spread={i + 1} side="left" />
                </div>
              ))}
              <div data-leaf className="pb-leaf">
                {half("back")}
                <Page spread={SPREADS.length - 1} side="right" />
              </div>

              {SPREADS.flatMap((spread, i) =>
                spread.cards.flatMap((card, c) =>
                  panels(card, size).map((piece) => {
                    const inner = piece.total - piece.pad * 2;
                    const split = piece.width < piece.total;
                    const left = piece.side === "left";
                    // Where the photo starts in this panel, which may only have half of it.
                    const start = split && !left ? piece.width - piece.total + piece.pad : piece.pad;
                    const round = piece.corner + piece.pad;
                    return (
                      <React.Fragment key={`${i}-${c}-${piece.side}`}>
                        <div data-spread={i} className="pb-shadow" style={{ width: piece.width, height: piece.height }} />
                        <div
                          data-spread={i}
                          className={`pb-panel ${split ? `pb-split-${piece.side}` : ""}`}
                          style={{ width: piece.width, height: piece.height, ["--round" as string]: px(round) }}
                        >
                          <div className="pb-print">
                            <Image
                              src={card.image}
                              alt=""
                              loading="eager"
                              priority={i === 0}
                              sizes={card.width ? "(min-width: 768px) 720px, 70vw" : "(min-width: 768px) 260px, 34vw"}
                              style={{ left: start, top: piece.pad, width: inner, height: piece.height - piece.pad * 2, borderRadius: piece.corner }}
                            />
                            <i className="pb-dim" />
                          </div>
                          <div className="pb-print pb-print-back" />
                        </div>
                      </React.Fragment>
                    );
                  }),
                ),
              )}
            </div>
          )}
        </div>

        {/* The words. */}
        <div data-block className="pb-block pb-block-front" onFocus={() => goTo(0)}>
          <h1 className="pb-h1">{TITLE}</h1>
          <p className="pb-lede mt-4 md:mt-6">{LEDE}</p>
          <div className="mt-4 flex items-center justify-center gap-3 md:mt-7 md:justify-start">
            <Image src={icon} alt="Pop-Up Scrapbook's app icon" width={52} height={52} priority />
            <StoreLink />
          </div>
        </div>
        {SPREADS.map(({ words, body, pictures }) => (
          <div key={words[0]} data-block className="pb-block pb-block-spread" style={{ opacity: 0 }}>
            <h2 className="sr-only">{words.join(" ")}</h2>
            <p className="pb-lede">
              {body[0]} <span className="md:block">{body[1]}</span>
            </p>
            <p className="sr-only">{pictures}</p>
          </div>
        ))}
        <div data-block className="pb-block pb-block-back" style={{ opacity: 0 }} onFocus={() => goTo(TURNS)}>
          <h2 className="pb-h1">{END.title}</h2>
          <p className="pb-lede mt-4 md:mt-6">{END.body}</p>
          <StoreLink className="mt-4 md:mt-7" />
        </div>

        <div className="pb-controls">
          <button type="button" className="pb-button" onClick={() => turn(-1)} disabled={stop === 0} aria-label="Previous page">
            <Chevron back />
          </button>
          <button type="button" className="pb-button" onClick={() => turn(1)} disabled={stop === TURNS} aria-label={stop === 0 ? "Open the book" : "Next page"}>
            <Chevron />
          </button>
        </div>
      </div>
    </section>
  );
}
