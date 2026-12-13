import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import { CopyEmail } from "@/components/CopyEmail";
import icon from "@/assets/Disc-Collection/Disc Collection-iOS-Default-128@2x.png";

import { DiscPalette } from "./_components/DiscPalette";
import { Case3D } from "./_components/Case3D";
import { CaseDemo } from "./_components/CaseDemo";
import { PlasticShelf } from "./_components/PlasticShelf";
import { GalleryDemo } from "./_components/GalleryDemo";
import { CaptureDemo, LogCard, StacksStrip } from "./_components/Sections";
import { Reveal } from "./_components/Reveal";
import { SoundToggle } from "./_components/SoundToggle";
import { RETAIL, WELCOME } from "./_components/art";
import { APP_STORE_URL, STACK } from "./_lib/disc-data";

export const metadata: Metadata = {
  title: "Disc Collection",
  description:
    "A photo is flat. Your case isn't. Take two photos of a game, movie or CD you own and turn it into a 3D case you can open, with your copy's art on it.",
};

function AppStoreBadge() {
  const badge = (color: "black" | "white") =>
    `https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/${color}/en-us?releaseDate=1774396800`;
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block shrink-0 transition-transform hover:-translate-y-0.5 active:scale-95"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={badge("black")}
        alt="Download Disc Collection on the App Store"
        width={180}
        height={60}
        className="h-[54px] w-auto object-contain dark:hidden"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={badge("white")}
        alt=""
        aria-hidden="true"
        width={180}
        height={60}
        className="hidden h-[54px] w-auto object-contain dark:block"
      />
    </a>
  );
}

/** A chapter's heading: a catalog number, a title, and a line under it. */
function Heading({
  number,
  kicker,
  title,
  children,
  center = false,
}: {
  number: string;
  kicker: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="dc-eyebrow dc-rv">
        {number} · {kicker}
      </p>
      <h2 className="dc-h2 dc-rv mt-4" style={{ "--d": "80ms" } as React.CSSProperties}>
        {title}
      </h2>
      {children && (
        <p className="dc-lede dc-rv mt-5" style={{ "--d": "160ms" } as React.CSSProperties}>
          {children}
        </p>
      )}
    </div>
  );
}

const IN_THE_BOX = [
  ["Widgets", "Your newest covers, open cases or a shelf of spines on your Home Screen, in every size."],
  ["Capture from anywhere", "Control Center, the Lock Screen or the Action button."],
  ["Share any side", "An image of any case from any side, or an animation of it, ready to post."],
  ["What you paid", "Add a price to any case and see your Total Paid. Keep prices private, or show them on your shelf."],
  ["Games, movies and music", "Each in their own tab, every case numbered as you add it."],
  ["In your room", "Place a case at life size with augmented reality, or stand your whole shelf there."],
  ["iPhone and iPad", "Your collection and wish list follow you, through your own iCloud."],
];

const LINKS = [
  { label: "GitHub", href: "https://github.com/Akshat2923", Icon: GitHubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akshatsaladi/", Icon: LinkedInIcon },
];

const section = "relative mx-auto max-w-6xl px-5 sm:px-8";

export default function DiscCollectionPage() {
  return (
    <>
      <DiscPalette />
      <div
        className="dc-page relative z-10 -mb-10 -mt-10 overflow-x-clip bg-[var(--dc-bg)]"
        style={{ marginLeft: "calc(50% - 50vw)", marginRight: "calc(50% - 50vw)" }}
      >
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <div className="dc-softbox" />
          <Reveal className={`${section} grid items-center gap-2 pb-16 pt-12 md:grid-cols-[1.1fr_1fr] md:gap-8 md:pb-24 md:pt-20`}>
            <div>
              <p className="dc-rv flex items-center gap-3 text-[13px] font-medium text-[var(--dc-muted)]">
                <Image src={icon} alt="" width={32} height={32} className="h-8 w-8 rounded-[8px] shadow-sm" priority />
                Disc Collection · for iPhone and iPad
              </p>
              <h1 className="dc-h1 dc-rv mt-7" style={{ "--d": "80ms" } as React.CSSProperties}>
                A photo is flat.
                <br />
                <span className="text-[var(--dc-faint)]">Your case isn&apos;t.</span>
              </h1>
              <p className="dc-lede dc-rv mt-7 max-w-md" style={{ "--d": "180ms" } as React.CSSProperties}>
                Take two photos of a game, movie or CD you own. Get it back as a 3D case you can turn,
                open and take the disc out of. Your edition, your scuffs, your copy.
              </p>
              <div className="dc-rv mt-8 flex flex-wrap items-center gap-5" style={{ "--d": "260ms" } as React.CSSProperties}>
                <AppStoreBadge />
                <p className="dc-mono text-[10.5px] leading-relaxed tracking-[0.16em] text-[var(--dc-faint)]">
                  NO ACCOUNTS · NO ADS
                  <br />
                  NO TRACKING
                </p>
              </div>
            </div>

            <div className="dc-rv relative mx-auto w-full max-w-[520px]" style={{ "--d": "120ms" } as React.CSSProperties}>
              <Case3D plastic={{ color: "#0b0b0b" }} art={WELCOME} sway aspect="1 / 1" />
              <div className="-mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                <p className="dc-mono text-[10.5px] tracking-[0.2em] text-[var(--dc-faint)]">DRAG TO TURN · TAP TO OPEN</p>
                <SoundToggle />
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Capture ──────────────────────────────────────────────────────── */}
        <section className="border-t border-[var(--dc-line)] bg-[var(--dc-band)] py-24 sm:py-32">
          <div className={section}>
            <Reveal>
              <Heading number="01" kicker="CAPTURE" title="Two photos. That's it.">
                No barcode lookup, no stock art from a catalog. You photograph the case on your
                shelf, and the app reads it.
              </Heading>
            </Reveal>
            <div className="mt-14 sm:mt-20">
              <CaptureDemo />
            </div>
          </div>
        </section>

        {/* ── Your copy, in 3D ─────────────────────────────────────────────── */}
        <section className="relative overflow-hidden py-24 sm:py-32">
          <div className="dc-softbox" style={{ backgroundPosition: "center" }} />
          <div className={section}>
            <Reveal>
              <Heading number="02" kicker="YOUR COPY" title={<>Pick it up.</>} center>
                Turn it over, open it, lift the disc or game card out, pinch to zoom in on any detail. In the
                app it&apos;s built from your photos, so the crushed corner and the shop&apos;s
                price tag come with it. Try it
                here with a photo of one of your own covers.
              </Heading>
            </Reveal>
            <div className="mt-6 sm:mt-10">
              <CaseDemo />
            </div>
          </div>
        </section>

        {/* ── Plastics ─────────────────────────────────────────────────────── */}
        <section className="border-t border-[var(--dc-line)] bg-[var(--dc-band)] py-24 sm:py-32">
          <div className={section}>
            <Reveal>
              <Heading number="03" kicker="THE PLASTIC" title="Every platform ships in its own case.">
                Its size, its thickness, its plastic, translucent or solid, down to
                steelbooks in gloss or matte and Nintendo game-card cases. Even the
                disc&apos;s rainbow changes between DVD and Blu-ray.
              </Heading>
            </Reveal>
            <div className="mt-12 sm:mt-16">
              <PlasticShelf />
            </div>
          </div>
        </section>

        {/* ── The log ──────────────────────────────────────────────────────── */}
        <section className="py-24 sm:py-32">
          <Reveal className={`${section} grid items-center gap-14 md:grid-cols-2 md:gap-16`}>
            <div>
              <Heading number="04" kicker="THE LOG" title="Numbered, like a real catalog.">
                A score out of 10, hours played, finished, watched or listened, and a review in your own
                words. Every case gets a number as you add it. It&apos;s yours, synced through
                your own iCloud.
              </Heading>
            </div>
            <div className="dc-rv" style={{ "--d": "200ms" } as React.CSSProperties}>
              <LogCard />
            </div>
          </Reveal>
        </section>

        {/* ── The Gallery ──────────────────────────────────────────────────── */}
        <section className="border-t border-[var(--dc-line)] bg-[var(--dc-band)] py-24 sm:py-32">
          <div className={section}>
            <Reveal>
              <Heading number="05" kicker="THE GALLERY" title="Social, without the scoreboard.">
                Everyone&apos;s cases, newest first, each one able to lead with an animation:
                a twirl, a flip, the case opening, the disc coming out. Every one is a real
                copy on someone&apos;s shelf. Give the ones you love a flame, and become a
                Regular at the shelves you like to see just theirs.
              </Heading>
              <p
                className="dc-rv mt-8 flex flex-wrap gap-x-6 gap-y-1 text-[clamp(22px,3vw,30px)] font-bold tracking-[-0.02em]"
                style={{ "--d": "240ms" } as React.CSSProperties}
              >
                <span className="dc-strike">Follower counts</span>
                <span className="dc-strike">Like counts</span>
                <span className="dc-strike">An algorithm</span>
              </p>
            </Reveal>

            <div className="mt-14 sm:mt-20">
              <GalleryDemo />
            </div>

            <Reveal className="mt-20 grid items-center gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] md:gap-14">
              <div className="dc-rv">
                <p className="text-[clamp(24px,3vw,32px)] font-bold leading-tight tracking-[-0.02em]">
                  Browse it like a record store.
                </p>
                <p className="mt-3 text-[16px] leading-relaxed text-[var(--dc-muted)]">
                  Stacks files every case on display as a spine, A to Z. Hold a shelf and slide
                  along it to pull one out. Search finds every copy of a title or a collector by
                  their tag, and tapping a collector shows you their whole shelf.
                </p>
              </div>
              <div className="dc-rv" style={{ "--d": "150ms" } as React.CSSProperties}>
                <StacksStrip />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Private ──────────────────────────────────────────────────────── */}
        <section className="py-24 sm:py-32">
          <Reveal className={section}>
            <p className="dc-eyebrow dc-rv">06 · PRIVATE BY DEFAULT</p>
            <p className="dc-rv mt-5 text-[clamp(44px,9vw,112px)] font-extrabold leading-[0.92] tracking-[-0.05em]" style={{ "--d": "80ms" } as React.CSSProperties}>
              No accounts.
              <br />
              No ads.
              <br />
              <span className="text-[var(--dc-faint)]">No tracking.</span>
            </p>
            <div className="dc-rv mt-10 grid max-w-4xl gap-6 text-[15px] leading-relaxed text-[var(--dc-muted)] sm:grid-cols-3" style={{ "--d": "180ms" } as React.CSSProperties}>
              <p>Your collection and wish list sync through your own iCloud. There&apos;s no server of mine in the middle.</p>
              <p>Titles are read off your photos on your device, by Apple&apos;s on-device model.</p>
              <p>In the Gallery you&apos;re a collector number, or a Collector Tag if you choose one. Never your name.</p>
            </div>
          </Reveal>
        </section>

        {/* ── In the box ───────────────────────────────────────────────────── */}
        <section className="border-t border-[var(--dc-line)] bg-[var(--dc-band)] py-24 sm:py-28">
          <Reveal className={section}>
            <p className="dc-eyebrow dc-rv">07 · ALSO IN THE BOX</p>
            <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {IN_THE_BOX.map(([title, body], i) => (
                <li key={title} className="dc-rv flex gap-3" style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                  <span className="mt-[7px] h-2.5 w-2.5 shrink-0 bg-[var(--dc-text)]" />
                  <div>
                    <p className="text-[17px] font-semibold tracking-[-0.01em]">{title}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-[var(--dc-muted)]">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* ── Get it ───────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden py-20 sm:py-28">
          <div className="dc-softbox" />
          <Reveal className={`${section} grid items-center gap-6 md:grid-cols-2 md:gap-10`}>
            <div className="dc-rv mx-auto w-full max-w-[440px] md:order-2">
              <Case3D plastic={{ color: "#0b0b0b" }} art={RETAIL} pose="back" sway aspect="1 / 1" />
            </div>
            <div className="dc-rv" style={{ "--d": "100ms" } as React.CSSProperties}>
              <p className="dc-h2">Put your shelf on display.</p>
              <p className="dc-lede mt-5 max-w-md">
                Disc Collection is on the App Store for iPhone and iPad. It&apos;s a hobby project,
                built by one person who owns too many discs.
              </p>
              <div className="mt-8">
                <AppStoreBadge />
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Credits and footer ───────────────────────────────────────────── */}
        <footer className="border-t border-[var(--dc-line)] bg-[var(--dc-band)]">
          <div className={`${section} py-16 sm:py-20`}>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
              <div>
                <p className="dc-eyebrow">CREDITS</p>
                <p className="mt-4 text-[22px] font-bold leading-tight tracking-[-0.02em]">
                  Apple frameworks, end to end.
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--dc-muted)]">
                  No third-party code. Designed and built by Akshat Saladi. Feedback welcome, good
                  or bad.
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {LINKS.map(({ label, href, Icon }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="dc-pill">
                      {label}
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                  <CopyEmail className="dc-pill" icon={<EmailIcon className="h-4 w-4" />} />
                  <Link href="/disc-collection/privacy" className="dc-pill">
                    Privacy Policy
                  </Link>
                </div>
              </div>
              <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {STACK.map(([name, purpose]) => (
                  <div key={name}>
                    <dt className="dc-mono text-[11px] font-bold tracking-[0.12em]">{name.toUpperCase()}</dt>
                    <dd className="mt-1 text-[13.5px] leading-snug text-[var(--dc-muted)]">{purpose}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-16 border-t border-[var(--dc-line)] pt-6 text-[11.5px] leading-relaxed text-[var(--dc-faint)]">
              Disc Collection isn&apos;t affiliated with or endorsed by any game publisher, film
              studio, record label or platform maker. The app ships with no cover art: every case shows photos
              its owner took of their own copy, and the artwork in them belongs to its copyright
              holders. The covers on this page are made up. PlayStation, Xbox, Wii, GameCube,
              Nintendo Switch, Nintendo DS, Nintendo 3DS, Blu-ray, DVD and other names are trademarks of their owners, used
              only to identify what a case is.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
