import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EmailIcon from "@mui/icons-material/Email";
import { CopyEmail } from "@/components/CopyEmail";
import icon from "@/assets/Disc-Collection/Disc Collection-iOS-ClearLight-128@3x.png";
import captureOutside from "@/assets/Disc-Collection/capture-outside.jpg";
import captureInside from "@/assets/Disc-Collection/capture-inside.jpg";
import discOut from "@/assets/Disc-Collection/disc-out.jpg";
import shelf from "@/assets/Disc-Collection/shelf.jpg";

import { DiscPalette } from "../_components/DiscPalette";
import { Reveal } from "../_components/Reveal";
import { DemoCase } from "./_components/DemoCase";

export const metadata: Metadata = {
  title: "Disc Collection for Android",
  description:
    "A photo is flat. Your case isn't. Take two photos of a game, movie or CD you own and get it back as a 3D case you can open, with the disc and the booklet inside.",
};

const rv = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** One line, one sentence, over one picture. */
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

const section = "relative mx-auto max-w-6xl px-5 sm:px-8";

export default function DiscCollectionAndroidPage() {
  return (
    <>
      <DiscPalette />
      <div
        className="dc-page relative z-10 -mb-10 -mt-10 overflow-x-clip bg-[var(--dc-bg)]"
        style={{ marginLeft: "calc(50% - 50vw)", marginRight: "calc(50% - 50vw)" }}
      >
        <section className="relative overflow-hidden">
          <div className="dc-softbox" />
          <Reveal now className={`${section} grid items-center gap-4 pb-16 pt-12 md:grid-cols-[1.05fr_1fr] md:gap-8 md:pb-24 md:pt-20`}>
            <div>
              <div className="dc-rv flex flex-wrap items-center gap-3 text-[13px] font-semibold">
                <Image src={icon} alt="" width={36} height={36} className="h-9 w-9" priority />
                Disc Collection for Android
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
              <p className="dc-rv dc-caps mt-9 leading-relaxed" style={rv(260)}>
                Coming to Google Play
                <br />
                No accounts · No ads
              </p>
            </div>

            <div className="dc-rv relative mx-auto w-full max-w-[540px]" style={rv(120)}>
              <DemoCase />
            </div>
          </Reveal>
        </section>

        <section className="py-28 sm:py-40">
          <Reveal className={section}>
            <Heading title="Two photos. That&apos;s it.">
              The outside, then the inside. Got a booklet? Add that too.
            </Heading>
            <div className="dc-rv mx-auto mt-14 grid max-w-5xl gap-3 sm:grid-cols-2 sm:gap-4" style={rv(200)}>
              <Image src={captureOutside} alt="A PS5 case lying open face down on carpet" className="w-full rounded-2xl" sizes="(min-width: 640px) 512px, 100vw" />
              <Image src={captureInside} alt="The same case from the inside, with its insert and disc" className="w-full rounded-2xl" sizes="(min-width: 640px) 512px, 100vw" />
            </div>
          </Reveal>
        </section>

        <section className="pt-6">
          <Reveal>
            <div className={section}>
              <Heading title="Open it. Take the disc out.">
                It&apos;s your copy, in 3D. Turn it over, flip the disc, read the booklet.
              </Heading>
            </div>
            <div className="dc-rv dc-bleed mt-6" style={rv(200)}>
              <Image src={discOut} alt="An open 4K case, its disc lifted out toward you" className="w-full" sizes="(min-width: 1500px) 1500px, 100vw" />
            </div>
          </Reveal>
        </section>

        <section className="pt-28 sm:pt-40">
          <Reveal className={section}>
            <Heading title="Every case has a theme song.">
              Found in Apple&apos;s music catalog, or pick your own. Hear a 30-second preview.
            </Heading>
          </Reveal>
        </section>

        <section className="py-28 sm:py-40">
          <Reveal className={section}>
            <Heading title="Every case in its own plastic.">
              Games, movies and music, from PS1 jewel cases to steelbooks.
            </Heading>
            <Image src={shelf} alt="A collection as a row of spines" className="dc-rv mx-auto mt-14 block w-full max-w-3xl" style={rv(200)} sizes="(min-width: 800px) 768px, 100vw" />
          </Reveal>
        </section>

        <section className="dc-yellow py-24 sm:py-32">
          <Reveal className={`${section} text-center`}>
            <h2 className="dc-h1 dc-rv">
              No accounts.
              <br />
              No ads.
              <br />
              No purchases.
            </h2>
          </Reveal>
        </section>

        <footer>
          <div className={`${section} py-14`}>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <p className="dc-small">Designed and built by Akshat Saladi.</p>
              <div className="flex flex-wrap gap-2">
                <CopyEmail className="dc-pill" icon={<EmailIcon className="h-4 w-4" />} />
                <Link href="/disc-collection/android/privacy" className="dc-pill">
                  Privacy Policy
                </Link>
                <Link href="/disc-collection" className="dc-pill">
                  For iOS
                </Link>
              </div>
            </div>
            <p className="mt-10 border-t border-[var(--dc-line)] pt-6 text-[11px] leading-relaxed text-[var(--dc-faint)]">
              Disc Collection isn&apos;t affiliated with or endorsed by any game publisher, film studio,
              record label or platform maker. Every case shows photos its owner took of their own copy,
              and the artwork in them belongs to its copyright holders. Themes and their artwork come
              from Apple Music. PlayStation, Xbox, Wii, GameCube, Nintendo Switch, Nintendo DS,
              Nintendo 3DS, Blu-ray, DVD and other names are trademarks of their owners, used only to
              identify what a case is. Apple Music is a trademark of Apple Inc. Google Play and Android
              are trademarks of Google LLC.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
