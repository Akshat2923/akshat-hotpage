// The facts the page states about the app, in one place, so the copy and the app
// can't drift apart quietly. Plastic colors are the app's own (`CasePlastic`).

export const APP_STORE_URL = "https://apps.apple.com/us/app/disc-collection/id6817679006";

export type CaseFamily = {
  name: string;
  plastic: string;
  /** Translucent plastics tint what's behind them; solid ones don't. */
  translucent?: boolean;
  /** Pale plastics, which want gray edges rather than darker-still ones. */
  light?: boolean;
  /** Roughly how tall the case stands, in millimeters, for the shelf. */
  height: number;
};

export const GAME_CASES: CaseFamily[] = [
  { name: "PlayStation 5", plastic: "#2980FF", translucent: true, height: 170 },
  { name: "PlayStation 4", plastic: "#2980FF", translucent: true, height: 170 },
  { name: "PlayStation 3", plastic: "#cfd8e3", translucent: true, light: true, height: 171 },
  { name: "PlayStation 2", plastic: "#0B0B0B", height: 190 },
  { name: "Xbox Series X|S", plastic: "#107C10", translucent: true, height: 170 },
  { name: "Xbox One", plastic: "#107C10", translucent: true, height: 170 },
  { name: "Xbox 360", plastic: "#6CC24A", translucent: true, height: 190 },
  { name: "Xbox", plastic: "#7DBF2D", height: 190 },
  { name: "Wii U", plastic: "#1DACD6", height: 172 },
  { name: "Wii", plastic: "#EDEDED", light: true, height: 190 },
  { name: "GameCube", plastic: "#0B0B0B", height: 190 },
  { name: "Nintendo Switch 2", plastic: "#D9262E", height: 170 },
  { name: "Nintendo Switch", plastic: "#e6edf5", translucent: true, light: true, height: 170 },
  { name: "PC", plastic: "#0B0B0B", height: 190 },
];

export const MOVIE_CASES: CaseFamily[] = [
  { name: "DVD", plastic: "#0B0B0B", height: 190 },
  { name: "Blu-ray", plastic: "#4D9EFF", translucent: true, height: 148 },
  { name: "4K Ultra HD", plastic: "#0B0B0B", height: 148 },
];

export const STACK = [
  ["RealityKit", "The case, the studio it stands in, and offscreen renders for sharing"],
  ["Metal", "A shader for the rainbow a disc throws when light crosses it"],
  ["VisionKit", "The document camera that finds a case's corners"],
  ["Vision + Core Image", "Reading the print, and flattening photos to millimeter layouts"],
  ["Foundation Models", "Apple's on-device model, working out a title from the print and checking reviews before they go public"],
  ["SwiftData", "The collection, on the device"],
  ["CloudKit", "Private sync, the public Gallery, its search and Stacks, and heart notifications with no server of my own"],
  ["SensitiveContentAnalysis", "An on-device check before a photo goes public"],
  ["WidgetKit", "Your shelf on the Home Screen: covers, spines or open cases"],
  ["SwiftUI", "Everything else, with Liquid Glass"],
];
