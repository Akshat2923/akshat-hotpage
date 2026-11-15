//
//  art.tsx
//  What's printed on the cases. All of it is invented, never a real cover: in the
//  app, the art is your photos of your copy.
//
//  Sizes are in container units (cqw) of the sheet they're printed on, so the same
//  print fits a case's sleeve, the flat scan, and a tile in the Gallery.
//

import type { CaseArt } from "./Case3D";

// ── The welcome case: onboarding's, word for word (`WelcomeArt.swift`) ──────────

export const WELCOME: CaseArt = {
  front: (
    <div className="flex h-full flex-col bg-white px-[9cqw] text-black">
      <div className="flex-1" />
      <p className="text-[5.4cqw]">Welcome to your</p>
      <p className="mt-[2cqw] text-[12.6cqw] font-bold leading-[1.02] tracking-[-0.02em]">
        Disc
        <br />
        Collection.
      </p>
      <p className="mt-[7cqw] text-[4.4cqw] font-medium opacity-50">Tap to open</p>
      <div className="flex-[2]" />
    </div>
  ),
  back: (
    <div className="flex h-full items-end justify-center bg-white pb-[11cqw] text-black">
      <p className="text-[3.6cqw] font-medium tracking-[0.3em]">DISC COLLECTION</p>
    </div>
  ),
  spine: <SpinePrint>DISC COLLECTION</SpinePrint>,
  booklet: (
    <div className="flex h-full flex-col justify-center gap-[5cqw] bg-white px-[9cqw] text-black">
      <p className="text-[12cqw] font-bold leading-none">Huh.</p>
      <p className="text-[6cqw] leading-snug">This case seems to be blank.</p>
      <p className="text-[6cqw] leading-snug">Try adding your own.</p>
    </div>
  ),
  label: <LabelPrint>DISC COLLECTION</LabelPrint>,
};

// ── "Your Copy": a game that doesn't exist, as someone's well-loved copy ─────────

function CoverArt({ banner }: { banner: string }) {
  return (
    <div className="dc-cover relative h-full overflow-hidden text-white">
      <div className="dc-cover-sky absolute inset-0" />
      <div className="dc-cover-sun absolute left-1/2 top-[44%] h-[58cqw] w-[58cqw] -translate-x-1/2 rounded-full" />
      <div className="dc-cover-sea absolute inset-x-0 bottom-0 h-[34%]" />
      <div className="dc-halftone absolute inset-0" />
      <div className="dc-scuff absolute inset-0" />

      <div className="absolute inset-x-0 top-0 flex h-[9.5%] items-center justify-between bg-black px-[4cqw]">
        <span className="text-[3.4cqw] font-bold tracking-[0.18em]">{banner}</span>
        <span className="text-[2.8cqw] tracking-[0.2em] opacity-60">EDITION 01</span>
      </div>

      <div className="absolute inset-x-0 bottom-[6cqw] px-[6cqw]">
        <p className="text-[3.2cqw] font-semibold tracking-[0.32em] opacity-80">SCUFFS INCLUDED</p>
        <p className="mt-[1cqw] text-[15.5cqw] font-black leading-[0.86] tracking-[-0.04em]">
          YOUR
          <br />
          COPY
        </p>
      </div>
    </div>
  );
}

function CoverBack() {
  return (
    <div className="relative flex h-full flex-col bg-[#14121c] px-[6cqw] pb-[5cqw] pt-[7cqw] text-white">
      <div className="grid grid-cols-3 gap-[2cqw]">
        {["#f5b041", "#e0603a", "#3b2a6b"].map((c) => (
          <div
            key={c}
            className="aspect-[4/3] rounded-[0.8cqw]"
            style={{ background: `linear-gradient(160deg, ${c}, #0f1638)` }}
          />
        ))}
      </div>
      <p className="mt-[6cqw] text-[6.2cqw] font-bold leading-[1.05] tracking-[-0.01em]">
        The one you
        <br />
        actually own.
      </p>
      <p className="mt-[3cqw] text-[3.5cqw] leading-[1.45] opacity-70">
        Not the stock art from a catalog. The edition you hunted down, the corner that got
        crushed in the mail, the sticker from the shop you bought it at.
      </p>
      <div className="flex-1" />
      <div className="flex items-end justify-between gap-[3cqw]">
        <div className="flex items-end gap-[2.5cqw]">
          <div className="flex h-[14cqw] w-[11cqw] flex-col items-center justify-center rounded-[0.8cqw] bg-white text-black">
            <span className="text-[6cqw] font-black leading-none">∞</span>
            <span className="mt-[0.6cqw] text-[1.8cqw] font-bold tracking-[0.1em]">REPLAYS</span>
          </div>
          <p className="dc-read-year text-[2.4cqw] leading-[1.45] opacity-60">
            © 2026 YOUR COPY.
            <br />
            ALL RIGHTS RESERVED.
          </p>
        </div>
        <div className="dc-barcode h-[11cqw] w-[24cqw] shrink-0" />
      </div>
    </div>
  );
}

function CoverBooklet() {
  return (
    <div className="relative h-full overflow-hidden bg-[#0f1638] text-white">
      <div className="dc-cover-sky absolute inset-0 opacity-70" />
      <div className="dc-halftone absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 top-[58%] bg-[#0b0b10]" />
      <div className="absolute inset-x-0 bottom-0 px-[7cqw] pb-[8cqw]">
        <p className="text-[3cqw] tracking-[0.3em] opacity-60">INSIDE THE SLEEVE</p>
        <p className="mt-[2cqw] text-[8cqw] font-bold leading-[1.02] tracking-[-0.02em]">
          Thanks for
          <br />
          keeping the disc.
        </p>
      </div>
    </div>
  );
}

export const YOUR_COPY: CaseArt = {
  front: <CoverArt banner="PS5" />,
  back: <CoverBack />,
  spine: <SpinePrint dark>YOUR COPY</SpinePrint>,
  booklet: <CoverBooklet />,
  label: <LabelPrint sub="DISC 1">YOUR COPY</LabelPrint>,
};

/** The same cover, on another platform's case. */
export function coverFor(banner: string) {
  return <CoverArt banner={banner} />;
}

/** The inside art, on its own. */
export const BOOKLET = <CoverBooklet />;

/** The flat scan's panels, for the capture section. */
export const SLEEVE = { front: <CoverArt banner="PS5" />, back: <CoverBack />, spine: <SpinePrint dark>YOUR COPY</SpinePrint> };

// ── The app itself, as a retail back cover ─────────────────────────────────────

export const RETAIL: CaseArt = {
  ...WELCOME,
  back: (
    <div className="flex h-full flex-col bg-white px-[8cqw] py-[9cqw] text-black">
      <p className="text-[7.4cqw] font-bold tracking-[-0.01em]">DISC COLLECTION</p>
      <p className="mt-[2cqw] text-[5.2cqw] leading-snug">
        A photo is flat.
        <br />
        Your case isn&apos;t.
      </p>
      <ul className="mt-[6cqw] space-y-[1.6cqw] text-[3.9cqw] leading-snug">
        <li>■ Turn it, open it, take the disc out</li>
        <li>■ Two photos, read on your phone</li>
        <li>■ A private log in your own iCloud</li>
        <li>■ A gallery with no counts</li>
        <li>■ Every case on display, A to Z</li>
        <li>■ Widgets for your Home Screen</li>
      </ul>
      <div className="flex-1" />
      <div className="flex items-end justify-between gap-[3cqw]">
        <p className="text-[2.8cqw] font-medium leading-[1.5] tracking-[0.08em] opacity-70">
          IPHONE · IPAD
          <br />
          NO ACCOUNTS · NO ADS
          <br />
          NO TRACKING
        </p>
        <div className="flex flex-col items-center gap-[1cqw]">
          <div className="dc-barcode h-[11cqw] w-[24cqw]" />
          <p className="text-[2.4cqw] tracking-[0.2em]">APP STORE</p>
        </div>
      </div>
    </div>
  ),
};

// ── Bits ──────────────────────────────────────────────────────────────────────

export function SpinePrint({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`flex h-full items-center justify-center ${dark ? "bg-[#14121c] text-white" : "bg-white text-black"}`}>
      <span className="dc-spine-print">{children}</span>
    </div>
  );
}

function LabelPrint({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="absolute inset-x-0 top-[17%] text-center text-black">
      <p className="text-[11px] font-bold tracking-[0.22em]">{children}</p>
      {sub && <p className="mt-1 text-[8px] tracking-[0.3em] opacity-50">{sub}</p>}
    </div>
  );
}

/** A used-game shop's price tag, stuck on the plastic over the cover. */
export function PriceSticker() {
  return (
    <div className="dc-price">
      <span className="text-[8px] font-bold tracking-[0.12em]">PRE-OWNED</span>
      <span className="text-[17px] font-black leading-none">$14.99</span>
    </div>
  );
}
