// The page's own palette and styles, mounted only while the page is, the way Zoomie's
// are. It's the app's: true black, the accent yellow (#FAD02E, `AccentColor`), and the
// monospaced face the whole app is set in (`.fontDesign(.monospaced)`). Paper is
// white with black ink, the way the app prints its own cases. Always dark: the app's
// studio has one lighting setup, and so does this page.
//
// Everything that moves here moves by transform or opacity only, so the compositor
// does the work and the text never repaints mid-animation.

const STYLES = `
  :root, .dark {
    --dc-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
    --dc-sans: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
    --dc-bg: #000;
    --dc-band: #0a0a0b;
    --dc-raise: #1c1c1e;
    --dc-raise-2: #2c2c2e;
    --dc-line: rgba(255,255,255,.1);
    --dc-text: #fff;
    --dc-muted: rgba(235,235,245,.62);
    --dc-faint: rgba(235,235,245,.34);
    --dc-accent: #FAD02E;
    --dc-spot: rgba(255,255,255,.085);
    --dc-shadow: rgba(0,0,0,.9);
    --dc-glass: rgba(36,36,38,.78);
    --dc-seg: rgba(118,118,128,.24);
    --dc-seg-on: rgba(99,99,102,.9);
    --dc-ink: #FAD02E;
  }
  .light-background, .dark-background { display: none !important; }
  html, body { background: #000 !important; color-scheme: dark; }
  /* The site's bar, over the page's black whatever the site's theme. */
  header { color: #fff; }
  header .nav-link:hover, header button:hover { background-color: rgba(255,255,255,.1) !important; }
  ::selection { background: #FAD02E; color: #000; }

  .dc-page { font-family: var(--dc-mono); color: var(--dc-text); -webkit-font-smoothing: antialiased; font-size: 15px; }
  .dc-page :focus-visible { outline: 2px solid var(--dc-accent); outline-offset: 3px; border-radius: 6px; }
  .dc-accent { color: var(--dc-accent); }
  .dc-h1 { font-size: clamp(30px, 4.3vw, 54px); font-weight: 700; line-height: 1.04; letter-spacing: -.035em; }
  .dc-h2 { text-wrap: balance; font-size: clamp(28px, 3.9vw, 46px); font-weight: 700; line-height: 1.08; letter-spacing: -.03em; }
  .dc-lede { text-wrap: pretty; font-size: clamp(15px, 1.3vw, 16.5px); line-height: 1.72; color: var(--dc-muted); }
  .dc-small { font-size: 13px; line-height: 1.6; color: var(--dc-muted); }
  .dc-caps { font-size: 11px; letter-spacing: .2em; text-transform: uppercase; color: var(--dc-faint); }

  .dc-chev { display: inline-block; width: .5em; height: .82em; margin-left: .35em; color: var(--dc-accent); vertical-align: -.04em;
    transition: transform .25s cubic-bezier(.2,.9,.3,1.3); }
  .dc-link { display: inline-flex; align-items: baseline; font-weight: 600; color: var(--dc-text); }
  .dc-link:hover .dc-chev { transform: translateX(3px); }

  /* The printed accent underline (\`WelcomeArt\`'s "Tap to open"). */
  .dc-print-underline { padding-bottom: .22em; background: linear-gradient(#FAD02E, #FAD02E) left bottom / 100% .16em no-repeat; }
  .dc-mark { background: linear-gradient(#FAD02E, #FAD02E) left 92% / 100% .14em no-repeat; padding-bottom: .06em; }

  /* The softbox: a pool of light from above, fixed to the section, never animated. */
  .dc-softbox { position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(50% 58% at 72% 40%, var(--dc-spot), transparent 72%); }
  @media (max-width: 767px) { .dc-softbox { background: radial-gradient(90% 42% at 50% 66%, var(--dc-spot), transparent 72%); } }

  /* Fade up once, the first time a block is seen. */
  [data-reveal] .dc-rv { opacity: 0; transform: translate3d(0, 18px, 0);
    transition: opacity 800ms ease, transform 900ms cubic-bezier(.2,.8,.2,1); transition-delay: var(--d, 0ms); }
  [data-reveal].is-in .dc-rv { opacity: 1; transform: none; }


  /* ── The case ─────────────────────────────────────────────────────────── */
  .dc-stage { perspective: 1600px; }
  .dc-floor { position: absolute; left: 18%; right: 18%; bottom: 7%; height: 9%;
    background: radial-gradient(closest-side, rgba(255,255,255,.06), transparent); transition: opacity .7s; }
  .dc-rig { position: relative; transform-style: preserve-3d; }
  .dc-sway { animation: dc-sway 11s ease-in-out infinite; transform-style: preserve-3d; }
  @keyframes dc-sway { 0%, 100% { transform: rotateY(-11deg); } 50% { transform: rotateY(13deg); } }
  .dc-twirl { animation: dc-twirl 1600ms cubic-bezier(.45,.05,.25,1) both; }
  @keyframes dc-twirl { from { transform: rotateY(0); } to { transform: rotateY(360deg); } }

  .dc-case, .dc-lid, .dc-disc { position: relative; transform-style: preserve-3d; }
  .dc-lid { position: absolute; inset: 0; transform-origin: 0 50%; }
  .dc-face, .dc-edge, .dc-disc-face { position: absolute; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
  .dc-face { inset: 0; border-radius: 7px; overflow: hidden; }
  .dc-shell { background-color: var(--p); transition: background-color 700ms ease;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), inset 0 1px 14px rgba(255,255,255,.14); }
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
    font-size: 58cqw; font-weight: 700; letter-spacing: .2em; }

  /* The booklet: in its clips on the lid's inside, out, and open (new in 1.4). */
  .dc-booklet-mount { position: absolute; inset: 0; transform: rotateY(180deg); transform-style: preserve-3d; pointer-events: none; }
  .dc-booklet { position: absolute; transform-style: preserve-3d; }
  .dc-leaf { position: absolute; inset: 0; transform-origin: 0 50%; transform-style: preserve-3d; }
  .dc-bpage { position: absolute; inset: 0; overflow: hidden; border-radius: 1px 3px 3px 1px; background: #fff;
    container-type: inline-size; backface-visibility: hidden; -webkit-backface-visibility: hidden;
    box-shadow: 0 0 0 1px rgba(0,0,0,.1), 0 14px 30px -10px rgba(0,0,0,.5); }
  .dc-bpage-cover { transform: translateZ(1px); }
  .dc-bpage-back { transform: rotateY(180deg) translateZ(1px); border-radius: 3px 1px 1px 3px; }
  .dc-bpage-back::after, .dc-booklet > .dc-bpage::after { content: ""; position: absolute; top: 0; bottom: 0; width: 12%; pointer-events: none; }
  .dc-bpage-back::after { right: 0; background: linear-gradient(270deg, rgba(0,0,0,.16), transparent); }
  .dc-booklet > .dc-bpage::after { left: 0; background: linear-gradient(90deg, rgba(0,0,0,.16), transparent); }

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
  @media (hover: hover) {
    .dc-data::before { animation: none; transform: rotate(calc(var(--gx, .4) * 300deg + var(--gy, .5) * 60deg));
      transition: transform 500ms cubic-bezier(.2,.8,.2,1); }
  }
  .dc-data::after { content: ""; position: absolute; inset: 0; border-radius: 50%;
    background: radial-gradient(circle, transparent 0 7.5%, rgba(255,255,255,.8) 7.6% 18%, transparent 18.2%); }
  @keyframes dc-spin { to { transform: rotate(360deg); } }

  /* ── Controls and cards ───────────────────────────────────────────────── */
  .dc-pill { display: inline-flex; align-items: center; gap: 6px; border-radius: 999px; padding: 8px 16px;
    font-size: 12.5px; font-weight: 500; color: var(--dc-muted); box-shadow: inset 0 0 0 1px var(--dc-line);
    transition: color .2s, background-color .2s; }
  .dc-pill:hover { color: var(--dc-text); background: var(--dc-seg); }
  .dc-button { display: inline-flex; align-items: center; gap: 8px; border-radius: 999px; padding: 11px 20px;
    font-size: 14px; font-weight: 600; background: var(--dc-accent); color: #000;
    transition: transform .2s cubic-bezier(.2,.9,.3,1.4), filter .2s; }
  .dc-button:hover { transform: translateY(-1px); filter: brightness(1.05); }
  .dc-button:active { transform: scale(.96); }
  .dc-button-quiet { background: var(--dc-raise-2); color: var(--dc-text); }
  .dc-quiet { font-size: 10.5px; letter-spacing: .2em; color: var(--dc-faint); transition: color .2s; }
  .dc-quiet:hover { color: var(--dc-text); }

  /* ── What's New: a paper insert, the slip that falls out of a new case ── */
  .dc-insert { background: #fff; color: #000; border-radius: 3px; padding: clamp(22px, 3.4vw, 40px);
    box-shadow: 0 1px 0 rgba(255,255,255,.4) inset, 0 50px 90px -40px rgba(0,0,0,1), 0 0 0 1px rgba(0,0,0,.05);
    transform: rotate(-1.3deg); }
  .dc-insert li a:hover { background: linear-gradient(#FAD02E, #FAD02E) left 92% / 100% .14em no-repeat; }
  .dc-square { display: inline-block; width: .62em; height: .62em; background: #FAD02E; flex-shrink: 0; }

  /* A picture from the app, edge to edge, melting into the page's black. */
  .dc-bleed { max-width: min(1500px, 88vh); margin-left: auto; margin-right: auto;
    -webkit-mask: linear-gradient(transparent, #000 14%, #000 84%, transparent), linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent);
    -webkit-mask-composite: source-in; mask: linear-gradient(transparent, #000 14%, #000 84%, transparent), linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); mask-composite: intersect; }

  /* ── The closing band, the App Store screenshots' yellow ──────────────── */
  .dc-yellow { background: var(--dc-accent); color: #000; }
  .dc-yellow ::selection { background: #000; color: #FAD02E; }

  @media (prefers-reduced-motion: reduce) {
    .dc-sway, .dc-data::before, .dc-twirl { animation: none; }
    .dc-shell::after, .dc-data::before { transition: none; }
    [data-reveal] .dc-rv { transform: none; transition-duration: 1ms; }
    .dc-stage * { transition-duration: 1ms !important; transition-delay: 0ms !important; }
  }
`;

export function DiscPalette() {
  return <style dangerouslySetInnerHTML={{ __html: STYLES }} />;
}
