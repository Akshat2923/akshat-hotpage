//
//  art.tsx
//  What's printed on the tutorial case, word for word from `TutorialArt.swift`: black
//  type on white paper in the monospaced face, with the accent underline.
//
//  Sizes are in container units (cqw) of the sheet they're printed on.
//

import type { CaseArt } from "./Case3D";

// ── The app's paper ────────────────────────────────────────────────────────────

/** The accent underline under a printed line, thick enough to read at a texture's size. */
function Underlined({ children }: { children: React.ReactNode }) {
  return <span className="dc-print-underline">{children}</span>;
}

/** One page of the tutorial's manual (`ManualPage`): a kicker, a title, a line for each thing. */
function ManualPage({
  kicker,
  sections,
  footer,
}: {
  kicker?: string;
  sections: { title: string; lines: string[] }[];
  footer?: string;
}) {
  return (
    <div className="flex h-full flex-col bg-white p-[8cqw] text-black">
      {kicker && <p className="mb-[2.4cqw] text-[3.4cqw] font-medium uppercase tracking-[0.5em] opacity-50">{kicker}</p>}
      {sections.map((s, i) => (
        <div key={s.title} className={i ? "mt-[6cqw]" : ""}>
          <p className={`${i ? "text-[6.4cqw]" : "text-[8.6cqw]"} font-bold leading-[1.05]`}>{s.title}</p>
          <ul className="mt-[3cqw] space-y-[2.2cqw] text-[4cqw] leading-[1.3]">
            {s.lines.map((l) => (
              <li key={l} className="flex gap-[2cqw]">
                <span className="mt-[1.1cqw] h-[2cqw] w-[2cqw] shrink-0 bg-[#FAD02E]" />
                {l}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="flex-1" />
      {footer && <p className="text-[3.4cqw] font-medium opacity-50">{footer}</p>}
    </div>
  );
}

// ── The tutorial case, new in 1.4: its booklet is a manual for the app ──────────

export const TUTORIAL: CaseArt = {
  front: (
    <div className="flex h-full flex-col bg-white px-[9cqw] text-black">
      <div className="flex-1" />
      <p className="text-[5.2cqw]">Tutorial to</p>
      <p className="mt-[2cqw] text-[11.4cqw] font-bold leading-[1.04]">
        Disc
        <br />
        Collection.
      </p>
      <p className="mt-[6cqw] text-[4cqw] font-medium">
        <Underlined>
          <span className="opacity-50">Read the booklet</span>
        </Underlined>
      </p>
      <div className="flex-[2]" />
    </div>
  ),
  back: (
    <ManualPage
      kicker="Tutorial"
      sections={[
        {
          title: "Your Collection",
          lines: [
            "Layout shows the list, or every case's Front, Back, Spine or Inside.",
            "Add a case: its outside, its inside, then its booklet.",
            "Put your shelf on the Home Screen with the widget.",
            "Capture straight from Control Center or the Lock Screen.",
          ],
        },
      ]}
      footer="Delete this case and it's gone for good."
    />
  ),
  spine: <SpinePrint>TUTORIAL</SpinePrint>,
  booklet: (
    <ManualPage
      kicker="Tutorial"
      sections={[
        {
          title: "Controls",
          lines: [
            "Drag to turn the case.",
            "Tap it to open or close it.",
            "Pinch to zoom, and twist to roll it.",
            "Take the disc out and turn it over.",
            "Take the booklet out. Tap it to open it.",
          ],
        },
      ]}
    />
  ),
  pages: [
    <ManualPage
      key="2"
      sections={[
        {
          title: "Gallery",
          lines: [
            "Cases collectors have put on display, newest first.",
            "The heart puts it on your Wish List.",
            "Own It saves someone's case to capture later.",
            "Fire is for one you think is great.",
          ],
        },
      ]}
      footer="2"
    />,
    <ManualPage
      key="3"
      sections={[
        { title: "Stacks", lines: ["Every displayed case, as spines on shelves, A to Z."] },
        { title: "Profile", lines: ["Claim a Collector Tag, so collectors can find you."] },
      ]}
      footer="3"
    />,
  ],
  inside: (
    <div className="flex h-full items-end bg-white p-[8cqw] text-black">
      <p className="text-[3.4cqw] font-medium tracking-[0.3em] opacity-30">DISC COLLECTION</p>
    </div>
  ),
  label: <LabelPrint sub="TUTORIAL">DISC COLLECTION</LabelPrint>,
};

// ── Bits ──────────────────────────────────────────────────────────────────────

function SpinePrint({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`flex h-full items-center justify-center ${dark ? "bg-[#14121c] text-white" : "bg-white text-black"}`}>
      <span className="dc-spine-print">{children}</span>
    </div>
  );
}

function LabelPrint({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="absolute inset-x-0 top-[17%] text-center text-black">
      <p className="text-[10px] font-bold tracking-[0.2em]">{children}</p>
      {sub && <p className="mt-1 text-[8px] tracking-[0.3em] opacity-50">{sub}</p>}
    </div>
  );
}
