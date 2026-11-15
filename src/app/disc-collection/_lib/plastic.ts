// A plastic's colors as CSS variables: the shell, its edges, the tray, the hub.
// Plain module, so server-rendered pieces can use it as well as the 3D case.

import type { CSSProperties } from "react";

export type Plastic = { color: string; translucent?: boolean; light?: boolean };

function mix(hex: string, other: string, t: number) {
  const a = parseInt(hex.slice(1), 16);
  const b = parseInt(other.slice(1), 16);
  const ch = (shift: number) =>
    Math.round(((a >> shift) & 255) * (1 - t) + ((b >> shift) & 255) * t)
      .toString(16)
      .padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
}

export function plasticVars({ color, translucent, light }: Plastic): CSSProperties {
  return {
    "--p": translucent ? `${color}e0` : color,
    "--p-solid": color,
    "--p-edge": mix(color, "#000000", light ? 0.2 : 0.32),
    "--p-tray": mix(color, light ? "#000000" : "#ffffff", 0.08),
    "--p-hub": light ? "rgba(0,0,0,.2)" : "rgba(255,255,255,.4)",
  } as CSSProperties;
}
