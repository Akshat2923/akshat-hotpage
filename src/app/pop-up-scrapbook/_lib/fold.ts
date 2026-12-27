//
//  fold.ts
//  How a pop-up book moves, worked out rather than keyframed.
//
//  The book's space: x runs across from the gutter, y down the page toward you, and z up off
//  it. Every leaf turns about the gutter, from 0 (lying on the right) to 180 (on the left).
//
//  A pop-up is a V-fold, as in a real book and in the app: two panels creased at the gutter,
//  each glued along its foot to a page. The panels never bend, so where the crease goes is
//  settled by the angle between the pages. Flat open it stands straight up, and shut it lies
//  folded between them. Nothing here is timed; it all follows from how far a page has turned.
//

export type Vec = [number, number, number];

const RAD = Math.PI / 180;
/** The angle between the gutter and the line a panel's glued along. */
const SPLAY = 77 * RAD;

export const clamp = (x: number, low = 0, high = 1) => Math.min(high, Math.max(low, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (x: number) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};

const add = (a: Vec, b: Vec, k = 1): Vec => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const scale = (a: Vec, k: number): Vec => [a[0] * k, a[1] * k, a[2] * k];
const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

/** A matrix that puts an element's top left corner at `o`, with its x and y along `x` and `y`. */
export function place(o: Vec, x: Vec, y: Vec): string {
  const z = cross(x, y);
  const n = (v: number) => (Math.abs(v) < 1e-6 ? 0 : +v.toFixed(5));
  return `matrix3d(${[...x, 0, ...y, 0, ...z, 0, ...o, 1].map(n).join(",")})`;
}

/** Along a page, away from the gutter, when it's turned this far. */
export const along = (degrees: number): Vec => [Math.cos(degrees * RAD), 0, Math.sin(degrees * RAD)];

export type Panel = {
  side: "left" | "right";
  /** From the crease to its near edge, and its size. */
  gap: number;
  width: number;
  height: number;
  /** Where the crease meets the gutter. */
  foot: number;
};

/** One panel of a pop-up, and the shadow it throws on its page, between pages at these angles. */
export function stand(panel: Panel, left: number, right: number) {
  const between = clamp(left - right, 0, 180);
  const half = Math.cos((between / 2) * RAD);
  const up = along((left + right) / 2);

  // The crease is square to both glued lines, which leaves it one way to go.
  const back = -Math.sin(SPLAY) * half;
  const rise = Math.cos(SPLAY);
  const length = Math.hypot(back, rise);
  const crease: Vec = scale(add(scale(up, rise), [0, back, 0]), 1 / length);

  const page = along(panel.side === "left" ? left : right);
  const foot = add(scale(page, Math.sin(SPLAY)), [0, Math.cos(SPLAY), 0]);
  // Smaller while the book's nearly shut, so a tall one stays between the covers.
  const size = mix(0.6, 1, smooth(between / 110));
  // A hair off the page, so the two never fight over the same pixels.
  const base: Vec = add([0, panel.foot, 0], up, 1);

  const start = add(base, foot, (panel.side === "left" ? panel.gap + panel.width : panel.gap) * size);
  const across = scale(foot, panel.side === "left" ? -size : size);
  const top = add(start, crease, panel.height * size);

  // Lit from in front and to the left, so it falls behind and to the right.
  const cast: Vec = add([0, -0.34, 0], [1, 0, 0], panel.side === "left" ? -0.12 : 0.22);
  const fallen = add(scale(page, panel.side === "left" ? -cast[0] : cast[0]), [0, cast[1], 0]);
  const open = smooth((between - 60) / 120);
  const shadowTop = add(add(start, up, -0.4), fallen, panel.height * size);

  return {
    panel: place(top, across, scale(crease, -size)),
    shadow: place(shadowTop, across, scale(fallen, -size)),
    open,
  };
}

// ── The scroll ───────────────────────────────────────────────────────────────

/** In screens: how long the book rests on each stop, and how long a page takes to turn. */
const FIRST_REST = 0.2;
const REST = 0.55;
const TURN = 0.85;

/** Screens of scrolling for a book with this many turns: its cover, its pages, its back. */
export const scrollLength = (turns: number) => FIRST_REST + turns * TURN + (turns - 1) * REST + REST;

/** How many turns in, whole numbers being at rest, after this many screens. */
export function turnsAt(screens: number, turns: number): number {
  let left = screens - FIRST_REST;
  for (let turn = 0; turn < turns; turn++) {
    if (left <= 0) return turn;
    if (left < TURN) return turn + left / TURN;
    left -= TURN + REST;
  }
  return turns;
}

/** Where to scroll to, in screens, to rest on a stop. */
export const screensFor = (stop: number) =>
  stop === 0 ? 0 : FIRST_REST + stop * TURN + (stop - 1) * REST + REST * 0.4;
