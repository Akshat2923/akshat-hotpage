// The page's own styles, mounted only while the page is, as Disc Collection's and Zoomie's are.
//
// The book's colors are the first book's in the app (`WelcomeBook.look`): red cloth, a night-blue
// spine, gold foil, gilt edges and cream pages. Like a book in the app, it doesn't change in Dark
// Mode; what's behind it does. That's in the colors of whatever's showing, as it is in the app.

const sky = (i: number, a: string, b: string, c: string, d: string) =>
  `.pb-sky-${i} { --a: ${a}; --b: ${b}; --c: ${c}; --d: ${d}; }`;

const STYLES = `
  .pb-page-root {
    --pb-text: #14213a;
    --pb-muted: rgba(20, 33, 58, .78);
    --pb-tone: #fff;
    --pb-amount: 62%;
    --pb-fill: rgba(20, 33, 58, .1);
    --pb-ground: rgba(30, 20, 30, .42);
    --pb-foot: #f6f1ee;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
    color: var(--pb-text);
    -webkit-font-smoothing: antialiased;
  }
  .dark .pb-page-root {
    --pb-text: #fff;
    --pb-muted: rgba(255, 255, 255, .8);
    --pb-tone: #07080d;
    --pb-amount: 44%;
    --pb-fill: rgba(255, 255, 255, .16);
    --pb-ground: rgba(0, 0, 0, .6);
    --pb-foot: #0b0c12;
  }
  .pb-page-root :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

  .pb-h1 { font-size: clamp(33px, 5vw, 68px); font-weight: 700; line-height: 1.04; letter-spacing: -.034em; text-wrap: balance; }
  .pb-lede { font-size: clamp(16px, 1.4vw, 19px); line-height: 1.45; color: var(--pb-muted); text-wrap: balance; }

  /* ── Behind the book ─────────────────────────────────────────────────── */
  .pb-sky { position: absolute; inset: 0; pointer-events: none;
    --a1: color-mix(in oklab, var(--a), var(--pb-tone) var(--pb-amount));
    --b1: color-mix(in oklab, var(--b), var(--pb-tone) var(--pb-amount));
    --c1: color-mix(in oklab, var(--c), var(--pb-tone) var(--pb-amount));
    --d1: color-mix(in oklab, var(--d), var(--pb-tone) var(--pb-amount));
    background:
      radial-gradient(60% 70% at 12% 18%, var(--a1), transparent),
      radial-gradient(65% 75% at 88% 12%, var(--b1), transparent),
      radial-gradient(75% 70% at 92% 92%, var(--c1), transparent),
      var(--d1); }
  ${sky(0, "#c9503a", "#33508f", "#2a3f74", "#a8495a")}
  ${sky(1, "#b8805f", "#8f4668", "#b0555f", "#9c4a55")}
  ${sky(2, "#a9b04a", "#4f7a3c", "#2f5a44", "#7f8f3e")}
  ${sky(3, "#8a8258", "#2f8a86", "#12676a", "#4a8078")}
  ${sky(4, "#8e7ba8", "#4d78a8", "#2b4f7d", "#6b78a0")}
  ${sky(5, "#33508f", "#c9503a", "#a8495a", "#4a4678")}

  /* ── The words ───────────────────────────────────────────────────────── */
  .pb-block { position: absolute; z-index: 2; }
  .pb-block-front, .pb-block-back { left: 24px; right: 24px; top: 136px; text-align: center; }
  .pb-block-spread { left: 24px; right: 24px; bottom: calc(78px + var(--raise, 0px)); height: 74px; display: flex; flex-direction: column; justify-content: center;
    text-align: center; max-width: 36rem; margin: 0 auto; }
  @media (min-width: 768px), (orientation: landscape) {
    .pb-block-front, .pb-block-back { top: 50%; transform: translateY(-50%); text-align: left; width: min(40vw, 30rem); }
    .pb-block-front { left: max(6vw, calc(50% - 36rem)); right: auto; }
    .pb-block-back { right: max(6vw, calc(50% - 36rem)); left: auto; }
    .pb-block-front .pb-lede, .pb-block-back .pb-lede { text-wrap: pretty; }
  }
  .pb-controls { position: absolute; z-index: 3; left: 0; right: 0; bottom: 22px; display: flex; justify-content: center; gap: 10px; pointer-events: none; }
  .pb-button { pointer-events: auto; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--pb-fill);
    transition: opacity .25s, background-color .2s; }
  .pb-button:disabled { opacity: .35; }
  .pb-button:active:not(:disabled) { opacity: .6; }

  /* ── The book ────────────────────────────────────────────────────────── */
  .pb-table { position: absolute; inset: 0; opacity: 0; transition: opacity .5s; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  [data-ready] .pb-table { opacity: 1; }
  .pb-world { position: absolute; left: 50%; top: 0; width: 0; height: 0; transform-style: preserve-3d; }
  .pb-world > *, .pb-leaf > * { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
  .pb-leaf { width: var(--w); height: var(--h); transform-style: preserve-3d; }
  .pb-shade { position: absolute; inset: 0; background: #1a1016; opacity: calc(var(--turned, 0) * .34); }

  .pb-ground { left: calc(var(--w) * -1.12) !important; top: calc(var(--h) * -.06) !important; width: calc(var(--w) * 2.24); height: calc(var(--h) * 1.2);
    transform-origin: 50% 50% !important; background: radial-gradient(closest-side, var(--pb-ground) 55%, transparent); }

  .pb-cloth { background-color: #bd402e; background-image:
      repeating-linear-gradient(0deg, rgba(0,0,0,.09) 0 1px, transparent 1px 3px),
      repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 1px, transparent 1px 3px); }
  .pb-spine { background-color: #1c2b52; }
  .pb-inside { border-radius: 0 2px 2px 0; }
  .pb-leaf > .pb-cover { transform-origin: 50% 50%; backface-visibility: hidden; -webkit-backface-visibility: hidden; overflow: hidden; }
  .pb-cover-front { border-radius: 0 2px 2px 0; }
  .pb-cover-back { border-radius: 2px 0 0 2px; }
  /* The spine's cloth runs onto the boards, to a groove they hinge in. */
  .pb-cover::before { content: ""; position: absolute; top: 0; bottom: 0; width: 17%; background: linear-gradient(90deg, rgba(0,0,0,.22), transparent 28%, transparent 44%, rgba(0,0,0,.3) 54%, rgba(255,255,255,.1) 64%, transparent 74%), #1c2b52; }
  .pb-cover-front::before { left: 0; }
  .pb-cover-back::before { right: 0; transform: scaleX(-1); }
  /* Softbox light across the cloth. */
  .pb-cover::after { content: ""; position: absolute; inset: 0; background: linear-gradient(155deg, rgba(255,255,255,.2), transparent 46%, rgba(0,0,0,.16)); }
  .pb-foil { position: absolute; inset: 4.5% 5.5% 4.5% 22.5%; border: max(1px, calc(var(--w) * .005)) solid #e3b65c; text-align: center; color: #e9bf68;
    font-family: ui-serif, "New York", Georgia, "Times New Roman", serif; text-shadow: 0 -1px 0 rgba(70,10,0,.5), 0 1px 0 rgba(255,235,190,.25); }
  .pb-cover-back .pb-foil { inset: 4.5% 22.5% 4.5% 5.5%; }
  /* Its name's at the foot of the back, as every book's is in the app. */
  .pb-cover-back .pb-foil b { position: absolute; left: 0; right: 0; bottom: 5%; margin: 0; font-size: calc(var(--w) * .07); }
  .pb-foil b { display: block; margin-top: 15%; font-size: calc(var(--w) * .118); font-weight: 700; letter-spacing: -.01em; line-height: 1; }
  .pb-foil em { display: block; margin: 7% auto 0; width: 74%; font-style: normal; font-size: calc(var(--w) * .058); line-height: 1.3; }
  .pb-board { background: #9c3223; }
  .pb-gilt { background: linear-gradient(90deg, rgba(120,70,0,.25), transparent 30%, rgba(255,250,220,.5) 62%, transparent), repeating-linear-gradient(0deg, #b98a35 0 1px, #e6c06a 1px 3px); }

  .pb-page { width: var(--w); height: var(--h); overflow: hidden; backface-visibility: hidden; -webkit-backface-visibility: hidden; background-color: #faf2e0; color: #24365e; }
  .pb-leaf > .pb-page-left { transform-origin: 50% 50%; transform: rotateY(180deg); }
  .pb-page-right { background-image: linear-gradient(90deg, rgba(90,60,20,.3), rgba(90,60,20,.07) 5%, transparent 16%); }
  .pb-page-left { background-image: linear-gradient(270deg, rgba(90,60,20,.34), rgba(90,60,20,.09) 5%, transparent 16%); }
  .pb-page span { position: absolute; left: 5%; right: 5%; bottom: 4.5%; text-align: center; font-size: calc(var(--w) * .108); font-weight: 700; letter-spacing: -.025em; line-height: 1.1; white-space: nowrap;
    /* Taller, since the page is seen from low down. */
    transform: scaleY(1.22); transform-origin: 50% 100%; }

  .pb-shadow { background: linear-gradient(to top, #3a2a18, rgba(58,42,24,.35)); filter: blur(calc(var(--w) * .016)); }
  .pb-panel { transform-style: preserve-3d; }
  .pb-print { position: absolute; inset: 0; overflow: hidden; background: #fffdf8; border-radius: var(--round); backface-visibility: hidden; -webkit-backface-visibility: hidden;
    box-shadow: inset 0 0 0 .5px rgba(60,40,20,.22); }
  .pb-split-left .pb-print { border-radius: var(--round) 0 0 var(--round); }
  .pb-split-right .pb-print { border-radius: 0 var(--round) var(--round) 0; }
  .pb-print-back { transform: rotateY(180deg); background: #efe6d4; }
  .pb-split-left .pb-print-back { border-radius: 0 var(--round) var(--round) 0; }
  .pb-split-right .pb-print-back { border-radius: var(--round) 0 0 var(--round); }
  .pb-print img { position: absolute; max-width: none; }
  .pb-dim { position: absolute; inset: 0; background: #1a1016; opacity: var(--dim, 0); }
  /* The crease. */
  .pb-split-left .pb-print::after, .pb-split-right .pb-print::after { content: ""; position: absolute; top: 0; bottom: 0; width: 9%; }
  .pb-split-left .pb-print::after { right: 0; background: linear-gradient(270deg, rgba(0,0,0,.26), transparent); }
  .pb-split-right .pb-print::after { left: 0; background: linear-gradient(90deg, rgba(255,255,255,.2), transparent); }

  /* ── Under it ────────────────────────────────────────────────────────── */
  .pb-footer { background: var(--pb-foot); }
  .pb-pill { display: inline-flex; align-items: center; gap: 6px; border-radius: 999px; padding: 9px 16px; font-size: 14px; font-weight: 500;
    background: var(--pb-fill); transition: opacity .2s; }
  .pb-pill:hover { opacity: .75; }

  @media (prefers-reduced-motion: reduce) {
    .pb-sky, .pb-block { transition: opacity .3s; }
  }
`;

export function ScrapbookPalette() {
  return <style dangerouslySetInnerHTML={{ __html: STYLES }} />;
}
