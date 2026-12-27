import { APP_STORE_URL } from "../_lib/scrapbook-data";

const badge = (color: "black" | "white") =>
  `https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/${color}/en-us`;

/** The App Store badge. It's a link once `APP_STORE_URL` is set. */
export function StoreLink({ className = "" }: { className?: string }) {
  const images = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={badge("black")} alt="Download Pop-Up Scrapbook on the App Store" width={156} height={52} className="h-[52px] w-auto dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={badge("white")} alt="Download Pop-Up Scrapbook on the App Store" width={156} height={52} className="hidden h-[52px] w-auto dark:block" />
    </>
  );
  if (!APP_STORE_URL) return <div className={`inline-block ${className}`}>{images}</div>;
  return (
    <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={`inline-block ${className}`}>
      {images}
    </a>
  );
}
