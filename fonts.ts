import type { CSSProperties } from "react";

export const FONTS = [
  "Prompt", "Kanit", "Sarabun", "Mitr", "Mali", "IBM Plex Sans Thai",
  "Noto Sans Thai", "Noto Serif Thai", "K2D", "Chakra Petch", "Athiti",
  "Bai Jamjuree", "Charm", "Charmonman", "Chonburi", "Fahkwang", "Itim",
  "KoHo", "Kodchasan", "Krub", "Maitree", "Niramit", "Pattaya", "Pridi",
  "Sriracha", "Srisakdi", "Taviraj", "Thasadith", "Trirong", "Anuphan",
  "Playpen Sans Thai", "Orbitron", "Audiowide", "Bebas Neue", "Pacifico",
  "Righteous", "Russo One", "Permanent Marker", "Lobster", "Dancing Script",
  "Bangers", "Cinzel", "Oswald", "Poppins", "Montserrat", "Rajdhani",
  "Teko", "Zen Dots", "Press Start 2P", "Monoton", "Black Ops One",
  "Creepster", "Caveat", "Satisfy", "Arial",
];

export const FONTS_URL =
  "https://fonts.googleapis.com/css2?" +
  FONTS.filter((f) => f !== "Arial")
    .map((f) => "family=" + f.replace(/ /g, "+"))
    .join("&") +
  "&display=swap";

export function nameStyle(m: any, themeGradient: string): CSSProperties {
  const s: CSSProperties = {};
  if (m?.nameFont) s.fontFamily = `"${m.nameFont}", sans-serif`;
  const clip: CSSProperties = {
    display: "inline-block",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    color: "transparent",
    WebkitTextFillColor: "transparent",
  };
  if (m?.nameThemeGradient) {
    Object.assign(s, clip, { backgroundImage: themeGradient });
  } else if (m?.nameColor && m?.nameColor2) {
    Object.assign(s, clip, {
      backgroundImage: `linear-gradient(90deg, ${m.nameColor}, ${m.nameColor2})`,
    });
  } else if (m?.nameColor) {
    s.color = m.nameColor;
  }
  return s;
}
