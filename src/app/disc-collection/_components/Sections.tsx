//
//  Sections.tsx
//  The page's still pieces: the two capture photos, a log entry, and Stacks. Server
//  rendered; the capture scan plays once, when `Reveal` sees it.
//

import { Reveal } from "./Reveal";
import { BOOKLET, SLEEVE } from "./art";
import { plasticVars } from "../_lib/plastic";
import { GAME_CASES, MOVIE_CASES } from "../_lib/disc-data";

// ── Capture ───────────────────────────────────────────────────────────────────

function Corners() {
  return (
    <>
      <span className="dc-corner left-[-3px] top-[-3px] border-l-[3px] border-t-[3px]" />
      <span className="dc-corner right-[-3px] top-[-3px] border-r-[3px] border-t-[3px]" />
      <span className="dc-corner bottom-[-3px] left-[-3px] border-b-[3px] border-l-[3px]" />
      <span className="dc-corner bottom-[-3px] right-[-3px] border-b-[3px] border-r-[3px]" />
    </>
  );
}

function ReadBox({ tag, className, delay }: { tag: string; className: string; delay: number }) {
  return (
    <span className={`dc-box ${className}`} style={{ "--d": `${delay}ms` } as React.CSSProperties}>
      <em>{tag}</em>
    </span>
  );
}

const READS = [
  ["TITLE", "Your Copy", "off the spine"],
  ["PLATFORM", "PlayStation 5", "off the banner"],
  ["YEAR", "2026", "off the small print"],
];

export function CaptureDemo() {
  return (
    <Reveal className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
      <div className="space-y-7">
        <figure>
          <figcaption className="dc-mono mb-3 text-[10.5px] tracking-[0.2em] text-[var(--dc-faint)]">
            PHOTO 1 · THE OUTSIDE, OPENED FLAT
          </figcaption>
          <div className="dc-sleeve">
            <div className="dc-sheet" style={{ flex: 135 }}>
              {SLEEVE.back}
              <ReadBox tag="YEAR" className="bottom-[5%] left-[26%] h-[9%] w-[40%]" delay={2500} />
            </div>
            <div className="dc-sheet" style={{ flex: 14 }}>
              {SLEEVE.spine}
              <ReadBox tag="TITLE" className="inset-x-[8%] bottom-[30%] top-[30%]" delay={2100} />
            </div>
            <div className="dc-sheet" style={{ flex: 135 }}>
              {SLEEVE.front}
              <ReadBox tag="PLATFORM" className="left-[2%] top-[1%] h-[8%] w-[22%]" delay={2300} />
            </div>
            <span className="dc-scan-fill" />
            <span className="dc-sweep" />
            <Corners />
          </div>
        </figure>

        <figure className="dc-rv" style={{ "--d": "300ms" } as React.CSSProperties}>
          <figcaption className="dc-mono mb-3 text-[10.5px] tracking-[0.2em] text-[var(--dc-faint)]">
            PHOTO 2 · THE INSIDE
          </figcaption>
          <div className="dc-sleeve" style={plasticVars({ color: "#2980FF", translucent: true })}>
            <div className="dc-sheet" style={{ flex: 135 }}>
              {BOOKLET}
            </div>
            <div className="dc-sheet dc-sheet-plastic" style={{ flex: 14 }} />
            <div className="dc-sheet dc-sheet-plastic flex items-center justify-center" style={{ flex: 135 }}>
              <span className="dc-flat-disc">
                <span>YOUR COPY</span>
              </span>
            </div>
          </div>
        </figure>
      </div>

      <div>
        <ol className="space-y-6">
          {[
            ["Scan the outside, opened flat.", "Apple's document scanner finds the corners. Or use the camera, or a photo you already took."],
            ["Then the inside.", "The booklet, the tray, whatever's printed under the disc."],
            ["That's the case.", "Each photo is flattened to the case's exact millimeters, so the art lands where the printer put it."],
          ].map(([title, body], i) => (
            <li key={title} className="dc-rv flex gap-4" style={{ "--d": `${200 + i * 120}ms` } as React.CSSProperties}>
              <span className="dc-mono pt-[3px] text-[12px] text-[var(--dc-faint)]">0{i + 1}</span>
              <div>
                <p className="text-[18px] font-semibold tracking-[-0.01em]">{title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-[var(--dc-muted)]">{body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="dc-card mt-9 rounded-[22px] p-5">
          <p className="dc-mono text-[10.5px] tracking-[0.2em] text-[var(--dc-faint)]">READ OFF THE CASE</p>
          <dl className="mt-3 divide-y divide-[var(--dc-line)]">
            {READS.map(([key, value, from], i) => (
              <div
                key={key}
                className="dc-read flex items-baseline justify-between gap-3 py-2.5"
                style={{ "--d": `${2700 + i * 220}ms` } as React.CSSProperties}
              >
                <dt className="dc-mono text-[10.5px] tracking-[0.16em] text-[var(--dc-faint)]">{key}</dt>
                <dd className="text-right">
                  <span className="text-[16px] font-semibold">{value}</span>
                  <span className="ml-2 hidden text-[12px] text-[var(--dc-faint)] sm:inline">{from}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[13px] text-[var(--dc-muted)]">
            Read on your iPhone or iPad, never on a server.
          </p>
        </div>
      </div>
    </Reveal>
  );
}

// ── The log ───────────────────────────────────────────────────────────────────

export function LogCard() {
  return (
    <div className="dc-index mx-auto w-full max-w-[460px] rotate-[-1.2deg]">
      <div className="flex items-baseline justify-between border-b-2 border-[#d6453d] pb-2">
        <p className="dc-mono text-[22px] font-bold tracking-[-0.02em]">CASE #214</p>
        <p className="dc-mono text-[10px] tracking-[0.16em] opacity-55">ADDED NOV 3, 2026</p>
      </div>
      <div className="dc-ruled pt-1">
        <p className="text-[21px] font-bold leading-[32px] tracking-[-0.01em]">
          Your Copy <span className="text-[14px] font-medium opacity-50">PlayStation 5</span>
        </p>
        <div className="flex items-center justify-between leading-[32px]">
          <span className="dc-mono text-[10px] tracking-[0.16em] opacity-55">SCORE</span>
          <span className="flex gap-[3px]" aria-label="9 out of 10">
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} className={`h-[11px] w-[11px] rounded-[2px] ${i < 9 ? "bg-black" : "border border-black/30"}`} />
            ))}
          </span>
        </div>
        <div className="flex items-center justify-between leading-[32px]">
          <span className="dc-mono text-[10px] tracking-[0.16em] opacity-55">PLAYED</span>
          <span className="text-[15px] font-semibold">41 hrs · Finished</span>
        </div>
        <p className="dc-mono text-[10px] leading-[32px] tracking-[0.16em] opacity-55">REVIEW</p>
        <p className="dc-hand text-[19px] leading-[32px]">
          Still the best ending I&apos;ve played. Booklet&apos;s a little bent from the move, but
          that&apos;s mine too.
        </p>
      </div>
    </div>
  );
}

// ── Stacks ────────────────────────────────────────────────────────────────────

const FAMILIES = [...GAME_CASES, ...MOVIE_CASES];

/** The same shelf every time: a little arithmetic in place of randomness. */
function shelf(seed: number, count: number) {
  return Array.from({ length: count }, (_, i) => {
    const n = (seed * 31 + i * 17 + i * i * 7) % FAMILIES.length;
    return FAMILIES[n];
  });
}

const ROWS: { letter: string; spines: number; seed: number; yours?: number }[] = [
  { letter: "W", spines: 14, seed: 3 },
  { letter: "X", spines: 5, seed: 8 },
  { letter: "Y", spines: 16, seed: 5, yours: 6 },
  { letter: "Z", spines: 9, seed: 11 },
];

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#".split("");

export function StacksStrip() {
  return (
    <div className="dc-card relative overflow-hidden rounded-[28px] px-5 pb-6 pt-5 sm:px-7">
      <div className="flex items-baseline justify-between">
        <p className="text-[19px] font-bold tracking-[-0.01em]">Stacks</p>
        <p className="dc-mono text-[10px] tracking-[0.16em] text-[var(--dc-faint)]">EVERY CASE ON DISPLAY, A TO Z</p>
      </div>

      <div className="mt-4 flex gap-3">
        <div className="min-w-0 flex-1 space-y-4">
          {ROWS.map(({ letter, spines, seed, yours }) => (
            <div key={letter}>
              <p className="dc-mono mb-1.5 text-[11px] font-bold text-[var(--dc-faint)]">{letter}</p>
              <div className="dc-stack-row">
                {shelf(seed, spines).map((f, i) => {
                  const isYours = i === yours;
                  return (
                    <span
                      key={i}
                      className={`dc-stack-spine ${isYours ? "is-yours" : ""}`}
                      style={
                        {
                          "--c": isYours ? "#2980FF" : f.plastic,
                          "--h": `${isYours ? 89 : (f.height / 190) * 100}%`,
                        } as React.CSSProperties
                      }
                    >
                      {isYours && <em>Your Copy</em>}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between py-1" aria-hidden>
          {LETTERS.map((l) => (
            <span
              key={l}
              className={`dc-mono text-center text-[8.5px] leading-none ${l === "Y" ? "font-bold text-[var(--dc-ink)]" : "text-[var(--dc-faint)]"}`}
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
