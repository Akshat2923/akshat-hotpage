import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import { CopyEmail } from "@/components/CopyEmail";
import icon from "@/assets/Disc-Collection/Disc Collection-iOS-ClearLight-128@3x.png";
import captureOutside from "@/assets/Disc-Collection/capture-outside.jpg";
import captureInside from "@/assets/Disc-Collection/capture-inside.jpg";
import discOut from "@/assets/Disc-Collection/disc-out.jpg";
import themeMusic from "@/assets/Disc-Collection/theme-music.jpg";
import gallery from "@/assets/Disc-Collection/gallery.jpg";
import shelf from "@/assets/Disc-Collection/shelf.jpg";

import { DiscPalette } from "./_components/DiscPalette";
import { HeroCase } from "./_components/HeroCase";
import { Chevron } from "./_components/Chevron";
import { Reveal } from "./_components/Reveal";
import { APP_STORE_URL, VERSION, WHATS_NEW } from "./_lib/disc-data";

export const metadata: Metadata = {
  title: "Disc Collection for iOS",
  description:
    "A photo is flat. Your case isn't. Take two photos of a game, movie or CD you own and get it back as a 3D case you can open, with the disc and the booklet inside.",
};

function AppStoreBadge({ on = "dark" }: { on?: "dark" | "light" }) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block shrink-0 transition-transform hover:-translate-y-0.5 active:scale-95"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/en-us?releaseDate=1774396800"
        alt="Download Disc Collection on the App Store"
        width={180}
        height={60}
        className={`h-[52px] w-auto object-contain ${on === "dark" ? "rounded-[10px] shadow-[0_0_0_1px_rgba(255,255,255,.28)]" : ""}`}
      />
    </a>
  );
}

const rv = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Everything after What's New is this: one line, one sentence, one picture from the app. */
function Heading({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-xl text-center">
      <h2 className="dc-h2 dc-rv">{title}</h2>
      <p className="dc-lede dc-rv mt-4" style={rv(100)}>
        {children}
      </p>
    </div>
  );
}

const LINKS = [
  { label: "GitHub", href: "https://github.com/Akshat2923", Icon: GitHubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akshatsaladi/", Icon: LinkedInIcon },
];

const section = "relative mx-auto max-w-6xl px-5 sm:px-8";
const band = "border-t border-[var(--dc-line)]";

export default function DiscCollectionPage() {
  return (
    <>
      <DiscPalette />
      <div
        id="top"
        className="dc-page relative z-10 -mb-10 -mt-10 overflow-x-clip bg-[var(--dc-bg)]"
        style={{ marginLeft: "calc(50% - 50vw)", marginRight: "calc(50% - 50vw)" }}
      >
        {/* ── Hero: the tutorial case, on the studio's black ───────────────────── */}
        <section className="relative overflow-hidden">
          <div className="dc-softbox" />
          <Reveal now className={`${section} grid items-center gap-4 pb-16 pt-12 md:grid-cols-[1.05fr_1fr] md:gap-8 md:pb-24 md:pt-20`}>
            <div>
              <div className="dc-rv flex flex-wrap items-center gap-3 text-[13px] font-semibold">
                <Image src={icon} alt="" width={36} height={36} className="h-9 w-9" priority />
                Disc Collection for iOS
                <a href="#whats-new" className="dc-link rounded-full px-2.5 py-1 text-[11.5px] shadow-[inset_0_0_0_1.5px_var(--dc-accent)]">
                  <span className="dc-accent">{VERSION}</span>&nbsp;·&nbsp;Theme Music
                  <Chevron />
                </a>
              </div>
              <h1 className="dc-h1 dc-rv mt-8" style={rv(80)}>
                A photo is flat.
                <br />
                Your case <span className="dc-mark">isn&apos;t.</span>
              </h1>
              <p className="dc-lede dc-rv mt-7 max-w-[30rem]" style={rv(180)}>
                Made for physical media lovers. Take two photos of a game, movie or CD you own, and get
                it back as a 3D case you can turn, open, and take the disc and the booklet out of. Your
                edition, your scuffs, your copy.
              </p>
              <div className="dc-rv mt-9 flex flex-wrap items-center gap-5" style={rv(260)}>
                <AppStoreBadge />
                <p className="dc-caps leading-relaxed">
                  iPhone · iPad
                  <br />
                  No ads · No tracking
                </p>
              </div>
            </div>

            <div className="dc-rv relative mx-auto w-full max-w-[540px]" style={rv(120)}>
              <HeroCase />
            </div>
          </Reveal>
        </section>

        {/* ── What's new in 1.4: the slip that falls out of a new case ─────────── */}
        <section id="whats-new" className={`${band} scroll-mt-20 bg-[var(--dc-band)] py-24 sm:py-28`}>
          <Reveal className={`${section} grid items-center gap-14 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:gap-16`}>
            <div>
              <p className="dc-rv dc-caps">
                <span className="dc-accent">New</span> in version {VERSION}
              </p>
              <h2 className="dc-h2 dc-rv mt-5" style={rv(80)}>
                The paper inside the case.
              </h2>
              <p className="dc-lede dc-rv mt-5" style={rv(160)}>
                {VERSION} brings theme music to your cases, from Apple Music. And it&apos;s about the
                booklet: capture it, take it out, open it, and show it off in the Gallery. Plus a disc
                that comes to you, a tutorial case with a real manual, and one Shelf widget in place of
                three.
              </p>
            </div>

            <div className="dc-rv" style={rv(200)}>
              <div className="dc-insert mx-auto max-w-[480px]">
                <div className="flex items-baseline justify-between text-[10px] font-medium tracking-[0.3em] opacity-50">
                  <span>DISC COLLECTION</span>
                  <span>VERSION {VERSION}</span>
                </div>
                <p className="mt-5 text-[30px] font-bold leading-none tracking-[-0.03em]">What&apos;s New</p>
                <ul className="mt-6 space-y-3.5">
                  {WHATS_NEW.map(({ title, body, href }) => (
                    <li key={title} className="flex gap-3 text-[13px] leading-snug">
                      <span className="dc-square mt-[5px]" />
                      <p>
                        {href ? (
                          <a href={href} className="font-bold">
                            {title}
                          </a>
                        ) : (
                          <span className="font-bold">{title}</span>
                        )}
                        <span className="opacity-60"> {body}</span>
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-7 border-t border-black/10 pt-4 text-[11.5px] opacity-50">
                  Thanks for collecting! Got a feature request? Write in, below.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Two photos ──────────────────────────────────────────────────────── */}
        <section id="capture" className="scroll-mt-20 py-28 sm:py-40">
          <Reveal className={section}>
            <Heading title="Two photos. That&apos;s it.">
              The outside, then the inside. Got a booklet? Add that too.
            </Heading>
            <div className="dc-rv mx-auto mt-14 grid max-w-5xl gap-3 sm:grid-cols-2 sm:gap-4" style={rv(200)}>
              <Image src={captureOutside} alt="A PS5 case lying open face down on carpet, its corners found by the scanner" className="w-full rounded-2xl" sizes="(min-width: 640px) 512px, 100vw" />
              <Image src={captureInside} alt="The same case from the inside, with its insert and disc" className="w-full rounded-2xl" sizes="(min-width: 640px) 512px, 100vw" />
            </div>
          </Reveal>
        </section>

        {/* ── Open it ─────────────────────────────────────────────────────────── */}
        <section id="pick-it-up" className="scroll-mt-28 pt-6 sm:scroll-mt-20">
          <Reveal>
            <div className={section}>
              <Heading title="Open it. Take the disc out.">
                It&apos;s your copy, in 3D. Turn it over, flip the disc, read the booklet.
              </Heading>
            </div>
            <div className="dc-rv dc-bleed mt-6" style={rv(200)}>
              <Image src={discOut} alt="An open 4K case in the app, its disc lifted out toward you" className="w-full" sizes="(min-width: 1500px) 1500px, 100vw" />
            </div>
          </Reveal>
        </section>

        {/* ── Theme music ─────────────────────────────────────────────────────── */}
        <section id="theme-music" className="scroll-mt-20 py-28 sm:py-40">
          <Reveal className={`${section} grid items-center gap-12 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] md:gap-16`}>
            <div>
              <h2 className="dc-h2 dc-rv">Every case has a theme song.</h2>
              <p className="dc-lede dc-rv mt-4" style={rv(100)}>
                Matched from Apple Music, or pick your own. No subscription needed for previews.
              </p>
            </div>
            <Image src={themeMusic} alt="The theme player over a Minecraft case" className="dc-rv w-full rounded-3xl" style={rv(200)} sizes="(min-width: 768px) 600px, 100vw" />
          </Reveal>
        </section>

        {/* ── The Gallery ─────────────────────────────────────────────────────── */}
        <section id="gallery" className="scroll-mt-20 py-28 sm:py-40">
          <Reveal className={section}>
            <Heading title="See what other collectors own.">
              No follower counts. No algorithm. Just shelves.
            </Heading>
            <Image src={gallery} alt="A case on display in the Gallery, with the collectors who want it or own it" className="dc-rv mx-auto mt-12 w-full max-w-[min(56rem,92vh)]" style={rv(200)} sizes="(min-width: 960px) 896px, 100vw" />
          </Reveal>
        </section>

        {/* ── The shelf ───────────────────────────────────────────────────────── */}
        <section className="pt-28 sm:pt-40">
          <Reveal className={section}>
            <Heading title="Every case in its own plastic.">
              Games, movies and music, from PS1 jewel cases to steelbooks.
            </Heading>
            <Image src={shelf} alt="A collection in the app, as a row of spines" className="dc-rv mx-auto mt-14 block w-full max-w-3xl" style={rv(200)} sizes="(min-width: 800px) 768px, 100vw" />
          </Reveal>
        </section>

        {/* ── Get it: the shelf stands on the App Store screenshots' yellow ───── */}
        <section className="dc-yellow py-24 sm:py-32">
          <Reveal className={`${section} text-center`}>
            <h2 className="dc-h1 dc-rv">
              No accounts.
              <br />
              No ads.
              <br />
              No tracking.
            </h2>
            <div className="dc-rv mt-10" style={rv(120)}>
              <AppStoreBadge on="light" />
            </div>
          </Reveal>
        </section>

        {/* ── Footer ──────────────────────────────────────────────────────────── */}
        <footer>
          <div className={`${section} py-14`}>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <p className="dc-small">Designed and built by Akshat Saladi.</p>
              <div className="flex flex-wrap gap-2">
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
                <Link href="/disc-collection/android" className="dc-pill">
                  For Android
                </Link>
              </div>
            </div>
            <p className="mt-10 border-t border-[var(--dc-line)] pt-6 text-[11px] leading-relaxed text-[var(--dc-faint)]">
              Disc Collection isn&apos;t affiliated with or endorsed by any game publisher, film studio,
              record label or platform maker. Every case shows photos its owner took of their own copy,
              and the artwork in them belongs to its copyright holders. Themes and their artwork come
              from Apple Music. PlayStation, Xbox, Wii, GameCube, Nintendo Switch, Nintendo
              DS, Nintendo 3DS, Blu-ray, DVD and other names are trademarks of their owners, used only to
              identify what a case is. Apple Music is a trademark of Apple Inc., registered in the U.S.
              and other countries.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
