import type { CSSProperties } from "react";

export const PIXEL_FONTS = [
  "Press Start 2P",
  "Pixelify Sans",
  "Silkscreen",
  "VT323",
  "DotGothic16",
];

export const GENERAL_FONTS = [
  "Prompt",
  "Kanit",
  "Sarabun",
  "Noto Sans Thai",
  "IBM Plex Sans Thai",
  "Mitr",
  "Chakra Petch",
  "Pridi",
  "Bai Jamjuree",
  "K2D",
  "Mali",
  "Itim",
  "Sriracha",
  "Charm",
  "Pattaya",
  "Inter",
  "Poppins",
  "Montserrat",
  "Roboto",
  "Outfit",
  "Space Grotesk",
  "Plus Jakarta Sans",
  "Orbitron",
  "Rajdhani",
  "Cinzel",
  "Playfair Display",
  "Bebas Neue",
  "Arial",
];

export const FONTS: string[] = [...PIXEL_FONTS, ...GENERAL_FONTS];

export const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Pixelify+Sans:wght@400;600;700&family=Silkscreen:wght@400;700&family=VT323&family=DotGothic16&family=Prompt:wght@400;600;700&family=Kanit:wght@400;600;700&family=Sarabun:wght@400;600;700&family=Noto+Sans+Thai:wght@400;600;700&family=IBM+Plex+Sans+Thai:wght@400;600;700&family=Mitr:wght@400;600;700&family=Chakra+Petch:wght@400;600;700&family=Pridi:wght@400;600;700&family=Bai+Jamjuree:wght@400;600;700&family=K2D:wght@400;600;700&family=Mali:wght@400;600;700&family=Itim&family=Sriracha&family=Charm:wght@400;700&family=Pattaya&family=Inter:wght@400;600;700&family=Poppins:wght@400;600;700&family=Montserrat:wght@400;600;700&family=Roboto:wght@400;700&family=Outfit:wght@400;600;700&family=Space+Grotesk:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700&family=Orbitron:wght@400;600;700&family=Rajdhani:wght@500;600;700&family=Cinzel:wght@400;600;700&family=Playfair+Display:wght@400;600;700&family=Bebas+Neue&display=swap";

export function nameStyle(
  member?: {
    nameFont?: string;
    nameColor?: string;
    nameColor2?: string;
    nameThemeGradient?: boolean;
  } | null,
  themeGradient?: string
): CSSProperties {
  const style: CSSProperties = {};

  if (member?.nameFont) {
    style.fontFamily = `"${member.nameFont}", sans-serif`;
    if (PIXEL_FONTS.includes(member.nameFont)) {
      style.fontWeight = 400;
      style.letterSpacing = "0.02em";
    }
  }

  if (member?.nameThemeGradient) {
    style.display = "inline-block";
    style.backgroundImage =
      themeGradient || "linear-gradient(120deg, #38bdf8, #818cf8)";
    style.WebkitBackgroundClip = "text";
    style.backgroundClip = "text";
    style.WebkitTextFillColor = "transparent";
    style.color = "transparent";
    return style;
  }

  if (member?.nameColor && member?.nameColor2) {
    style.display = "inline-block";
    style.backgroundImage = `linear-gradient(90deg, ${member.nameColor}, ${member.nameColor2})`;
    style.WebkitBackgroundClip = "text";
    style.backgroundClip = "text";
    style.WebkitTextFillColor = "transparent";
    style.color = "transparent";
    return style;
  }

  if (member?.nameColor) {
    style.color = member.nameColor;
  }

  return style;
}
