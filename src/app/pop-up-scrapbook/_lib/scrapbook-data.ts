// What the page says about the app, in one place. The book on the page is made from this:
// a cover, one spread for each entry in SPREADS, and a back cover.

import type { StaticImageData } from "next/image";
import percy from "@/assets/scrapbook/percy.jpg";
import cutOut from "@/assets/scrapbook/cut-out.jpg";
import design from "@/assets/scrapbook/design.jpg";
import fronts from "@/assets/scrapbook/fronts.jpg";
import tower from "@/assets/scrapbook/tower.jpg";

/**
 * The App Store link. The badge shows either way, but can't be clicked until this is set:
 * paste the link here before the site is deployed.
 */
export const APP_STORE_URL: string | null = null;

export const TITLE = "Your photos, standing up.";
export const LEDE = "Pop-Up Scrapbook turns your photos into pop-up books that you bind, draw in and keep on a shelf.";

/** A screenshot standing in a spread. Sizes are shares of a page. */
export type Card = {
  image: StaticImageData;
  /** Its width, in page widths, or its height, in page heights. One or the other. */
  width?: number;
  height?: number;
  /** Where it's folded into the gutter, 0 the far edge of the page to 1 the near one. */
  foot: number;
  /** Its middle, in page widths from the gutter. 0 stands across the fold. */
  across?: number;
  /** The screenshot's own corners, as a share of its width. */
  corner: number;
};

export type Spread = {
  /** Printed along the foot of the left page, and of the right. */
  words: [string, string];
  /** Two sentences, each on its own line where there's room. */
  body: [string, string];
  /** What the pictures are, for anyone who can't see them. */
  pictures: string;
  cards: Card[];
};

export const SPREADS: Spread[] = [
  {
    words: ["Open the book.", "Up they pop."],
    body: ["Your photos stand up as the pages part.", "On iPhone Duo, opening your phone opens the book."],
    pictures: "An open book in Pop-Up Scrapbook, with a photo of a dog by a lake, and the dog cut out twice more, standing up from its pages.",
    cards: [{ image: percy, width: 1.5, foot: 0.5, corner: 0.012 }],
  },
  {
    words: ["Cut out", "anything."],
    body: ["Pop-Up Scrapbook finds the subject and cuts it out for you.", "Or take the scissors and go around it yourself."],
    pictures: "Cut It Out in Pop-Up Scrapbook, with scissors partway around a dog with a tennis ball in a photo.",
    cards: [{ image: cutOut, height: 0.8, foot: 0.62, corner: 0.03 }],
  },
  {
    words: ["Bind it", "your way."],
    body: ["Linen or leather, gold foil or rainbow, your own photo on the cover.", "Then draw on any page."],
    pictures: "The book designer in Pop-Up Scrapbook, with a teal linen book above its choices of style, cover, lettering and binding.",
    cards: [{ image: design, height: 0.84, foot: 0.62, corner: 0.09 }],
  },
  {
    words: ["Keep them on", "a shelf."],
    body: ["Or pile them into a tower.", "Then turn on gravity, tilt your phone, and down they come."],
    pictures: "A collection of books in Pop-Up Scrapbook, as a wall of covers and as a tower of spines.",
    cards: [
      { image: fronts, width: 1.2, foot: 0.52, corner: 0.03 },
      { image: tower, height: 0.54, foot: 0.74, across: 0.54, corner: 0.1 },
    ],
  },
];

export const END = {
  title: "Yours, and whoever you invite.",
  body: "No account, no ads, no tracking. Books sync through iCloud, and only people you invite can open a shared one.",
};
