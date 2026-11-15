// The page's own palette and styles, mounted only while the page is, the way Zoomie's
// are. Dark is the app's studio: near-black with a softbox falling on the case. Light
// is the same room with the lights up.
//
// Everything that moves here moves by transform or opacity only, so the compositor
// does the work and the text never repaints mid-animation.

const STYLES = `
  :root {
    --dc-sans: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", "Noto Sans", Arial, sans-serif;
    --dc-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
    --dc-bg: #ececef;
    --dc-band: #e3e4e8;
    --dc-raise: #ffffff;
    --dc-line: rgba(0,0,0,.09);
    --dc-text: #0b0b0d;
    --dc-muted: rgba(11,11,13,.64);
    --dc-faint: rgba(11,11,13,.44);
    --dc-spot: rgba(255,255,255,.95);
    --dc-shadow: rgba(0,0,0,.28);
    --dc-glass: rgba(255,255,255,.72);
    --dc-ink: #0a5fd6;
    --dc-seg: rgba(0,0,0,.06);
    --dc-seg-on: #ffffff;
    --dc-veil: rgba(0,0,0,.14);
  }
  .dark {
    --dc-bg: #070709;
    --dc-band: #0d0e11;
    --dc-raise: #141518;
    --dc-line: rgba(255,255,255,.09);
    --dc-text: #f5f5f7;
    --dc-muted: rgba(245,245,247,.64);
    --dc-faint: rgba(245,245,247,.42);
    --dc-spot: rgba(255,255,255,.10);
    --dc-shadow: rgba(0,0,0,.85);
    --dc-glass: rgba(40,40,46,.72);
    --dc-ink: #5ea0ff;
    --dc-seg: rgba(255,255,255,.08);
    --dc-seg-on: rgba(255,255,255,.18);
    --dc-veil: rgba(255,255,255,.22);
  }
  .light-background, .dark-background { display: none !important; }
  body { background: var(--dc-bg); }

  .dc-page { font-family: var(--dc-sans); color: var(--dc-text); -webkit-font-smoothing: antialiased; }
  .dc-mono { font-family: var(--dc-mono); }
  .dc-eyebrow { font-family: var(--dc-mono); font-size: 11px; letter-spacing: .22em; color: var(--dc-faint); }
  .dc-h1 { font-size: clamp(44px, 8.4vw, 104px); font-weight: 800; line-height: .94; letter-spacing: -.045em; }
  .dc-h2 { font-size: clamp(36px, 5.6vw, 64px); font-weight: 750; line-height: 1; letter-spacing: -.04em; }
  .dc-lede { font-size: clamp(17px, 1.7vw, 20px); line-height: 1.55; color: var(--dc-muted); }
  .dc-hand { font-family: "Bradley Hand", "Segoe Print", "Comic Neue", cursive; }

  /* The softbox: a pool of light from above, fixed to the section, never animated. */
  .dc-softbox { position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(55% 60% at 72% 30%, var(--dc-spot), transparent 72%); }
  @media (max-width: 767px) { .dc-softbox { background: radial-gradient(90% 45% at 50% 62%, var(--dc-spot), transparent 72%); } }

  /* Fade up once, the first time a block is seen. */
  [data-reveal] .dc-rv { opacity: 0; transform: translate3d(0, 18px, 0);
    transition: opacity 800ms ease, transform 900ms cubic-bezier(.2,.8,.2,1); transition-delay: var(--d, 0ms); }
  [data-reveal].is-in .dc-rv { opacity: 1; transform: none; }

  .dc-swap { animation: dc-fade 450ms ease both; }
  @keyframes dc-fade { from { opacity: 0; transform: translate3d(0, 4px, 0); } }

  /* ── The case ─────────────────────────────────────────────────────────── */
  .dc-stage { perspective: 1600px; }
  .dc-floor { position: absolute; left: 18%; right: 18%; bottom: 7%; height: 9%;
    background: radial-gradient(closest-side, var(--dc-shadow), transparent); transition: opacity .7s; }
  .dc-rig { position: relative; transform-style: preserve-3d; }
  .dc-sway { animation: dc-sway 11s ease-in-out infinite; transform-style: preserve-3d; }
  @keyframes dc-sway { 0%, 100% { transform: rotateY(-11deg); } 50% { transform: rotateY(13deg); } }

  .dc-case, .dc-lid, .dc-disc { position: relative; transform-style: preserve-3d; }
  .dc-lid { position: absolute; inset: 0; transform-origin: 0 50%; }
  .dc-face, .dc-edge, .dc-disc-face { position: absolute; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
  .dc-face { inset: 0; border-radius: 7px; overflow: hidden; }
  .dc-shell { background-color: var(--p); transition: background-color 700ms ease;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), inset 0 1px 14px rgba(255,255,255,.14); }
  /* The sleeve sits under clear plastic: a faint all-over gloss, and the softbox's
     glint, a band wider than the face, slid across it by the pointer. */
  .dc-shell::before { content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 5;
    background: linear-gradient(115deg, rgba(255,255,255,.14), rgba(255,255,255,0) 30%, rgba(255,255,255,0) 72%, rgba(255,255,255,.08)); }
  .dc-shell::after { content: ""; position: absolute; top: 0; bottom: 0; left: -100%; right: -100%; pointer-events: none; z-index: 5;
    background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,.34) 47%, rgba(255,255,255,.1) 52%, transparent 60%);
    transform: translate3d(calc((.5 - var(--gx, .38)) * 42%), 0, 0);
    transition: transform 450ms cubic-bezier(.2,.8,.2,1); }
  .dc-edge { background-color: var(--p-edge); transition: background-color 700ms ease, opacity .3s;
    box-shadow: inset 0 0 6px rgba(0,0,0,.35); }
  .dc-tray { background-color: var(--p-tray); transition: background-color 700ms ease;
    background-image:
      radial-gradient(circle at 50% 50%, transparent 0 28px, var(--p-hub) 29px 31px, transparent 32px),
      repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 2px, transparent 2px 6px),
      linear-gradient(160deg, rgba(255,255,255,.12), rgba(0,0,0,.18));
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); }
  .dc-hub { position: absolute; left: 50%; top: 50%; width: 44px; height: 44px; transform: translate(-50%,-50%);
    border-radius: 50%; background: repeating-conic-gradient(var(--p-hub) 0 10deg, transparent 10deg 20deg); }
  .dc-paper { position: absolute; inset: 7px 8px 7px 11px; border-radius: 2px; overflow: hidden; background: #fff;
    container-type: inline-size; transition: opacity 500ms ease; box-shadow: 0 0 0 1px rgba(0,0,0,.06); }
  .dc-spine-paper { position: absolute; inset: 6px 3px; overflow: hidden; border-radius: 1px;
    container-type: inline-size; transition: opacity 500ms ease; }
  .dc-spine-print { display: block; writing-mode: vertical-rl; white-space: nowrap;
    font-size: 62cqw; font-weight: 700; letter-spacing: .22em; }

  .dc-disc { position: absolute; }
  .dc-disc-face { inset: 0; border-radius: 50%; overflow: hidden; }
  .dc-label { background:
      radial-gradient(circle, rgba(40,40,40,1) 0 7.5%, transparent 7.6%),
      radial-gradient(circle, #c7c7c7 0 18%, transparent 18.2%), #fff;
    box-shadow: 0 0 0 1px rgba(0,0,0,.08), 0 18px 40px rgba(0,0,0,.35); }
  .dc-data { transform: rotateY(180deg); background: #d9dee6;
    box-shadow: 0 0 0 1px rgba(255,255,255,.5), 0 18px 40px rgba(0,0,0,.35); }
  .dc-data::before { content: ""; position: absolute; inset: -20%;
    background: conic-gradient(from 0deg, #c9d2df, #ff9ad5, #9be7ff, #fff3a8, #b5ffb0, #c9d2df, #a6b8ff, #ffb0a0, #c9d2df);
    animation: dc-spin 14s linear infinite; }
  /* With a pointer, the rainbow follows it, the way light crossing a disc moves it. */
  @media (hover: hover) {
    .dc-data::before { animation: none; transform: rotate(calc(var(--gx, .4) * 300deg + var(--gy, .5) * 60deg));
      transition: transform 500ms cubic-bezier(.2,.8,.2,1); }
  }
  .dc-data::after { content: ""; position: absolute; inset: 0; border-radius: 50%;
    background: radial-gradient(circle, transparent 0 7.5%, rgba(255,255,255,.8) 7.6% 18%, transparent 18.2%); }
  @keyframes dc-spin { to { transform: rotate(360deg); } }

  /* ── Printed art ──────────────────────────────────────────────────────── */
  .dc-cover-sky { background: linear-gradient(180deg, #0f1638 0%, #2c2363 30%, #8a3b6b 52%, #e0603a 68%, #f5b041 82%); }
  .dc-cover-sun { background: linear-gradient(180deg, #ffe08a, #ff8a3d 72%);
    -webkit-mask: linear-gradient(#000 0 54%, transparent 54% 58%, #000 58% 66%, transparent 66% 71%, #000 71% 78%, transparent 78% 84%, #000 84%);
    mask: linear-gradient(#000 0 54%, transparent 54% 58%, #000 58% 66%, transparent 66% 71%, #000 71% 78%, transparent 78% 84%, #000 84%); }
  .dc-cover-sea { background:
      linear-gradient(90deg, transparent 30%, rgba(255,160,80,.32) 50%, transparent 70%),
      repeating-linear-gradient(180deg, transparent 0 2.2cqw, rgba(0,0,0,.35) 2.2cqw 3cqw),
      linear-gradient(180deg, #2a1f55, #08070f); }
  .dc-halftone { background-image: radial-gradient(rgba(0,0,0,.3) 28%, transparent 31%);
    background-size: 2.6cqw 2.6cqw; opacity: .45; }
  .dc-scuff { background:
      radial-gradient(circle at 97% 2%, rgba(255,255,255,.55) 0 1.2cqw, transparent 3.5cqw),
      radial-gradient(circle at 2% 99%, rgba(255,255,255,.4) 0 .8cqw, transparent 3cqw),
      linear-gradient(118deg, transparent 46.9%, rgba(255,255,255,.22) 47.1%, transparent 47.5%),
      linear-gradient(64deg, transparent 71.9%, rgba(255,255,255,.14) 72%, transparent 72.3%); }
  .dc-barcode { background-image: repeating-linear-gradient(90deg, #000 0 2px, transparent 2px 3px, #000 3px 4px, transparent 4px 7px, #000 7px 8px, transparent 8px 10px);
    background-color: #fff; border: 2px solid #fff; }
  .dc-price { position: absolute; right: 20px; top: 52px; z-index: 6; width: 78px; height: 50px;
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
    background: linear-gradient(135deg, #ff8a2b, #ff6a13); color: #1a0d00; border-radius: 3px;
    transform: rotate(7deg); box-shadow: 0 2px 6px rgba(0,0,0,.3), inset 0 0 0 1px rgba(0,0,0,.06); }
  .dc-price::after { content: ""; position: absolute; right: 0; bottom: 0; width: 12px; height: 12px;
    background: linear-gradient(135deg, transparent 50%, rgba(255,255,255,.75) 50%); border-radius: 0 0 3px 0; }

  /* ── Controls and cards ───────────────────────────────────────────────── */
  .dc-segments { background: var(--dc-seg); scrollbar-width: none; }
  .dc-segments::-webkit-scrollbar { display: none; }
  .dc-segment { color: var(--dc-muted); transition: background-color .25s, color .25s; }
  .dc-segment:hover { color: var(--dc-text); }
  .dc-segment[aria-pressed="true"] { background: var(--dc-seg-on); color: var(--dc-text); box-shadow: 0 1px 3px rgba(0,0,0,.12); }
  .dc-card { background: var(--dc-raise); box-shadow: 0 0 0 1px var(--dc-line), 0 30px 60px -30px var(--dc-shadow); }
  .dc-pill { display: inline-flex; align-items: center; gap: 6px; border-radius: 999px; padding: 8px 16px;
    font-size: 13px; font-weight: 500; color: var(--dc-muted); box-shadow: inset 0 0 0 1px var(--dc-line);
    transition: color .2s, background-color .2s; }
  .dc-pill:hover { color: var(--dc-text); background: var(--dc-seg); }
  .dc-swatch { width: 26px; height: 26px; border-radius: 999px; background: var(--c);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.25), 0 0 0 1px var(--dc-line);
    transition: transform 200ms cubic-bezier(.2,.9,.3,1.4), box-shadow .2s; }
  .dc-swatch:hover { transform: scale(1.1); }
  .dc-swatch[aria-pressed="true"] { box-shadow: inset 0 0 0 1px rgba(255,255,255,.25), 0 0 0 2px var(--dc-bg), 0 0 0 4px var(--dc-text); }
  .dc-quiet { font-size: 10.5px; letter-spacing: .2em; color: var(--dc-faint); font-family: var(--dc-mono); transition: color .2s; }
  .dc-quiet:hover { color: var(--dc-text); }

  /* ── Capture ──────────────────────────────────────────────────────────── */
  .dc-sleeve { position: relative; display: flex; aspect-ratio: 284 / 170; border-radius: 3px;
    box-shadow: 0 24px 50px -20px var(--dc-shadow), 0 0 0 1px var(--dc-line); }
  .dc-sheet { position: relative; container-type: inline-size; overflow: hidden; }
  .dc-sheet + .dc-sheet { box-shadow: inset 1px 0 0 rgba(255,255,255,.12); }
  .dc-sheet-plastic { background-color: var(--p-tray, #2980ff); }
  .dc-flat-disc { position: relative; width: 82cqw; aspect-ratio: 1; border-radius: 50%;
    display: flex; justify-content: center; padding-top: 18cqw; color: #000;
    font-size: 4.4cqw; font-weight: 700; letter-spacing: .22em;
    background: radial-gradient(circle, #3a3a3a 0 7.5%, transparent 7.6%), radial-gradient(circle, #c7c7c7 0 18%, transparent 18.2%), #fff;
    box-shadow: 0 6px 16px rgba(0,0,0,.25); }
  .dc-corner { position: absolute; width: 24px; height: 24px; border-color: #ffcc00; border-radius: 3px; opacity: 0; z-index: 3; }
  .dc-scan-fill { position: absolute; inset: 0; background: rgba(255,204,0,.16); opacity: 0; z-index: 2; pointer-events: none; }
  .dc-sweep { position: absolute; left: 0; right: 0; top: 0; height: 22%; z-index: 2; pointer-events: none; opacity: 0;
    background: linear-gradient(transparent, rgba(255,204,0,.35), transparent); }
  .dc-box { position: absolute; z-index: 4; border: 1.5px dashed #2f8cff; border-radius: 3px; opacity: 0; }
  .dc-box em { position: absolute; left: -1.5px; top: -17px; font-style: normal; white-space: nowrap;
    background: #2f8cff; color: #fff; font: 700 8px/1 var(--dc-mono); letter-spacing: .12em; padding: 3px 5px; border-radius: 3px; }
  .dc-read { opacity: 0; }
  .is-in .dc-corner { animation: dc-snap 700ms cubic-bezier(.2,.9,.3,1.2) 300ms both; }
  .is-in .dc-scan-fill { animation: dc-flash 1400ms ease 600ms both; }
  .is-in .dc-sweep { animation: dc-sweep 1300ms ease-in-out 700ms both; }
  .is-in .dc-box { animation: dc-snap 600ms cubic-bezier(.2,.9,.3,1.2) var(--d) both; }
  .is-in .dc-read { animation: dc-fade 500ms ease var(--d) both; }
  @keyframes dc-snap { from { opacity: 0; transform: scale(1.5); } to { opacity: 1; transform: none; } }
  @keyframes dc-flash { 0% { opacity: 0; } 30% { opacity: 1; } 100% { opacity: 0; } }
  @keyframes dc-sweep { 0% { opacity: 0; transform: translate3d(0, -30%, 0); } 15% { opacity: 1; }
    85% { opacity: 1; } 100% { opacity: 0; transform: translate3d(0, 380%, 0); } }

  /* ── Plastics shelf ───────────────────────────────────────────────────── */
  .dc-shelf { height: 250px; }
  .dc-shelf-spine { position: relative; flex: 1 1 0; max-width: 32px; min-width: 0; height: var(--h);
    border-radius: 2px 2px 0 0; background: var(--c); cursor: pointer;
    box-shadow: inset 0 0 0 1px var(--edge), inset 3px 0 6px rgba(255,255,255,.12), inset -3px 0 6px rgba(0,0,0,.25);
    transition: transform 380ms cubic-bezier(.2,.9,.3,1.3); }
  .dc-shelf-spine[aria-pressed="true"] { transform: translate3d(0, -18px, 0); }
  .dc-shelf-spine:focus-visible { outline: 2px solid var(--dc-ink); outline-offset: 2px; }
  .dc-shelf-paper { position: absolute; inset: 7px 3px; display: flex; align-items: center; justify-content: center;
    overflow: hidden; border-radius: 1px; background: rgba(255,255,255,.88); color: #000; container-type: inline-size; }
  .dc-shelf-paper-solid { background: transparent; color: rgba(255,255,255,.75); }
  .dc-shelf-pale .dc-shelf-paper-solid { color: rgba(0,0,0,.6); }
  .dc-shelf-paper span { writing-mode: vertical-rl; white-space: nowrap; font: 700 min(9px, 70cqw)/1 var(--dc-mono); letter-spacing: .12em; text-transform: uppercase; }
  .dc-plank { height: 10px; border-radius: 2px; background: linear-gradient(180deg, #4a3829, #241910);
    box-shadow: 0 18px 30px -12px var(--dc-shadow); }

  /* ── Gallery ──────────────────────────────────────────────────────────── */
  .dc-tile-stage { background: radial-gradient(70% 70% at 50% 40%, rgba(16,124,16,.35), transparent 75%), #0c0f0c; }
  .dc-tile { position: relative; width: 100%; max-width: 230px; aspect-ratio: 135 / 170; border-radius: 8px;
    background: var(--p); box-shadow: inset 0 0 0 1px rgba(255,255,255,.25), 0 24px 40px rgba(0,0,0,.55); }
  .dc-tile::after { content: ""; position: absolute; inset: 0; border-radius: 8px; pointer-events: none;
    background: linear-gradient(115deg, rgba(255,255,255,.26), transparent 32%, transparent 72%, rgba(255,255,255,.08)); }
  .dc-tile-paper { position: absolute; inset: 5px 6px 5px 9px; overflow: hidden; border-radius: 2px; container-type: inline-size; }
  .dc-react { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 999px; color: var(--dc-muted);
    transition: transform 200ms cubic-bezier(.2,.9,.3,1.4), color .2s, background-color .2s; }
  .dc-react:hover { background: var(--dc-seg); }
  .dc-react:active { transform: scale(.88); }
  .dc-react[aria-pressed="true"] { animation: dc-pop 380ms cubic-bezier(.2,.9,.3,1.5); }
  @keyframes dc-pop { 40% { transform: scale(1.25); } }
  .dc-spoiler { border-radius: 4px; color: transparent; background: var(--dc-veil); box-shadow: 0 0 0 2px var(--dc-veil);
    transition: color .3s, background-color .3s, box-shadow .3s; }
  .dc-spoiler.is-shown { color: inherit; background: transparent; box-shadow: none; cursor: text; }
  .dc-notice { border-radius: 22px; padding: 14px 16px; background: var(--dc-glass);
    -webkit-backdrop-filter: blur(24px) saturate(1.6); backdrop-filter: blur(24px) saturate(1.6);
    box-shadow: 0 0 0 1px var(--dc-line), 0 20px 40px -20px var(--dc-shadow);
    opacity: .35; transform: translate3d(0, 8px, 0) scale(.98); transition: opacity 500ms ease, transform 600ms cubic-bezier(.2,.9,.3,1.2); }
  .dc-notice.is-shown { opacity: 1; transform: none; }
  .dc-strike { text-decoration: line-through; text-decoration-thickness: .09em; text-decoration-color: #ff375f; color: var(--dc-faint); }

  /* ── Stacks ───────────────────────────────────────────────────────────── */
  .dc-stack-row { display: flex; align-items: flex-end; gap: 2px; height: 70px; box-shadow: 0 2px 0 var(--dc-line); }
  .dc-stack-spine { position: relative; flex: 0 1 14px; min-width: 6px; height: var(--h); border-radius: 1.5px 1.5px 0 0;
    background: var(--c); box-shadow: inset 0 0 0 1px rgba(255,255,255,.12), inset -2px 0 4px rgba(0,0,0,.25);
    transition: transform 300ms cubic-bezier(.2,.9,.3,1.3); }
  .dc-stack-spine:hover { transform: translate3d(0, -6px, 0); }
  .dc-stack-spine.is-yours { transform: translate3d(0, -12px, 0); }
  .dc-stack-spine em { position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%);
    white-space: nowrap; font-style: normal; font-size: 11px; font-weight: 600; padding: 4px 9px; border-radius: 999px;
    background: var(--dc-glass); color: var(--dc-text); box-shadow: 0 0 0 1px var(--dc-line), 0 6px 14px -6px var(--dc-shadow); }

  /* ── The log ──────────────────────────────────────────────────────────── */
  .dc-index { background: #fbfaf6; color: #111; border-radius: 4px; padding: 22px 24px 26px;
    box-shadow: 0 1px 0 rgba(0,0,0,.04), 0 40px 70px -30px rgba(0,0,0,.55); }
  .dc-ruled { background-image: repeating-linear-gradient(180deg, transparent 0 31px, rgba(47,140,255,.28) 31px 32px); }

  @media (prefers-reduced-motion: reduce) {
    .dc-sway, .dc-data::before { animation: none; }
    .dc-shell::after, .dc-data::before { transition: none; }
    [data-reveal] .dc-rv { transform: none; transition-duration: 1ms; }
    .is-in .dc-corner, .is-in .dc-box, .is-in .dc-read, .dc-swap, .dc-react[aria-pressed="true"] { animation-duration: 1ms; animation-delay: 0ms; }
    .is-in .dc-scan-fill, .is-in .dc-sweep { animation: none; }
    .dc-stage * { transition-duration: 1ms !important; }
  }
`;

export function DiscPalette() {
  return <style dangerouslySetInnerHTML={{ __html: STYLES }} />;
}
