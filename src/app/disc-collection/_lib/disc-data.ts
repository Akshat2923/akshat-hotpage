// The facts the page states about the app, in one place, so the copy and the app
// can't drift apart quietly.

export const APP_STORE_URL = "https://apps.apple.com/us/app/disc-collection/id6817679006";

/** The version the page describes. Bump with the What's New list below. */
export const VERSION = "1.4";

/** What 1.4 brought, in the app's own words (`ReleaseNotes.swift`), with where it's shown. */
export const WHATS_NEW: { title: string; body: string; href?: string }[] = [
  { title: "Theme Music", body: "Play each case's theme from a mini player under it, with Apple Music previews and no subscription needed. Apple Music subscribers hear the whole song, and can keep listening as they browse.", href: "#theme-music" },
  { title: "Booklets", body: "Capture a case's booklet: front, back and inside.", href: "#capture" },
  { title: "Take the Booklet Out", body: "Take it out of an open case and tap to open it. Works in Full Zoom and View in Your Space.", href: "#pick-it-up" },
  { title: "The Disc Comes to You", body: "Take the disc out and turn it over in your hand.", href: "#pick-it-up" },
  { title: "Booklets in the Gallery", body: "Posts bring their booklet, plus new Booklet and Disc animations.", href: "#gallery" },
  { title: "Edit Each Page", body: "Turn or retake any page from Edit." },
  { title: "Tutorial Case", body: "Its booklet is a manual for the app. Delete it when you're done.", href: "#top" },
  { title: "A New Shelf Widget", body: "One widget, set up your way: a list, covers, spines or open cases." },
];
