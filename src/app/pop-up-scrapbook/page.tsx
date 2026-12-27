import type { Metadata } from "next";
import Link from "next/link";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import { CopyEmail } from "@/components/CopyEmail";
import { ScrapbookPalette } from "./_components/ScrapbookPalette";
import { PopUpBook } from "./_components/PopUpBook";
import { LEDE } from "./_lib/scrapbook-data";

export const metadata: Metadata = {
  title: "Pop-Up Scrapbook",
  description: `Your photos, standing up. ${LEDE}`,
};

const LINKS = [
  { label: "GitHub", href: "https://github.com/Akshat2923", Icon: GitHubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akshatsaladi/", Icon: LinkedInIcon },
];

export default function ScrapbookPage() {
  return (
    <>
      <ScrapbookPalette />
      <div
        className="pb-page-root relative -mb-10 overflow-x-clip"
        // Up under the site's bar, so the first screen is all book. Enough for the bar's two rows on
        // a phone; where it's one, the book is only pinned from the start.
        style={{ marginTop: "-10rem", marginLeft: "calc(50% - 50vw)", marginRight: "calc(50% - 50vw)" }}
      >
        <PopUpBook />

        <footer className="pb-footer">
          <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <p className="text-[15px]">Designed and built by Akshat Saladi.</p>
              <div className="flex flex-wrap gap-2">
                {LINKS.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="pb-pill">
                    {label}
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
                <CopyEmail className="pb-pill" icon={<EmailIcon className="h-4 w-4" />} />
                <Link href="/pop-up-scrapbook/privacy" className="pb-pill">
                  Privacy Policy
                </Link>
              </div>
            </div>
            <p className="mt-8 text-[12px] opacity-60">
              iPhone, iPad and iCloud are trademarks of Apple Inc., registered in the U.S. and other countries.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
