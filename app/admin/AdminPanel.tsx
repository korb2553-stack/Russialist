"use client";
import { useEffect, useState } from "react";
import { defaultContent } from "@/lib/default-content";
import {
  FONTS,
  FONTS_URL,
  GENERAL_FONTS,
  PIXEL_FONTS,
  nameStyle,
} from "@/lib/fonts";
import {
  BadgeIcon,
  DISCORD_BADGES,
  MemberBadge,
  MemberBadges,
  PresetBadgeSvg,
} from "@/lib/badges";
import {
  DISCORD_STATUSES,
  MemberStatusBadge,
  StatusIcon,
} from "@/lib/status";

type AnyObj = Record<string, any>;
const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

function makeSafeFileName(file: File): string {
  const fromName = (file.name || "")
    .split(".")
    .pop()
    ?.toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const fromType = (file.type || "")
    .split("/")
    .pop()
    ?.toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const ext = fromName || (fromType === "jpeg" ? "jpg" : fromType) || "png";
  return `asset-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
}

async function readResponseJson(r: Response): Promise<AnyObj> {
  if (r.status === 413) {
    throw new Error(
      "ไฟล์มีขนาดใหญ่เกินไป (รองรับสูงสุดประมาณ 4.5 MB) กรุณาย่อขนาดไฟล์หรือวางลิงก์ URL แทน"
    );
  }
  const text = await r.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    if (!r.ok) {
      throw new Error(
        `อัปโหลดไม่สำเร็จ (HTTP ${r.status}) กรุณาลองใหม่หรือวางลิงก์ URL แทน`
      );
    }
    throw new Error("เซิร์ฟเวอร์ตอบกลับข้อมูลไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง");
  }
}

function hexBrightness(hex: string): number {
  const clean = (hex || "").replace("#", "");
  if (clean.length !== 6) return 128;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function getContrastText(hex: string): string {
  return hexBrightness(hex) > 165 ? "#090a0f" : "#ffffff";
}

function getPrimaryThemeColor(colors: string[], fallback = "#38bdf8"): string {
  if (!Array.isArray(colors) || colors.length === 0) return fallback;
  return (
    [...colors].sort((a, b) => hexBrightness(b) - hexBrightness(a))[0] ||
    fallback
  );
}

function getMemberCardBackground(m: any, fallbackBg: string): string {
  const c1 = (m?.cardColor || "").trim();
  const c2 = (m?.cardColor2 || "").trim();
  const angle = Number.isFinite(Number(m?.cardGradientAngle))
    ? Number(m.cardGradientAngle)
    : 135;
  if (c1 && c2) return `linear-gradient(${angle}deg, ${c1}, ${c2})`;
  if (c1) return c1;
  if (c2) return c2;
  return fallbackBg;
}

function socialBg(platform: string | undefined, url: string | undefined, fallback: string): string {
  const key = `${platform ?? ""} ${url ?? ""}`.toLowerCase();
  if (key.includes("instagram") || /\big\b/.test(key))
    return "linear-gradient(45deg,#f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)";
  if (key.includes("facebook") || /\bfb\b/.test(key)) return "#1877F2";
  if (key.includes("discord")) return "#5865F2";
  if (key.includes("roblox")) return "#000000";
  if (key.includes("tiktok")) return "#000000";
  if (key.includes("youtube") || key.includes("youtu.be")) return "#FF0000";
  if (key.includes("twitch")) return "#9146FF";
  if (key.includes("twitter") || key.includes("x.com") || /\bx\b/.test(key))
    return "#000000";
  return fallback;
}

function mergeContent(raw: AnyObj): AnyObj {
  const d = clone(defaultContent);
  return {
    ...d,
    ...raw,
    site: { ...d.site, ...raw?.site },
    theme: { ...d.theme, ...raw?.theme },
    music: { ...d.music, ...raw?.music },
    display: { ...d.display, ...raw?.display },
    categories:
      Array.isArray(raw?.categories) && raw.categories.length
        ? raw.categories
        : d.categories,
    members: Array.isArray(raw?.members) ? raw.members : d.members,
  };
}

const fonts = FONTS;

const SOCIAL_PLATFORMS = [
  "Instagram",
  "Facebook",
  "Discord",
  "TikTok",
  "YouTube",
  "X",
  "Twitch",
  "Roblox",
  "Website",
];

const CORNER_TAG_PRESETS = [
  { label: "LEADER", color: "#ef4444" },
  { label: "OWNER", color: "#f59e0b" },
  { label: "ADMIN", color: "#8b5cf6" },
  { label: "VIP", color: "#ec4899" },
  { label: "NEW", color: "#10b981" },
  { label: "OG", color: "#38bdf8" },
];

const SMOOTH_GRADIENTS: [string, string][] = [
  ["#20002C", "#CBB4D4"],
  ["#43C6AC", "#F8FFAF"],
  ["#FF4B1F", "#1FDDFF"],
  ["#FFAFBD", "#FFC3A0"],
  ["#AD5389", "#3C1053"],
  ["#AA4B6B", "#3B8D99"],
  ["#E1EEC3", "#F05053"],
  ["#1F4037", "#99F2C8"],
  ["#F3904F", "#3B4371"],
  ["#333333", "#DD1818"],
  ["#493240", "#FF0099"],
  ["#30E8BF", "#FF8235"],
  ["#FB5C7D", "#6A82FB"],
  ["#333399", "#FF00CC"],
  ["#FC4A1A", "#F7B733"],
  ["#D9A7C7", "#FFFCDC"],
  ["#000046", "#1CB5E0"],
  ["#DCE35B", "#45B649"],
  ["#89253E", "#3A6186"],
  ["#E8CBC0", "#636FA4"],
];

const CARD_GRADIENT_PRESETS: { label: string; c1: string; c2: string }[] = [
  { label: "Crimson Dark", c1: "#1f070c", c2: "#7f1d1d" },
  { label: "Midnight Blue", c1: "#091124", c2: "#1d4ed8" },
  { label: "Royal Violet", c1: "#160926", c2: "#6d28d9" },
  { label: "Cyber Pink", c1: "#210719", c2: "#be185d" },
  { label: "Emerald Night", c1: "#051c16", c2: "#047857" },
  { label: "Ocean Cyan", c1: "#061923", c2: "#0e7490" },
  { label: "Golden Ember", c1: "#1c1305", c2: "#b45309" },
  { label: "Graphite Silver", c1: "#111318", c2: "#374151" },
];

const DISCORD_DECORATIONS = [
  { id: "none", label: "ไม่มีกรอบ" },
  { id: "nitro-neon", label: "Nitro Neon" },
  { id: "cyber-glitch", label: "Cyber Glitch" },
  { id: "golden-crown", label: "Golden Crown" },
  { id: "sakura", label: "Sakura" },
  { id: "dragon-fire", label: "Dragon Fire" },
  { id: "frost-ice", label: "Frost Ice" },
  { id: "angel-halo", label: "Angel Halo" },
  { id: "devil-horns", label: "Devil Horns" },
  { id: "galaxy", label: "Galaxy" },
  { id: "cat-ears", label: "Cat Ears" },
  { id: "lightning", label: "Lightning" },
];

function DiscordDecoration({ preset }: { preset?: string }) {
  switch (preset) {
    case "nitro-neon":
      return (
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <circle cx="60" cy="60" r="51" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="42 14 12 14" style={{ filter: "drop-shadow(0 0 6px #38bdf8)" }} />
          <circle cx="60" cy="60" r="46.5" fill="none" stroke="#c084fc" strokeWidth="2" strokeDasharray="24 18" style={{ filter: "drop-shadow(0 0 5px #c084fc)" }} />
          <circle cx="22" cy="26" r="3.5" fill="#7dd3fc" />
          <circle cx="98" cy="94" r="3.5" fill="#e879f9" />
          <circle cx="96" cy="24" r="2.5" fill="#ffffff" />
        </svg>
      );
    case "cyber-glitch":
      return (
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <circle cx="60" cy="60" r="50" fill="none" stroke="#00f5d4" strokeWidth="3" strokeDasharray="30 8 6 8" style={{ filter: "drop-shadow(0 0 5px #00f5d4)" }} />
          <circle cx="62" cy="59" r="50" fill="none" stroke="#ff007f" strokeWidth="2" strokeDasharray="18 22" opacity="0.85" />
          <path d="M12 60 H22 M98 60 H108 M60 12 V22 M60 98 V108" stroke="#00f5d4" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "golden-crown":
      return (
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <circle cx="60" cy="60" r="49" fill="none" stroke="#fbbf24" strokeWidth="3" style={{ filter: "drop-shadow(0 0 6px rgba(251,191,36,0.8))" }} />
          <circle cx="60" cy="60" r="53" fill="none" stroke="#fde68a" strokeWidth="1.2" strokeDasharray="4 6" />
          <path d="M36 18 L43 5 L53 14 L60 2 L67 14 L77 5 L84 18 Z" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="60" cy="11" r="2.2" fill="#ef4444" />
          <circle cx="47" cy="13" r="1.8" fill="#38bdf8" />
          <circle cx="73" cy="13" r="1.8" fill="#38bdf8" />
        </svg>
      );
    case "sakura":
      return (
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <circle cx="60" cy="60" r="49" fill="none" stroke="#f9a8d4" strokeWidth="2.8" style={{ filter: "drop-shadow(0 0 6px #f472b6)" }} />
          {[
            [24, 24],
            [96, 28],
            [22, 92],
            [94, 94],
          ].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx},${cy})`}>
              <circle cx="0" cy="-5" r="4.2" fill="#fbcfe8" />
              <circle cx="4.8" cy="-1.5" r="4.2" fill="#f9a8d4" />
              <circle cx="3" cy="4" r="4.2" fill="#fbcfe8" />
              <circle cx="-3" cy="4" r="4.2" fill="#f9a8d4" />
              <circle cx="-4.8" cy="-1.5" r="4.2" fill="#fbcfe8" />
              <circle cx="0" cy="0" r="2.2" fill="#be185d" />
            </g>
          ))}
        </svg>
      );
    case "dragon-fire":
      return (
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <circle cx="60" cy="60" r="49" fill="none" stroke="#f97316" strokeWidth="3.5" style={{ filter: "drop-shadow(0 0 8px #ef4444)" }} />
          <path d="M22 42 C10 30, 18 14, 30 22 C24 30, 28 36, 22 42 Z" fill="#fb923c" />
          <path d="M98 42 C110 30, 102 14, 90 22 C96 30, 92 36, 98 42 Z" fill="#fb923c" />
          <path d="M20 82 C8 94, 18 110, 32 100 C24 94, 26 88, 20 82 Z" fill="#ef4444" />
          <path d="M100 82 C112 94, 102 110, 88 100 C96 94, 94 88, 100 82 Z" fill="#ef4444" />
          <path d="M52 10 C56 0, 64 0, 68 10 C62 8, 58 8, 52 10 Z" fill="#fde047" />
        </svg>
      );
    case "frost-ice":
      return (
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <circle cx="60" cy="60" r="49" fill="none" stroke="#7dd3fc" strokeWidth="3" style={{ filter: "drop-shadow(0 0 7px #38bdf8)" }} />
          <polygon points="60,2 65,13 55,13" fill="#e0f2fe" />
          <polygon points="60,118 65,107 55,107" fill="#e0f2fe" />
          <polygon points="2,60 13,55 13,65" fill="#bae6fd" />
          <polygon points="118,60 107,55 107,65" fill="#bae6fd" />
          <polygon points="20,20 30,24 24,30" fill="#7dd3fc" />
          <polygon points="100,20 90,24 96,30" fill="#7dd3fc" />
          <polygon points="20,100 30,96 24,90" fill="#7dd3fc" />
          <polygon points="100,100 90,96 96,90" fill="#7dd3fc" />
        </svg>
      );
    case "angel-halo":
      return (
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <circle cx="60" cy="60" r="48.5" fill="none" stroke="#fef08a" strokeWidth="2.2" opacity="0.85" />
          <ellipse cx="60" cy="8" rx="24" ry="5.5" fill="none" stroke="#fde047" strokeWidth="3.5" style={{ filter: "drop-shadow(0 0 6px #fef08a)" }} />
          <path d="M12 56 C0 46, 2 34, 14 42 C6 48, 8 54, 12 56 Z" fill="#fef9c3" />
          <path d="M108 56 C120 46, 118 34, 106 42 C114 48, 112 54, 108 56 Z" fill="#fef9c3" />
        </svg>
      );
    case "devil-horns":
      return (
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <circle cx="60" cy="60" r="49" fill="none" stroke="#e11d48" strokeWidth="3" style={{ filter: "drop-shadow(0 0 6px #be123c)" }} />
          <path d="M30 24 C18 14, 20 2, 32 6 C28 12, 33 17, 38 20 Z" fill="#e11d48" stroke="#fda4af" strokeWidth="1" />
          <path d="M90 24 C102 14, 100 2, 88 6 C92 12, 87 17, 82 20 Z" fill="#e11d48" stroke="#fda4af" strokeWidth="1" />
          <path d="M84 102 Q98 114 108 104 L112 108 L106 98 L98 103 Z" fill="#e11d48" />
        </svg>
      );
    case "galaxy":
      return (
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <circle cx="60" cy="60" r="49.5" fill="none" stroke="#818cf8" strokeWidth="3" style={{ filter: "drop-shadow(0 0 7px #6366f1)" }} />
          <ellipse cx="60" cy="60" rx="57" ry="18" transform="rotate(-24 60 60)" fill="none" stroke="#c084fc" strokeWidth="1.8" strokeDasharray="36 12" />
          <path d="M94 18 L96 23 L101 25 L96 27 L94 32 L92 27 L87 25 L92 23 Z" fill="#fef08a" />
          <circle cx="24" cy="96" r="2.5" fill="#93c5fd" />
          <circle cx="18" cy="30" r="2" fill="#f0abfc" />
        </svg>
      );
    case "cat-ears":
      return (
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <circle cx="60" cy="60" r="49" fill="none" stroke="#f472b6" strokeWidth="3" style={{ filter: "drop-shadow(0 0 6px #ec4899)" }} />
          <polygon points="24,28 22,4 44,18" fill="#1f2937" stroke="#f472b6" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="27,24 26,10 39,18" fill="#f9a8d4" />
          <polygon points="96,28 98,4 76,18" fill="#1f2937" stroke="#f472b6" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="93,24 94,10 81,18" fill="#f9a8d4" />
        </svg>
      );
    case "lightning":
      return (
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <circle cx="60" cy="60" r="49" fill="none" stroke="#facc15" strokeWidth="3" style={{ filter: "drop-shadow(0 0 7px #eab308)" }} />
          <polyline points="22,12 14,26 24,26 16,40" fill="none" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="98,12 106,26 96,26 104,40" fill="none" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="20,82 12,96 22,96 14,110" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="100,82 108,96 98,96 106,110" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

function SocialIcon({ platform, url }: { platform?: string; url?: string }) {
  const key = `${platform ?? ""} ${url ?? ""}`.toLowerCase();

  if (key.includes("instagram") || /\big\b/.test(key)) {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  if (key.includes("facebook") || /\bfb\b/.test(key)) {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    );
  }

  if (key.includes("discord")) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    );
  }

  if (key.includes("roblox")) {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.926 23.998 0 18.892 5.075.002 24 5.108ZM15.348 10.09l-5.282-1.453-1.414 5.273 5.282 1.453z" />
      </svg>
    );
  }

  if (key.includes("tiktok")) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    );
  }

  if (key.includes("youtube") || key.includes("youtu.be")) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }

  if (key.includes("twitter") || key.includes("x.com") || /\bx\b/.test(key)) {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  if (key.includes("twitch")) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
      </svg>
    );
  }

  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

export default function AdminPanel() {
  const [password, setPassword] = useState("");
  const [logged, setLogged] = useState(false);
  const [data, setData] = useState<AnyObj>(clone(defaultContent));
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState("site");
  const [json, setJson] = useState("");
  const [uploading, setUploading] = useState("");
  const [memberForm, setMemberForm] = useState<AnyObj | null>(null);
  const [memberCatFilter, setMemberCatFilter] = useState("all");
  const [categoryForm, setCategoryForm] = useState<AnyObj | null>(null);
  const [customBadgeName, setCustomBadgeName] = useState("");
  const [customBadgeUrl, setCustomBadgeUrl] = useState("");

  const update = (path: string, value: any) =>
    setData((old: any) => {
      const n = clone(old);
      const keys = path.split(".");
      let o = n;
      for (let i = 0; i < keys.length - 1; i++) o = o[keys[i]];
      o[keys[keys.length - 1]] = value;
      return n;
    });

  async function load() {
    try {
      const r = await fetch("/api/admin/content", { cache: "no-store" });
      if (r.ok) {
        const d = await readResponseJson(r);
        const c = mergeContent(d.content ?? {});
        setData(c);
        setJson(JSON.stringify(c, null, 2));
        setLogged(true);
      } else if (r.status === 401) {
        setLogged(false);
      } else {
        const d = await readResponseJson(r);
        setMessage(d.error || "โหลดข้อมูลไม่สำเร็จ");
      }
    } catch {
      setMessage("เชื่อมต่อเซิร์ฟเวอร์ไม่ได้");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const r = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!r.ok) {
        const d = await readResponseJson(r);
        throw new Error(d.error || "รหัสผ่านไม่ถูกต้อง");
      }
      setPassword("");
      await load();
    } catch (e: any) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function persistData(
    nextData: AnyObj,
    successMsg = "บันทึกแล้ว หน้าเว็บไซต์อัปเดตแล้ว"
  ) {
    setBusy(true);
    setMessage("");
    try {
      const r = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextData),
      });
      const d = await readResponseJson(r);
      if (!r.ok) throw new Error(d.error || "บันทึกไม่สำเร็จ");
      const updated = { ...nextData, updatedAt: d.updatedAt };
      setData(updated);
      setJson(JSON.stringify(updated, null, 2));
      setMessage(successMsg);
    } catch (e: any) {
      setMessage(e.message || "บันทึกไม่สำเร็จ");
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    await persistData(data, "บันทึกแล้ว หน้าเว็บไซต์อัปเดตแล้ว");
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setLogged(false);
  }

  async function upload(file: File, path: string) {
    setUploading(path);
    setMessage("");
    try {
      const fd = new FormData();
      fd.append("file", file, makeSafeFileName(file));
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const d = await readResponseJson(r);
      if (!r.ok) throw new Error(d.error || "อัปโหลดไม่สำเร็จ");
      update(path, d.url);
      setMessage(
        file.type.startsWith("audio/") ||
          file.name.toLowerCase().endsWith(".mp3")
          ? "อัปโหลดเพลงสำเร็จ อย่าลืมกดบันทึก"
          : "อัปโหลดรูปสำเร็จ อย่าลืมกดบันทึก"
      );
    } catch (e: any) {
      setMessage(e.message || "อัปโหลดไม่สำเร็จ");
    } finally {
      setUploading("");
    }
  }

  async function uploadMemberFile(
    file: File,
    key:
      | "avatarUrl"
      | "avatarDecorationUrl"
      | "bannerUrl"
      | "statusIconUrl"
  ) {
    setUploading(`member.${key}`);
    setMessage("");
    try {
      const fd = new FormData();
      fd.append("file", file, makeSafeFileName(file));
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const d = await readResponseJson(r);
      if (!r.ok) throw new Error(d.error || "อัปโหลดไม่สำเร็จ");
      setMemberForm((m: any) =>
        m
          ? {
              ...m,
              [key]: d.url,
              ...(key === "avatarDecorationUrl"
                ? { avatarDecorationPreset: "none" }
                : {}),
              ...(key === "statusIconUrl" ? { status: "custom" } : {}),
            }
          : m
      );
    } catch (e: any) {
      setMessage(e.message || "อัปโหลดไม่สำเร็จ");
    } finally {
      setUploading("");
    }
  }

  async function uploadCustomBadgeFile(file: File) {
    setUploading("member.customBadge");
    setMessage("");
    try {
      const fd = new FormData();
      fd.append("file", file, makeSafeFileName(file));
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const d = await readResponseJson(r);
      if (!r.ok) throw new Error(d.error || "อัปโหลดรูปตราไม่สำเร็จ");
      setCustomBadgeUrl(d.url);
    } catch (e: any) {
      setMessage(e.message || "อัปโหลดรูปตราไม่สำเร็จ");
    } finally {
      setUploading("");
    }
  }

  function togglePresetBadge(presetId: string, defaultLabel: string) {
    setMemberForm((m: any) => {
      if (!m) return m;
      const list: MemberBadge[] = Array.isArray(m.badges) ? [...m.badges] : [];
      const existsIdx = list.findIndex(
        (b) => b.type === "preset" && b.preset === presetId
      );
      if (existsIdx >= 0) {
        list.splice(existsIdx, 1);
      } else {
        list.push({
          id: uid(),
          type: "preset",
          preset: presetId,
          label: defaultLabel,
        });
      }
      return { ...m, badges: list };
    });
  }

  function addCustomBadge() {
    if (!customBadgeUrl.trim()) {
      setMessage("กรุณาอัปโหลดรูปหรือวาง URL รูปตราสัญลักษณ์ก่อน");
      return;
    }
    const label = customBadgeName.trim() || "Custom Badge";
    setMemberForm((m: any) => {
      if (!m) return m;
      const list: MemberBadge[] = Array.isArray(m.badges) ? [...m.badges] : [];
      list.push({
        id: uid(),
        type: "custom",
        label,
        iconUrl: customBadgeUrl.trim(),
      });
      return { ...m, badges: list };
    });
    setCustomBadgeName("");
    setCustomBadgeUrl("");
  }

  function field(
    label: string,
    path: string,
    placeholder = "",
    type = "text"
  ) {
    const value = path.split(".").reduce((o: any, k) => o?.[k], data) ?? "";
    return (
      <label className="field">
        <span>{label}</span>
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => update(path, e.target.value)}
        />
      </label>
    );
  }

  function color(label: string, path: string, fallback = "#38bdf8") {
    const value =
      path.split(".").reduce((o: any, k) => o?.[k], data) || fallback;
    return (
      <label className="field color-field">
        <span>{label}</span>
        <div>
          <input
            type="color"
            value={/^#[0-9a-f]{6}$/i.test(value) ? value : fallback}
            onChange={(e) => update(path, e.target.value)}
          />
          <input value={value} onChange={(e) => update(path, e.target.value)} />
        </div>
      </label>
    );
  }

  function uploadField(label: string, path: string) {
    const value = path.split(".").reduce((o: any, k) => o?.[k], data) ?? "";
    return (
      <div className="field">
        <span>{label}</span>
        <input
          value={value}
          placeholder="วาง URL รูปภาพ หรืออัปโหลดไฟล์"
          onChange={(e) => update(path, e.target.value)}
        />
        <label className="upload-btn">
          {uploading === path
            ? "กำลังอัปโหลด..."
            : "เลือกไฟล์จาก iPhone / อุปกรณ์"}
          <input
            hidden
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f, path);
              e.currentTarget.value = "";
            }}
          />
        </label>
        {value && <img src={value} alt="preview" className="upload-preview" />}
      </div>
    );
  }

  function nav(id: string, label: string) {
    return (
      <button
        className={`nav-btn ${tab === id ? "active" : ""}`}
        onClick={() => setTab(id)}
      >
        {label}
      </button>
    );
  }

  function addMember() {
    setCustomBadgeName("");
    setCustomBadgeUrl("");
    const defaultCat =
      memberCatFilter !== "all"
        ? memberCatFilter
        : data.categories[0]?.id || "";
    setMemberForm({
      id: uid(),
      categoryId: defaultCat,
      name: "",
      title: "",
      bio: "",
      avatarUrl: "",
      avatarDecorationUrl: "",
      avatarDecorationPreset: "none",
      bannerUrl: "",
      bannerColor: "",
      cardColor: "",
      cardColor2: "",
      cardGradientAngle: 135,
      cardBorderColor: "",
      cardGlow: false,
      cardAnimatedBorder: false,
      cardEffectColor: "",
      cardTag: "",
      cardTagColor: "",
      status: "online",
      statusText: "",
      statusIconUrl: "",
      statusColor: "#23A55A",
      statusSize: 26,
      discordId: "",
      nameFont: "",
      nameColor: "",
      nameColor2: "",
      nameThemeGradient: false,
      badges: [],
      socials: [],
    });
  }

  function duplicateMember(m: any) {
    setCustomBadgeName("");
    setCustomBadgeUrl("");
    const cloned = clone(m);
    cloned.id = uid();
    cloned.name = `${m.name || "สมาชิก"} (สำเนา)`;
    if (Array.isArray(cloned.badges)) {
      cloned.badges = cloned.badges.map((b: any) => ({ ...b, id: uid() }));
    }
    setMemberForm(cloned);
    setMessage("คัดลอกสไตล์การ์ดแล้ว แก้ไขชื่อและรูปโปรไฟล์แล้วกดบันทึกสมาชิกได้เลย");
  }

  async function moveMember(memberId: string, direction: "up" | "down") {
    if (busy) return;
    const list = [...data.members];
    const currentIdx = list.findIndex((m: any) => m.id === memberId);
    if (currentIdx < 0) return;

    const targetCatId = list[currentIdx].categoryId;
    const sameCatIndices = list
      .map((m: any, idx: number) => (m.categoryId === targetCatId ? idx : -1))
      .filter((idx: number) => idx >= 0);

    const posInCat = sameCatIndices.indexOf(currentIdx);
    const swapPosInCat = direction === "up" ? posInCat - 1 : posInCat + 1;
    if (swapPosInCat < 0 || swapPosInCat >= sameCatIndices.length) return;

    const swapIdx = sameCatIndices[swapPosInCat];
    [list[currentIdx], list[swapIdx]] = [list[swapIdx], list[currentIdx]];

    const nextData = { ...data, members: list };
    setData(nextData);
    await persistData(nextData, "อัปเดตลำดับสมาชิกและหน้าเว็บเรียบร้อยแล้ว");
  }

  async function saveMember() {
    if (!memberForm?.name?.trim()) {
      setMessage("กรุณากรอกชื่อสมาชิก");
      return;
    }
    const nextMembers = data.members.some((m: any) => m.id === memberForm.id)
      ? data.members.map((m: any) => (m.id === memberForm.id ? memberForm : m))
      : [...data.members, memberForm];
    const nextData = { ...data, members: nextMembers };
    setData(nextData);
    setMemberForm(null);
    await persistData(nextData, "บันทึกสมาชิกและอัปเดตหน้าเว็บเรียบร้อยแล้ว");
  }

  function addSocial() {
    setMemberForm((m: any) => ({
      ...m,
      socials: [
        ...(m.socials || []),
        { platform: "Instagram", url: "", enabled: true },
      ],
    }));
  }

  const gradColors =
    Array.isArray(data.theme?.gradient) && data.theme.gradient.length >= 2
      ? data.theme.gradient
      : defaultContent.theme.gradient;
  const activeGradient = `linear-gradient(${data.theme?.gradientAngle ?? 120}deg, ${gradColors.join(",")})`;
  const primaryColor = getPrimaryThemeColor(
    gradColors,
    data.theme?.accent || "#38bdf8"
  );
  const useBrandColors = data.display?.socialBrandColors !== false;

  const previewHasBanner = Boolean(
    memberForm?.bannerUrl?.trim() || memberForm?.bannerColor?.trim()
  );
  const previewCardBg = memberForm
    ? getMemberCardBackground(memberForm, data.theme?.cardBg || "#0e1016")
    : "#0e1016";
  const previewCardCutout =
    memberForm?.cardColor?.trim() ||
    memberForm?.cardColor2?.trim() ||
    data.theme?.cardBg ||
    "#0e1016";
  const previewEffectColor = (
    memberForm?.cardEffectColor ||
    memberForm?.cardBorderColor ||
    memberForm?.cardColor2 ||
    memberForm?.cardColor ||
    primaryColor
  ).trim();
  const previewCardBorder =
    memberForm?.cardGlow || memberForm?.cardAnimatedBorder
      ? previewEffectColor
      : memberForm?.cardBorderColor?.trim() ||
        data.theme?.cardBorderColor ||
        "rgba(255,255,255,0.1)";
  const previewTag = (memberForm?.cardTag || "").trim();
  const previewTagBg =
    (memberForm?.cardTagColor || "").trim() || primaryColor || "#ef4444";

  const visibleAdminMembers =
    memberCatFilter === "all"
      ? data.members
      : data.members.filter((m: any) => m.categoryId === memberCatFilter);

  if (!logged)
    return (
      <main className="admin-wrap">
        <div className="admin-panel" style={{ maxWidth: 440 }}>
          <div className="admin-card">
            <div className="brand" style={{ fontSize: 22 }}>
              RUSSIA LIST ADMIN
            </div>
            <p style={{ color: "#aa999b" }}>เข้าสู่ระบบผู้ดูแลเว็บไซต์</p>
            <form onSubmit={login}>
              <div className="field">
                <label>ADMIN PASSWORD</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="รหัสผ่านแอดมิน"
                />
              </div>
              <button className="btn" disabled={busy}>
                {busy ? "กำลังเข้าสู่ระบบ" : "เข้าสู่ระบบ"}
              </button>
            </form>
            {message && <p className="notice">{message}</p>}
          </div>
        </div>
      </main>
    );

  return (
    <main className="admin-wrap">
      <link rel="stylesheet" href={FONTS_URL} />
      <style>{`
        @import url("${FONTS_URL}");
        @keyframes adminPreviewGlow {
          0%, 100% {
            box-shadow: 0 0 16px ${previewEffectColor}66, 0 0 32px ${previewEffectColor}33;
          }
          50% {
            box-shadow: 0 0 24px ${previewEffectColor}aa, 0 0 46px ${previewEffectColor}55;
          }
        }
      `}</style>
      <div className="admin-panel">
        <header className="admin-header">
          <div>
            <div className="brand" style={{ fontSize: 21 }}>
              RUSSIA LIST ADMIN
            </div>
            <small>CONTROL CENTER</small>
          </div>
          <div className="header-actions">
            <a className="btn secondary" href="/" target="_blank">
              ดูหน้าบ้าน ↗
            </a>
            <button className="btn secondary" onClick={logout}>
              ออกจากระบบ
            </button>
          </div>
        </header>

        <div className="admin-layout">
          <aside className="admin-card admin-nav">
            <b>เมนูจัดการ</b>
            {nav("site", "⚙️ ข้อมูลเว็บไซต์")}
            {nav("members", "👥 สมาชิก")}
            {nav("categories", "🏷️ หมวดหมู่ / ตำแหน่ง")}
            {nav("theme", "🎨 ธีมและฟอนต์")}
            {nav("media", "🖼️ รูปภาพ / แบนเนอร์")}
            {nav("music", "♫ เพลง")}
            {nav("display", "▦ การแสดงผล")}
            {nav("advanced", "{} ขั้นสูง (JSON)")}
          </aside>

          <section className="admin-content">
            <div className="admin-card section-card">
              <div className="section-title">
                <div>
                  <h2>
                    {
                      (
                        {
                          site: "ข้อมูลเว็บไซต์",
                          members: "จัดการสมาชิก",
                          categories: "หมวดหมู่และตำแหน่ง",
                          theme: "ธีมและฟอนต์",
                          media: "รูปภาพและแบนเนอร์",
                          music: "ตั้งค่าเพลง",
                          display: "การแสดงผล",
                          advanced: "ตัวแก้ไขขั้นสูง",
                        } as any
                      )[tab]
                    }
                  </h2>
                  <p>แก้ไขข้อมูลด้วยแบบฟอร์ม แล้วกดบันทึกและเผยแพร่</p>
                </div>
                <button className="btn" onClick={save} disabled={busy}>
                  {busy ? "กำลังบันทึก..." : "บันทึกและเผยแพร่"}
                </button>
              </div>

              {tab === "site" && (
                <div className="form-grid">
                  {field("ชื่อเว็บไซต์ (มุมซ้ายบน)", "site.name")}
                  {field("ข้อความ Tagline (ด้านบนหัวข้อ)", "site.tagline")}
                  {field("หัวข้อหลัก", "site.welcomeTitle")}
                  {field("คำอธิบายหน้าแรก", "site.welcomeText")}
                  <div className="full">
                    {field("ข้อความท้ายเว็บ", "site.footerText")}
                  </div>

                  <div
                    className="full"
                    style={{
                      marginTop: 8,
                      padding: 12,
                      borderRadius: 12,
                      background: "rgba(88, 101, 242, 0.08)",
                      border: "1px solid rgba(88, 101, 242, 0.28)",
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 700,
                        marginBottom: 8,
                        color: "#c7d2fe",
                      }}
                    >
                      🔗 ปุ่มเข้าร่วม Discord หลัก & ลิงก์กลุ่มตรงส่วนหัวเว็บ
                    </div>
                    <div className="form-grid">
                      {field(
                        "ลิงก์เชิญเข้า Discord หลัก (Discord Invite URL)",
                        "site.discordInviteUrl",
                        "https://discord.gg/..."
                      )}
                      {field(
                        "ข้อความปุ่ม Discord",
                        "site.discordButtonText",
                        "เข้าร่วม Discord"
                      )}
                      {field(
                        "ลิงก์กลุ่มเสริม (เช่น Roblox Group / เพจ)",
                        "site.groupUrl",
                        "https://www.roblox.com/groups/..."
                      )}
                      {field(
                        "ข้อความปุ่มกลุ่มเสริม",
                        "site.groupButtonText",
                        "เข้ากลุ่ม Roblox"
                      )}
                    </div>
                  </div>
                </div>
              )}

              {tab === "members" && (
                <>
                  <div className="toolbar">
                    <p>
                      สมาชิกทั้งหมด {data.members.length} คน (กด ↑ ↓ เรียงลำดับ หรือกด “คัดลอก” เพื่อโคลนสไตล์การ์ด)
                    </p>
                    <button className="btn" onClick={addMember}>
                      ＋ เพิ่มสมาชิก
                    </button>
                  </div>

                  {/* ตัวกรองหมวดหมู่ในหน้าแอดมิน */}
                  {data.categories.length > 1 && (
                    <div
                      style={{
                        display: "flex",
                        gap: 6,
                        flexWrap: "wrap",
                        marginBottom: 12,
                      }}
                    >
                      <button
                        type="button"
                        className={`btn ${
                          memberCatFilter === "all" ? "" : "secondary"
                        }`}
                        style={{ padding: "5px 12px", fontSize: 12 }}
                        onClick={() => setMemberCatFilter("all")}
                      >
                        ทั้งหมด ({data.members.length})
                      </button>
                      {data.categories.map((cat: any) => {
                        const cnt = data.members.filter(
                          (m: any) => m.categoryId === cat.id
                        ).length;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            className={`btn ${
                              memberCatFilter === cat.id ? "" : "secondary"
                            }`}
                            style={{ padding: "5px 12px", fontSize: 12 }}
                            onClick={() => setMemberCatFilter(cat.id)}
                          >
                            {cat.name} ({cnt})
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {visibleAdminMembers.length === 0 && (
                    <div className="empty-admin">
                      ยังไม่มีสมาชิกในหมวดนี้ กด “เพิ่มสมาชิก” เพื่อเริ่มต้น
                    </div>
                  )}
                  <div className="member-list">
                    {visibleAdminMembers.map((m: any) => {
                      const sameCatMembers = data.members.filter(
                        (x: any) => x.categoryId === m.categoryId
                      );
                      const posInCat = sameCatMembers.findIndex(
                        (x: any) => x.id === m.id
                      );
                      const effCol = (
                        m.cardEffectColor ||
                        m.cardBorderColor ||
                        m.cardColor2 ||
                        m.cardColor ||
                        primaryColor
                      ).trim();
                      const tagText = (m.cardTag || "").trim();
                      const tagBg =
                        (m.cardTagColor || "").trim() || primaryColor;

                      return (
                        <article
                          className="member-row"
                          key={m.id}
                          style={{
                            background: getMemberCardBackground(m, "#12131a"),
                            borderColor:
                              m.cardGlow || m.cardAnimatedBorder
                                ? effCol
                                : m.cardBorderColor?.trim() ||
                                  "rgba(255,255,255,0.08)",
                            boxShadow: m.cardGlow
                              ? `0 0 14px ${effCol}44`
                              : undefined,
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              width: 48,
                              height: 48,
                              flexShrink: 0,
                            }}
                          >
                            <img
                              src={
                                m.avatarUrl || "https://placehold.co/80x80?text=R"
                              }
                              alt={m.name}
                              style={{
                                width: "100%",
                                height: "100%",
                                borderRadius: "50%",
                                objectFit: "cover",
                              }}
                            />
                            {m.avatarDecorationUrl ? (
                              <img
                                src={m.avatarDecorationUrl}
                                alt=""
                                style={{
                                  position: "absolute",
                                  top: "50%",
                                  left: "50%",
                                  width: "126%",
                                  height: "126%",
                                  transform: "translate(-50%, -50%)",
                                  objectFit: "contain",
                                  pointerEvents: "none",
                                }}
                              />
                            ) : m.avatarDecorationPreset &&
                              m.avatarDecorationPreset !== "none" ? (
                              <div
                                style={{
                                  position: "absolute",
                                  top: "50%",
                                  left: "50%",
                                  width: "126%",
                                  height: "126%",
                                  transform: "translate(-50%, -50%)",
                                  pointerEvents: "none",
                                }}
                              >
                                <DiscordDecoration
                                  preset={m.avatarDecorationPreset}
                                />
                              </div>
                            ) : null}
                            <MemberStatusBadge
                              status={m.status}
                              statusText={m.statusText}
                              statusIconUrl={m.statusIconUrl}
                              statusColor={m.statusColor}
                              cutoutColor={m.cardColor?.trim() || "#12131a"}
                              size={Math.min(
                                22,
                                Math.max(
                                  14,
                                  Math.round((Number(m.statusSize) || 26) * 0.65)
                                )
                              )}
                            />
                          </div>
                          <div className="member-info">
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 6,
                                flexWrap: "wrap",
                              }}
                            >
                              {tagText ? (
                                <span
                                  style={{
                                    fontSize: 9,
                                    fontWeight: 800,
                                    padding: "2px 7px",
                                    borderRadius: 999,
                                    background: tagBg,
                                    color: getContrastText(tagBg),
                                    textTransform: "uppercase",
                                  }}
                                >
                                  {tagText}
                                </span>
                              ) : null}
                              <b style={nameStyle(m, activeGradient)}>{m.name}</b>
                              {Array.isArray(m.badges) && m.badges.length > 0 && (
                                <span
                                  style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 4,
                                  }}
                                >
                                  {m.badges.map((b: MemberBadge) => (
                                    <span key={b.id} title={b.label}>
                                      <BadgeIcon badge={b} size={14} />
                                    </span>
                                  ))}
                                </span>
                              )}
                              {m.cardGlow ? (
                                <span
                                  style={{
                                    fontSize: 10,
                                    padding: "1px 6px",
                                    borderRadius: 999,
                                    background: "rgba(56, 189, 248, 0.16)",
                                    border: "1px solid rgba(56, 189, 248, 0.4)",
                                    color: "#7dd3fc",
                                  }}
                                >
                                  Glow
                                </span>
                              ) : null}
                              {m.cardAnimatedBorder ? (
                                <span
                                  style={{
                                    fontSize: 10,
                                    padding: "1px 6px",
                                    borderRadius: 999,
                                    background: "rgba(192, 132, 252, 0.16)",
                                    border: "1px solid rgba(192, 132, 252, 0.4)",
                                    color: "#e9d5ff",
                                  }}
                                >
                                  ไฟวิ่ง
                                </span>
                              ) : null}
                            </div>
                            <small>
                              {m.title || "ไม่ระบุตำแหน่ง"} ·{" "}
                              {data.categories.find(
                                (c: any) => c.id === m.categoryId
                              )?.name || "ไม่มีหมวด"}
                              {m.bio?.trim() ? ` · “${m.bio.trim()}”` : ""}
                            </small>
                            {(m.socials ?? []).filter((s: any) => s.url).length >
                              0 && (
                              <div
                                style={{
                                  display: "flex",
                                  gap: 6,
                                  marginTop: 6,
                                  flexWrap: "wrap",
                                }}
                              >
                                {(m.socials ?? [])
                                  .filter((s: any) => s.url)
                                  .map((s: any, idx: number) => (
                                    <span
                                      key={idx}
                                      title={s.platform}
                                      style={{
                                        width: 24,
                                        height: 24,
                                        borderRadius: "50%",
                                        background: useBrandColors
                                          ? socialBg(
                                              s.platform,
                                              s.url,
                                              activeGradient
                                            )
                                          : activeGradient,
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        color: "#fff",
                                      }}
                                    >
                                      <SocialIcon
                                        platform={s.platform}
                                        url={s.url}
                                      />
                                    </span>
                                  ))}
                              </div>
                            )}
                          </div>

                          {/* ปุ่มเลื่อนลำดับขึ้น-ลง */}
                          <div
                            style={{
                              display: "inline-flex",
                              gap: 4,
                              alignItems: "center",
                            }}
                          >
                            <button
                              type="button"
                              className="btn secondary"
                              title="เลื่อนขึ้น"
                              disabled={busy || posInCat <= 0}
                              onClick={() => moveMember(m.id, "up")}
                              style={{ padding: "6px 9px" }}
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              className="btn secondary"
                              title="เลื่อนลง"
                              disabled={
                                busy ||
                                posInCat < 0 ||
                                posInCat >= sameCatMembers.length - 1
                              }
                              onClick={() => moveMember(m.id, "down")}
                              style={{ padding: "6px 9px" }}
                            >
                              ↓
                            </button>
                          </div>

                          <button
                            type="button"
                            className="btn secondary"
                            title="คัดลอกสไตล์การ์ดนี้ไปสร้างสมาชิกใหม่"
                            onClick={() => duplicateMember(m)}
                          >
                            คัดลอก
                          </button>

                          <button
                            className="btn secondary"
                            onClick={() => {
                              setCustomBadgeName("");
                              setCustomBadgeUrl("");
                              setMemberForm(clone(m));
                            }}
                          >
                            แก้ไข
                          </button>
                          <button
                            className="btn danger"
                            onClick={async () => {
                              if (confirm(`ลบ ${m.name}?`)) {
                                const nextData = {
                                  ...data,
                                  members: data.members.filter(
                                    (a: any) => a.id !== m.id
                                  ),
                                };
                                setData(nextData);
                                await persistData(
                                  nextData,
                                  `ลบ ${m.name} และอัปเดตหน้าเว็บแล้ว`
                                );
                              }
                            }}
                          >
                            ลบ
                          </button>
                        </article>
                      );
                    })}
                  </div>
                </>
              )}

              {tab === "categories" && (
                <>
                  <div className="toolbar">
                    <p>จัดการกลุ่มตำแหน่งที่แสดงหน้าเว็บ</p>
                    <button
                      className="btn"
                      onClick={() =>
                        setCategoryForm({
                          id: uid(),
                          name: "NEW CATEGORY",
                          subtitle: "",
                          order: data.categories.length,
                        })
                      }
                    >
                      ＋ เพิ่มหมวดหมู่
                    </button>
                  </div>
                  {data.categories.map((c: any) => (
                    <article className="category-row" key={c.id}>
                      <div>
                        <b>{c.name}</b>
                        <small>{c.subtitle}</small>
                      </div>
                      <button
                        className="btn secondary"
                        onClick={() => setCategoryForm(clone(c))}
                      >
                        แก้ไข
                      </button>
                      <button
                        className="btn danger"
                        onClick={() => {
                          if (
                            confirm(
                              `ลบหมวด ${c.name}? สมาชิกในหมวดนี้จะยังอยู่แต่ไม่แสดงในหมวด`
                            )
                          )
                            setData((x: any) => ({
                              ...x,
                              categories: x.categories.filter(
                                (a: any) => a.id !== c.id
                              ),
                            }));
                        }}
                      >
                        ลบ
                      </button>
                    </article>
                  ))}
                </>
              )}

              {tab === "theme" && (
                <>
                  <div style={{ marginBottom: 22 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 10,
                        flexWrap: "wrap",
                        gap: 6,
                      }}
                    >
                      <h3 style={{ margin: 0 }}>
                        เลือกชุดสี Smooth Gradients (20 แบบ)
                      </h3>
                      <span style={{ fontSize: 12, color: "#aa999b" }}>
                        แตะเพื่อเปลี่ยนสีทั้งตัวอักษรและกรอบทันที
                      </span>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fill, minmax(112px, 1fr))",
                        gap: 10,
                      }}
                    >
                      {SMOOTH_GRADIENTS.map(([c1, c2], idx) => {
                        const isSelected =
                          Array.isArray(data.theme?.gradient) &&
                          data.theme.gradient.length === 2 &&
                          data.theme.gradient[0]?.toUpperCase() === c1 &&
                          data.theme.gradient[1]?.toUpperCase() === c2;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              const bright = getPrimaryThemeColor([c1, c2], c2);
                              setData((old: any) => {
                                const n = clone(old);
                                n.theme.gradient = [c1, c2];
                                n.theme.accent = bright;
                                n.theme.brandColor = bright;
                                n.theme.eyebrowColor = bright;
                                n.theme.roleColor = bright;
                                n.theme.avatarBorderColor = bright;
                                n.theme.cardBorderColor = `${bright}55`;
                                n.theme.dividerColor = `${bright}33`;
                                n.theme.cardBg = "#0e1016";
                                return n;
                              });
                              setMessage(
                                `เลือกชุดสี ${c1} → ${c2} แล้ว อย่าลืมกด "บันทึกและเผยแพร่"`
                              );
                            }}
                            style={{
                              background: "#12131a",
                              border: isSelected
                                ? "2px solid #ffffff"
                                : "1px solid rgba(255,255,255,0.14)",
                              borderRadius: 14,
                              padding: 8,
                              cursor: "pointer",
                              textAlign: "left",
                              color: "#fff",
                            }}
                          >
                            <div
                              style={{
                                height: 54,
                                borderRadius: 9,
                                background: `linear-gradient(120deg, ${c1}, ${c2})`,
                                marginBottom: 7,
                              }}
                            />
                            <div
                              style={{
                                fontSize: 10,
                                fontFamily: "monospace",
                                lineHeight: 1.4,
                                color: "#d8cfd0",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 4,
                                }}
                              >
                                <span
                                  style={{
                                    width: 7,
                                    height: 7,
                                    borderRadius: "50%",
                                    background: c1,
                                    display: "inline-block",
                                  }}
                                />
                                {c1}
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 4,
                                }}
                              >
                                <span
                                  style={{
                                    width: 7,
                                    height: 7,
                                    borderRadius: "50%",
                                    background: c2,
                                    display: "inline-block",
                                  }}
                                />
                                {c2}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <h3 style={{ marginBottom: 10 }}>
                    ปรับสีชื่อและกรอบแต่ละจุด
                  </h3>
                  <div className="form-grid" style={{ marginBottom: 18 }}>
                    {color(
                      "สีชื่อเว็บมุมซ้ายบน (RUSSIA LIST)",
                      "theme.brandColor",
                      primaryColor
                    )}
                    {color(
                      "สีข้อความด้านบน (Tagline)",
                      "theme.eyebrowColor",
                      primaryColor
                    )}
                    {color(
                      "สีชื่อยศในการ์ด (Owner / Admin)",
                      "theme.roleColor",
                      primaryColor
                    )}
                    {color(
                      "สีกรอบวงกลมรอบรูปโปรไฟล์",
                      "theme.avatarBorderColor",
                      primaryColor
                    )}
                    {color(
                      "สีกรอบการ์ดสมาชิก",
                      "theme.cardBorderColor",
                      primaryColor
                    )}
                    {color(
                      "สีพื้นหลังการ์ดสมาชิก",
                      "theme.cardBg",
                      "#0e1016"
                    )}
                    {color(
                      "สีเส้นคั่นหมวดหมู่",
                      "theme.dividerColor",
                      primaryColor
                    )}
                    {color("สีหลัก / แสงเรือง (Accent)", "theme.accent", primaryColor)}
                  </div>

                  <h3 style={{ marginBottom: 10 }}>สีพื้นหลังและฟอนต์</h3>
                  <div className="form-grid">
                    {color("สีพื้นหลังเว็บ", "theme.background", "#090a0f")}
                    {color("สีตัวอักษรหลัก", "theme.text", "#ffffff")}
                    {color("สีข้อความรอง", "theme.muted", "#9ca3af")}
                    <label className="field">
                      <span>องศา Gradient</span>
                      <input
                        type="number"
                        min="0"
                        max="360"
                        value={data.theme.gradientAngle}
                        onChange={(e) =>
                          update("theme.gradientAngle", Number(e.target.value))
                        }
                      />
                    </label>
                    <label className="field">
                      <span>ฟอนต์หลัก</span>
                      <select
                        value={data.theme.font}
                        onChange={(e) => update("theme.font", e.target.value)}
                      >
                        {fonts.map((f) => (
                          <option key={f}>{f}</option>
                        ))}
                      </select>
                    </label>
                    <label className="field">
                      <span>ฟอนต์หัวข้อ</span>
                      <select
                        value={data.theme.headingFont}
                        onChange={(e) =>
                          update("theme.headingFont", e.target.value)
                        }
                      >
                        {fonts.map((f) => (
                          <option key={f}>{f}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <h3>สี Gradient แบบกำหนดเอง (2–5 สี)</h3>
                  <div className="gradient-list">
                    {(data.theme.gradient || []).map((v: string, i: number) => (
                      <label className="field" key={i}>
                        <span>สีที่ {i + 1}</span>
                        <div className="color-inline">
                          <input
                            type="color"
                            value={v}
                            onChange={(e) =>
                              update(
                                "theme.gradient",
                                data.theme.gradient.map(
                                  (x: string, j: number) =>
                                    j === i ? e.target.value : x
                                )
                              )
                            }
                          />
                          <code>{v}</code>
                          <button
                            className="btn danger"
                            onClick={() =>
                              update(
                                "theme.gradient",
                                data.theme.gradient.filter(
                                  (_: any, j: number) => j !== i
                                )
                              )
                            }
                            disabled={data.theme.gradient.length <= 2}
                          >
                            ลบ
                          </button>
                        </div>
                      </label>
                    ))}
                    <button
                      className="btn secondary"
                      disabled={data.theme.gradient.length >= 5}
                      onClick={() =>
                        update("theme.gradient", [
                          ...data.theme.gradient,
                          "#38bdf8",
                        ])
                      }
                    >
                      ＋ เพิ่มสี Gradient
                    </button>
                  </div>
                  <label className="check-row">
                    <input
                      type="checkbox"
                      checked={!!data.theme.glow}
                      onChange={(e) => update("theme.glow", e.target.checked)}
                    />{" "}
                    เปิดเอฟเฟกต์แสงเรือง
                  </label>
                </>
              )}

              {tab === "media" && (
                <>
                  {uploadField("โลโก้เว็บไซต์", "site.logoUrl")}
                  {uploadField("แบนเนอร์หน้าแรก", "site.bannerUrl")}
                  {uploadField("ภาพพื้นหลัง", "site.backgroundUrl")}
                  <p className="help">
                    รองรับ PNG, JPG, WEBP และ GIF ขนาดไม่เกิน 4.5 MB ต่อไฟล์
                    ต้องสร้าง Storage bucket ตาม SQL ที่ให้ใน README ก่อนใช้อัปโหลด
                  </p>
                </>
              )}

              {tab === "music" && (
                <>
                  <label className="check-row">
                    <input
                      type="checkbox"
                      checked={!!data.music.enabled}
                      onChange={(e) =>
                        update("music.enabled", e.target.checked)
                      }
                    />{" "}
                    เปิดเครื่องเล่นเพลงบนเว็บไซต์
                  </label>

                  {field("ชื่อเพลง", "music.title", "RUSSIA MUSIC")}

                  <div className="field">
                    <span>ไฟล์เพลง MP3 (ไม่เกิน 4.5 MB)</span>
                    <input
                      value={data.music.mp3Url || ""}
                      placeholder="URL เพลงจะปรากฏหลังอัปโหลด"
                      onChange={(e) => update("music.mp3Url", e.target.value)}
                    />
                    <label className="upload-btn">
                      {uploading === "music.mp3Url"
                        ? "กำลังอัปโหลดเพลง..."
                        : "เลือกไฟล์ MP3 จาก iPhone / อุปกรณ์"}
                      <input
                        hidden
                        type="file"
                        accept=".mp3,audio/mpeg,audio/mp3"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) upload(file, "music.mp3Url");
                          e.currentTarget.value = "";
                        }}
                      />
                    </label>
                    {data.music.mp3Url ? (
                      <audio
                        controls
                        preload="none"
                        src={data.music.mp3Url}
                        style={{ width: "100%", marginTop: 10 }}
                      />
                    ) : null}
                    <p className="help">
                      อัปโหลดแล้วกดปุ่มบันทึกด้านบน เพลงจะเล่นวนซ้ำบนหน้าเว็บไซต์
                    </p>
                  </div>

                  {field(
                    "YouTube URL (ลิงก์สำรองเมื่อไม่มี MP3)",
                    "music.youtubeUrl",
                    "https://www.youtube.com/watch?v=..."
                  )}

                  <label className="field">
                    <span>ระดับเสียงเริ่มต้น</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={data.music.volume ?? 50}
                      onChange={(e) =>
                        update("music.volume", Number(e.target.value))
                      }
                    />
                    <b>{data.music.volume ?? 50}%</b>
                  </label>

                  <p className="help">
                    เครื่องเล่นมีปุ่มเล่น/หยุด ปิด/เปิดเสียง และย่อหน้าต่างเพลง
                    เบราว์เซอร์บนมือถืออาจต้องแตะหน้าจอก่อนจึงเริ่มเล่นเสียงได้
                  </p>
                </>
              )}

              {tab === "display" && (
                <>
                  <label className="check-row">
                    <input
                      type="checkbox"
                      checked={!!data.display.showDiscordId}
                      onChange={(e) =>
                        update("display.showDiscordId", e.target.checked)
                      }
                    />{" "}
                    แสดง Discord ID บนการ์ด
                  </label>
                  <label className="check-row">
                    <input
                      type="checkbox"
                      checked={!!data.display.animation}
                      onChange={(e) =>
                        update("display.animation", e.target.checked)
                      }
                    />{" "}
                    เปิดแอนิเมชัน
                  </label>
                  <label className="check-row">
                    <input
                      type="checkbox"
                      checked={data.display.card3dTilt !== false}
                      onChange={(e) =>
                        update("display.card3dTilt", e.target.checked)
                      }
                    />{" "}
                    เปิดการ์ดเอียง 3 มิติ + แสงสะท้อนโฮโลแกรมเวลาชี้เมาส์
                  </label>
                  <label className="check-row">
                    <input
                      type="checkbox"
                      checked={data.display.socialBrandColors !== false}
                      onChange={(e) =>
                        update("display.socialBrandColors", e.target.checked)
                      }
                    />{" "}
                    ไอคอนโซเชียลใช้สีแบรนด์ดั้งเดิม
                  </label>
                  <label className="field">
                    <span>จำนวนคอลัมน์สมาชิก</span>
                    <select
                      value={data.display.memberColumns}
                      onChange={(e) =>
                        update("display.memberColumns", Number(e.target.value))
                      }
                    >
                      <option value="1">1 คอลัมน์</option>
                      <option value="2">2 คอลัมน์</option>
                      <option value="3">3 คอลัมน์</option>
                      <option value="4">4 คอลัมน์</option>
                    </select>
                  </label>
                </>
              )}

              {tab === "advanced" && (
                <>
                  <p className="help">
                    สำหรับผู้ที่ต้องการแก้โครงสร้างข้อมูลโดยตรง
                    แนะนำให้สำรองข้อมูลก่อนแก้ไข
                  </p>
                  <textarea
                    className="json-editor"
                    spellCheck={false}
                    value={json}
                    onChange={(e) => setJson(e.target.value)}
                  />
                  <button
                    className="btn secondary"
                    onClick={() => {
                      try {
                        setData(mergeContent(JSON.parse(json)));
                        setMessage("โหลด JSON เข้าแบบฟอร์มแล้ว อย่าลืมกดบันทึก");
                      } catch {
                        setMessage("JSON ไม่ถูกต้อง");
                      }
                    }}
                  >
                    นำ JSON มาใช้ในแบบฟอร์ม
                  </button>
                </>
              )}

              {message && <p className="notice">{message}</p>}
            </div>
          </section>
        </div>

        {memberForm && (
          <div className="modal-backdrop">
            <div className="modal-card">
              <div className="section-title">
                <h2>
                  {data.members.some((m: any) => m.id === memberForm.id)
                    ? "แก้ไขสมาชิก"
                    : "เพิ่มสมาชิก"}
                </h2>
                <button
                  className="btn secondary"
                  onClick={() => setMemberForm(null)}
                >
                  ปิด
                </button>
              </div>

              {/* ตัวอย่างการ์ดสด */}
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  marginBottom: 16,
                  padding: "0 12px 16px",
                  borderRadius: 16,
                  background: previewCardBg,
                  border: `1.5px solid ${previewCardBorder}`,
                  boxShadow: memberForm.cardGlow
                    ? `0 0 20px ${previewEffectColor}77`
                    : undefined,
                  animation: memberForm.cardGlow
                    ? "adminPreviewGlow 2.8s ease-in-out infinite"
                    : undefined,
                  overflow: "hidden",
                }}
              >
                {previewTag ? (
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      zIndex: 6,
                      padding: "3px 9px",
                      borderRadius: 999,
                      fontSize: 10,
                      fontWeight: 800,
                      letterSpacing: "0.07em",
                      textTransform: "uppercase",
                      background: previewTagBg,
                      color: getContrastText(previewTagBg),
                      boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
                    }}
                  >
                    {previewTag}
                  </span>
                ) : null}

                {previewHasBanner ? (
                  <div
                    style={{
                      width: "calc(100% + 24px)",
                      marginLeft: -12,
                      marginRight: -12,
                      height: 86,
                      background:
                        memberForm.bannerColor?.trim() ||
                        "linear-gradient(120deg, #1e293b, #0f172a)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {memberForm.bannerUrl?.trim() ? (
                      <img
                        src={memberForm.bannerUrl.trim()}
                        alt="Banner preview"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    ) : null}
                  </div>
                ) : null}

                <div
                  style={{
                    position: "relative",
                    width: 88,
                    height: 88,
                    marginTop: previewHasBanner ? -44 : 16,
                    marginBottom: 8,
                    zIndex: 3,
                  }}
                >
                  <img
                    src={
                      memberForm.avatarUrl ||
                      "https://placehold.co/200x200/14161e/ffffff?text=R"
                    }
                    alt="Avatar preview"
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      objectFit: "cover",
                      display: "block",
                      background: previewCardCutout,
                      border: `2px solid ${
                        data.theme?.avatarBorderColor || primaryColor
                      }`,
                    }}
                  />
                  {memberForm.avatarDecorationUrl ? (
                    <img
                      src={memberForm.avatarDecorationUrl}
                      alt="Decoration preview"
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        width: "126%",
                        height: "126%",
                        transform: "translate(-50%, -50%)",
                        objectFit: "contain",
                        pointerEvents: "none",
                        zIndex: 2,
                      }}
                    />
                  ) : memberForm.avatarDecorationPreset &&
                    memberForm.avatarDecorationPreset !== "none" ? (
                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        width: "126%",
                        height: "126%",
                        transform: "translate(-50%, -50%)",
                        pointerEvents: "none",
                        zIndex: 2,
                      }}
                    >
                      <DiscordDecoration
                        preset={memberForm.avatarDecorationPreset}
                      />
                    </div>
                  ) : null}
                  <MemberStatusBadge
                    status={memberForm.status}
                    statusText={memberForm.statusText}
                    statusIconUrl={memberForm.statusIconUrl}
                    statusColor={memberForm.statusColor}
                    cutoutColor={previewCardCutout}
                    size={Number(memberForm.statusSize) || 26}
                  />
                </div>
                <div
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    marginBottom: 2,
                    ...nameStyle(memberForm, activeGradient),
                  }}
                >
                  {memberForm.name || "ตัวอย่างชื่อ"}
                </div>
                <MemberBadges badges={memberForm.badges} size={18} />
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: data.theme?.roleColor || primaryColor,
                    marginTop: 2,
                  }}
                >
                  {memberForm.title || "ตำแหน่ง / ยศ"}
                </div>
                {memberForm.bio?.trim() ? (
                  <div
                    style={{
                      marginTop: 8,
                      padding: "6px 12px",
                      borderRadius: 10,
                      background: "rgba(0,0,0,0.32)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      fontSize: 11,
                      color: "#e2e8f0",
                      maxWidth: 280,
                      textAlign: "center",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {memberForm.bio.trim()}
                  </div>
                ) : null}
                {(memberForm.cardGlow || memberForm.cardAnimatedBorder) && (
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: 10,
                      color: "#93c5fd",
                    }}
                  >
                    เอฟเฟกต์ที่เปิด:{" "}
                    {[
                      memberForm.cardGlow ? "แสงเรืองรอบการ์ด" : "",
                      memberForm.cardAnimatedBorder ? "เส้นขอบไฟวิ่ง" : "",
                    ]
                      .filter(Boolean)
                      .join(" + ")}
                  </div>
                )}
              </div>

              <div className="form-grid">
                <label className="field">
                  <span>ชื่อสมาชิก</span>
                  <input
                    value={memberForm.name || ""}
                    onChange={(e) =>
                      setMemberForm((m: any) => ({ ...m, name: e.target.value }))
                    }
                  />
                </label>
                <label className="field">
                  <span>ตำแหน่ง / ยศ</span>
                  <input
                    value={memberForm.title || ""}
                    onChange={(e) =>
                      setMemberForm((m: any) => ({
                        ...m,
                        title: e.target.value,
                      }))
                    }
                  />
                </label>

                {/* ช่องใส่คำคม / Bio ประจำตัว (แสดงตอนกดดูการ์ด) */}
                <label className="field full">
                  <span>💬 คำคม / Bio ประจำตัว (แสดงตอนกดเปิดดูการ์ด)</span>
                  <textarea
                    rows={2}
                    value={memberForm.bio || ""}
                    placeholder="เช่น ไม่พูดเยอะ เจ็บคอ / ยินดีต้อนรับสู่ RUSSIA..."
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: 10,
                      border: "1px solid rgba(255,255,255,0.14)",
                      background: "rgba(0,0,0,0.28)",
                      color: "#fff",
                      fontFamily: "inherit",
                      fontSize: 13,
                      resize: "vertical",
                    }}
                    onChange={(e) =>
                      setMemberForm((m: any) => ({
                        ...m,
                        bio: e.target.value,
                      }))
                    }
                  />
                </label>

                {/* ส่วนปรับป้ายแท็กมุมการ์ด + สีพื้นหลังการ์ด + เอฟเฟกต์ Neon Glow & เส้นขอบไฟวิ่ง */}
                <div
                  className="field full"
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.09)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                      flexWrap: "wrap",
                      marginBottom: 8,
                    }}
                  >
                    <span style={{ fontWeight: 700 }}>
                      🎨 สีการ์ด, ป้ายแท็กมุมการ์ด & เอฟเฟกต์พิเศษ
                    </span>
                    {memberForm.cardColor ||
                    memberForm.cardColor2 ||
                    memberForm.cardBorderColor ||
                    memberForm.cardGlow ||
                    memberForm.cardAnimatedBorder ||
                    memberForm.cardEffectColor ||
                    memberForm.cardTag ? (
                      <button
                        type="button"
                        className="btn secondary"
                        style={{ padding: "4px 10px", fontSize: 11 }}
                        onClick={() =>
                          setMemberForm((m: any) => ({
                            ...m,
                            cardColor: "",
                            cardColor2: "",
                            cardBorderColor: "",
                            cardGlow: false,
                            cardAnimatedBorder: false,
                            cardEffectColor: "",
                            cardTag: "",
                            cardTagColor: "",
                          }))
                        }
                      >
                        รีเซ็ตทั้งหมด
                      </button>
                    ) : null}
                  </div>

                  {/* ป้ายแท็กมุมซ้ายบนของการ์ด */}
                  <div
                    style={{
                      padding: 10,
                      borderRadius: 10,
                      background: "rgba(0, 0, 0, 0.25)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        display: "block",
                        marginBottom: 6,
                      }}
                    >
                      🏷️ ป้ายแท็กมุมการ์ด (เช่น LEADER, VIP, NEW)
                    </span>
                    <div
                      style={{
                        display: "flex",
                        gap: 6,
                        flexWrap: "wrap",
                        marginBottom: 8,
                      }}
                    >
                      {CORNER_TAG_PRESETS.map((p) => (
                        <button
                          key={p.label}
                          type="button"
                          onClick={() =>
                            setMemberForm((m: any) => ({
                              ...m,
                              cardTag: p.label,
                              cardTagColor: p.color,
                            }))
                          }
                          style={{
                            padding: "3px 9px",
                            borderRadius: 999,
                            border: "1px solid rgba(255,255,255,0.18)",
                            background: p.color,
                            color: getContrastText(p.color),
                            fontSize: 10,
                            fontWeight: 800,
                            cursor: "pointer",
                          }}
                        >
                          {p.label}
                        </button>
                      ))}
                      {memberForm.cardTag ? (
                        <button
                          type="button"
                          className="btn secondary"
                          style={{ padding: "2px 8px", fontSize: 10 }}
                          onClick={() =>
                            setMemberForm((m: any) => ({
                              ...m,
                              cardTag: "",
                              cardTagColor: "",
                            }))
                          }
                        >
                          เอาป้ายออก
                        </button>
                      ) : null}
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr auto",
                        gap: 8,
                        alignItems: "center",
                      }}
                    >
                      <input
                        value={memberForm.cardTag || ""}
                        placeholder="พิมพ์ข้อความป้ายแท็กสั้นๆ (ว่าง = ไม่แสดง)"
                        onChange={(e) =>
                          setMemberForm((m: any) => ({
                            ...m,
                            cardTag: e.target.value,
                          }))
                        }
                      />
                      <input
                        type="color"
                        title="สีป้ายแท็ก"
                        value={
                          /^#[0-9a-f]{6}$/i.test(memberForm.cardTagColor || "")
                            ? memberForm.cardTagColor
                            : "#ef4444"
                        }
                        onChange={(e) =>
                          setMemberForm((m: any) => ({
                            ...m,
                            cardTagColor: e.target.value,
                          }))
                        }
                        style={{ width: 42, height: 36, padding: 2 }}
                      />
                    </div>
                  </div>

                  {/* ชุดสีไล่สี 2 สีสำเร็จรูปสำหรับการ์ด */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(84px, 1fr))",
                      gap: 6,
                      marginBottom: 10,
                    }}
                  >
                    {CARD_GRADIENT_PRESETS.map((preset) => {
                      const active =
                        (memberForm.cardColor || "").toLowerCase() ===
                          preset.c1 &&
                        (memberForm.cardColor2 || "").toLowerCase() ===
                          preset.c2;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() =>
                            setMemberForm((m: any) => ({
                              ...m,
                              cardColor: preset.c1,
                              cardColor2: preset.c2,
                            }))
                          }
                          style={{
                            background: "#12131a",
                            border: active
                              ? "2px solid #ffffff"
                              : "1px solid rgba(255,255,255,0.12)",
                            borderRadius: 10,
                            padding: 5,
                            cursor: "pointer",
                            color: "#fff",
                            textAlign: "center",
                          }}
                        >
                          <div
                            style={{
                              height: 26,
                              borderRadius: 6,
                              background: `linear-gradient(135deg, ${preset.c1}, ${preset.c2})`,
                              marginBottom: 4,
                            }}
                          />
                          <span style={{ fontSize: 10, lineHeight: 1.2 }}>
                            {preset.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="form-grid" style={{ marginBottom: 10 }}>
                    <label className="field color-field">
                      <span>สีการ์ด สีที่ 1</span>
                      <div>
                        <input
                          type="color"
                          value={
                            /^#[0-9a-f]{6}$/i.test(memberForm.cardColor || "")
                              ? memberForm.cardColor
                              : "#1e1b4b"
                          }
                          onChange={(e) =>
                            setMemberForm((m: any) => ({
                              ...m,
                              cardColor: e.target.value,
                            }))
                          }
                        />
                        <input
                          value={memberForm.cardColor || ""}
                          placeholder="ว่าง = ใช้สีธีมเว็บ"
                          onChange={(e) =>
                            setMemberForm((m: any) => ({
                              ...m,
                              cardColor: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </label>

                    <label className="field color-field">
                      <span>สีการ์ด สีที่ 2 (ใส่เพื่อให้ไล่สี)</span>
                      <div>
                        <input
                          type="color"
                          value={
                            /^#[0-9a-f]{6}$/i.test(memberForm.cardColor2 || "")
                              ? memberForm.cardColor2
                              : "#4c1d95"
                          }
                          onChange={(e) =>
                            setMemberForm((m: any) => ({
                              ...m,
                              cardColor2: e.target.value,
                            }))
                          }
                        />
                        <input
                          value={memberForm.cardColor2 || ""}
                          placeholder="ว่าง = สีเดียว"
                          onChange={(e) =>
                            setMemberForm((m: any) => ({
                              ...m,
                              cardColor2: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </label>

                    <label className="field">
                      <span>ทิศทางไล่สีการ์ด</span>
                      <select
                        value={memberForm.cardGradientAngle ?? 135}
                        onChange={(e) =>
                          setMemberForm((m: any) => ({
                            ...m,
                            cardGradientAngle: Number(e.target.value),
                          }))
                        }
                      >
                        <option value={180}>บน → ล่าง (180°)</option>
                        <option value={135}>เฉียงลงขวา (135°)</option>
                        <option value={90}>ซ้าย → ขวา (90°)</option>
                        <option value={45}>เฉียงขึ้นขวา (45°)</option>
                        <option value={0}>ล่าง → บน (0°)</option>
                      </select>
                    </label>

                    <label className="field color-field">
                      <span>สีขอบการ์ด (เฉพาะคนนี้)</span>
                      <div>
                        <input
                          type="color"
                          value={
                            /^#[0-9a-f]{6}$/i.test(
                              memberForm.cardBorderColor || ""
                            )
                              ? memberForm.cardBorderColor
                              : "#6366f1"
                          }
                          onChange={(e) =>
                            setMemberForm((m: any) => ({
                              ...m,
                              cardBorderColor: e.target.value,
                            }))
                          }
                        />
                        <input
                          value={memberForm.cardBorderColor || ""}
                          placeholder="ว่าง = ใช้สีขอบธีมเว็บ"
                          onChange={(e) =>
                            setMemberForm((m: any) => ({
                              ...m,
                              cardBorderColor: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </label>
                  </div>

                  {/* ตัวเลือกเอฟเฟกต์พิเศษบนการ์ด */}
                  <div
                    style={{
                      padding: 10,
                      borderRadius: 10,
                      background: "rgba(0, 0, 0, 0.25)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#e2e8f0" }}>
                      ✨ เอฟเฟกต์พิเศษรอบการ์ด
                    </span>
                    <label className="check-row" style={{ margin: 0 }}>
                      <input
                        type="checkbox"
                        checked={!!memberForm.cardGlow}
                        onChange={(e) =>
                          setMemberForm((m: any) => ({
                            ...m,
                            cardGlow: e.target.checked,
                          }))
                        }
                      />{" "}
                      เปิดแสงเรืองรอบการ์ด (Neon Glow)
                    </label>
                    <label className="check-row" style={{ margin: 0 }}>
                      <input
                        type="checkbox"
                        checked={!!memberForm.cardAnimatedBorder}
                        onChange={(e) =>
                          setMemberForm((m: any) => ({
                            ...m,
                            cardAnimatedBorder: e.target.checked,
                          }))
                        }
                      />{" "}
                      เปิดเส้นขอบไฟวิ่งรอบการ์ด (Animated Border)
                    </label>
                    {(memberForm.cardGlow || memberForm.cardAnimatedBorder) && (
                      <label className="field color-field" style={{ marginTop: 4 }}>
                        <span>สีแสงเรือง / สีเส้นขอบไฟวิ่ง</span>
                        <div>
                          <input
                            type="color"
                            value={
                              /^#[0-9a-f]{6}$/i.test(
                                memberForm.cardEffectColor || ""
                              )
                                ? memberForm.cardEffectColor
                                : previewEffectColor
                            }
                            onChange={(e) =>
                              setMemberForm((m: any) => ({
                                ...m,
                                cardEffectColor: e.target.value,
                              }))
                            }
                          />
                          <input
                            value={memberForm.cardEffectColor || ""}
                            placeholder="ว่าง = ใช้สีเดียวกับการ์ด/ธีม"
                            onChange={(e) =>
                              setMemberForm((m: any) => ({
                                ...m,
                                cardEffectColor: e.target.value,
                              }))
                            }
                          />
                        </div>
                      </label>
                    )}
                  </div>
                </div>

                {/* ส่วนตั้งค่าสถานะออนไลน์แบบ Discord */}
                <div
                  className="field full"
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.09)",
                  }}
                >
                  <span style={{ fontWeight: 700, marginBottom: 8, display: "block" }}>
                    🟢 สถานะออนไลน์แบบ Discord (มุมขวาล่างรูปโปรไฟล์)
                  </span>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
                      gap: 6,
                      marginBottom: 10,
                    }}
                  >
                    {DISCORD_STATUSES.map((st) => {
                      const active = (memberForm.status || "none") === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() =>
                            setMemberForm((m: any) => ({
                              ...m,
                              status: st.id,
                            }))
                          }
                          style={{
                            background: active
                              ? "rgba(35, 165, 90, 0.2)"
                              : "#12131a",
                            border: active
                              ? "2px solid #23A55A"
                              : "1px solid rgba(255,255,255,0.12)",
                            borderRadius: 10,
                            padding: "8px 4px",
                            cursor: "pointer",
                            color: "#fff",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 5,
                            textAlign: "center",
                          }}
                        >
                          <div
                            style={{
                              height: 24,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            {st.id === "none" ? (
                              <span style={{ fontSize: 12, color: "#9ca3af" }}>
                                —
                              </span>
                            ) : (
                              <StatusIcon
                                status={st.id}
                                statusIconUrl={memberForm.statusIconUrl}
                                statusColor={memberForm.statusColor}
                                cutoutColor="#12131a"
                                size={20}
                              />
                            )}
                          </div>
                          <span style={{ fontSize: 10, lineHeight: 1.2 }}>
                            {st.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {memberForm.status && memberForm.status !== "none" ? (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 10,
                        paddingTop: 8,
                        borderTop: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <div
                        style={{
                          padding: 8,
                          borderRadius: 8,
                          background: "rgba(0,0,0,0.22)",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: 6,
                            fontSize: 12,
                          }}
                        >
                          <span>ขนาดความใหญ่ไอคอนสถานะ</span>
                          <b>{Number(memberForm.statusSize) || 26} px</b>
                        </div>
                        <input
                          type="range"
                          min="16"
                          max="46"
                          value={Number(memberForm.statusSize) || 26}
                          onChange={(e) =>
                            setMemberForm((m: any) => ({
                              ...m,
                              statusSize: Number(e.target.value),
                            }))
                          }
                          style={{ width: "100%", marginBottom: 6 }}
                        />
                        <div
                          style={{
                            display: "flex",
                            gap: 6,
                            flexWrap: "wrap",
                          }}
                        >
                          {[
                            { label: "เล็ก (20px)", val: 20 },
                            { label: "กลาง (26px)", val: 26 },
                            { label: "ใหญ่ (34px)", val: 34 },
                            { label: "ใหญ่มาก (42px)", val: 42 },
                          ].map((opt) => (
                            <button
                              key={opt.val}
                              type="button"
                              className="btn secondary"
                              style={{
                                padding: "4px 9px",
                                fontSize: 11,
                                borderColor:
                                  (Number(memberForm.statusSize) || 26) ===
                                  opt.val
                                    ? "#23A55A"
                                    : undefined,
                              }}
                              onClick={() =>
                                setMemberForm((m: any) => ({
                                  ...m,
                                  statusSize: opt.val,
                                }))
                              }
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <input
                        value={memberForm.statusText || ""}
                        placeholder="ข้อความสถานะ (เช่น กำลังเล่น VR / ออนไลน์ — แสดงเมื่อเปิดการ์ด)"
                        onChange={(e) =>
                          setMemberForm((m: any) => ({
                            ...m,
                            statusText: e.target.value,
                          }))
                        }
                      />

                      {memberForm.status === "custom" ? (
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 8,
                            padding: 8,
                            borderRadius: 8,
                            background: "rgba(0,0,0,0.25)",
                          }}
                        >
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns: "1fr auto",
                              gap: 8,
                              alignItems: "center",
                            }}
                          >
                            <input
                              value={memberForm.statusIconUrl || ""}
                              placeholder="วาง URL รูปไอคอนสถานะ (.png / .gif) หรืออัปโหลด"
                              onChange={(e) =>
                                setMemberForm((m: any) => ({
                                  ...m,
                                  statusIconUrl: e.target.value,
                                }))
                              }
                            />
                            <input
                              type="color"
                              title="เลือกสีจุดสถานะ (กรณีไม่ใช้รูป)"
                              value={
                                /^#[0-9a-f]{6}$/i.test(
                                  memberForm.statusColor || ""
                                )
                                  ? memberForm.statusColor
                                  : "#23A55A"
                              }
                              onChange={(e) =>
                                setMemberForm((m: any) => ({
                                  ...m,
                                  statusColor: e.target.value,
                                }))
                              }
                              style={{ width: 42, height: 36, padding: 2 }}
                            />
                          </div>
                          <div
                            style={{
                              display: "flex",
                              gap: 8,
                              flexWrap: "wrap",
                            }}
                          >
                            <label className="upload-btn" style={{ margin: 0 }}>
                              {uploading === "member.statusIconUrl"
                                ? "กำลังอัปโหลด..."
                                : "อัปโหลดรูปสถานะเอง"}
                              <input
                                hidden
                                type="file"
                                accept="image/png,image/jpeg,image/webp,image/gif"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) uploadMemberFile(f, "statusIconUrl");
                                  e.currentTarget.value = "";
                                }}
                              />
                            </label>
                            {memberForm.statusIconUrl ? (
                              <button
                                type="button"
                                className="btn danger"
                                onClick={() =>
                                  setMemberForm((m: any) => ({
                                    ...m,
                                    statusIconUrl: "",
                                  }))
                                }
                              >
                                ลบรูปสถานะ
                              </button>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                {/* ส่วนตั้งค่าแบนเนอร์สมาชิกแยกแต่ละคน */}
                <div
                  className="field full"
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.09)",
                  }}
                >
                  <span style={{ fontWeight: 700, marginBottom: 8, display: "block" }}>
                    🖼️ แบนเนอร์สมาชิก (แยกแต่ละคน · ใส่รูปหรือ GIF เคลื่อนไหวได้)
                  </span>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr auto",
                      gap: 8,
                      alignItems: "center",
                      marginBottom: 8,
                    }}
                  >
                    <input
                      value={memberForm.bannerUrl || ""}
                      placeholder="วาง URL รูปแบนเนอร์ หรือ .gif เคลื่อนไหว"
                      onChange={(e) =>
                        setMemberForm((m: any) => ({
                          ...m,
                          bannerUrl: e.target.value,
                        }))
                      }
                    />
                    <input
                      type="color"
                      title="เลือกสีพื้นแบนเนอร์ (กรณีไม่ใส่รูป)"
                      value={
                        /^#[0-9a-f]{6}$/i.test(memberForm.bannerColor || "")
                          ? memberForm.bannerColor
                          : "#1e293b"
                      }
                      onChange={(e) =>
                        setMemberForm((m: any) => ({
                          ...m,
                          bannerColor: e.target.value,
                        }))
                      }
                      style={{ width: 42, height: 36, padding: 2 }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <label className="upload-btn" style={{ margin: 0 }}>
                      {uploading === "member.bannerUrl"
                        ? "กำลังอัปโหลดแบนเนอร์..."
                        : "อัปโหลดรูป / GIF แบนเนอร์จากเครื่อง"}
                      <input
                        hidden
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) uploadMemberFile(f, "bannerUrl");
                          e.currentTarget.value = "";
                        }}
                      />
                    </label>
                    {previewHasBanner ? (
                      <button
                        type="button"
                        className="btn danger"
                        onClick={() =>
                          setMemberForm((m: any) => ({
                            ...m,
                            bannerUrl: "",
                            bannerColor: "",
                          }))
                        }
                      >
                        ลบแบนเนอร์
                      </button>
                    ) : null}
                  </div>
                </div>

                <div className="field full">
                  <span>ฟอนต์ชื่อ (เฉพาะคนนี้)</span>
                  <select
                    value={memberForm.nameFont || ""}
                    onChange={(e) =>
                      setMemberForm((m: any) => ({
                        ...m,
                        nameFont: e.target.value,
                      }))
                    }
                  >
                    <option value="">ใช้ฟอนต์หลักของเว็บ</option>
                    <optgroup label="🎮 ฟอนต์ 8-Bit / Pixel">
                      {PIXEL_FONTS.map((f) => (
                        <option key={f} value={f}>
                          {f} (8-Bit)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="✨ ฟอนต์ไทย & อังกฤษ">
                      {GENERAL_FONTS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
                <label className="field color-field">
                  <span>สีชื่อ สีที่ 1</span>
                  <div>
                    <input
                      type="color"
                      value={
                        /^#[0-9a-f]{6}$/i.test(memberForm.nameColor || "")
                          ? memberForm.nameColor
                          : "#ffffff"
                      }
                      onChange={(e) =>
                        setMemberForm((m: any) => ({
                          ...m,
                          nameColor: e.target.value,
                        }))
                      }
                    />
                    <input
                      value={memberForm.nameColor || ""}
                      placeholder="ว่าง = สีเดิมของธีม"
                      onChange={(e) =>
                        setMemberForm((m: any) => ({
                          ...m,
                          nameColor: e.target.value,
                        }))
                      }
                    />
                  </div>
                </label>
                <label className="field color-field">
                  <span>สีชื่อ สีที่ 2 (ใส่เพื่อให้ไล่สี)</span>
                  <div>
                    <input
                      type="color"
                      value={
                        /^#[0-9a-f]{6}$/i.test(memberForm.nameColor2 || "")
                          ? memberForm.nameColor2
                          : "#38bdf8"
                      }
                      onChange={(e) =>
                        setMemberForm((m: any) => ({
                          ...m,
                          nameColor2: e.target.value,
                        }))
                      }
                    />
                    <input
                      value={memberForm.nameColor2 || ""}
                      placeholder="ว่าง = สีเดียว"
                      onChange={(e) =>
                        setMemberForm((m: any) => ({
                          ...m,
                          nameColor2: e.target.value,
                        }))
                      }
                    />
                  </div>
                </label>
                <label className="check-row full">
                  <input
                    type="checkbox"
                    checked={!!memberForm.nameThemeGradient}
                    onChange={(e) =>
                      setMemberForm((m: any) => ({
                        ...m,
                        nameThemeGradient: e.target.checked,
                      }))
                    }
                  />{" "}
                  ชื่อไล่สีตามธีมเว็บ (ทับสีด้านบน)
                </label>

                <div
                  className="field full"
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.09)",
                  }}
                >
                  <span style={{ fontWeight: 700, marginBottom: 6, display: "block" }}>
                    🏅 ตราสัญลักษณ์ใต้ชื่อ (เลือกได้หลายตรา + สร้างตราเองได้)
                  </span>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(92px, 1fr))",
                      gap: 6,
                      marginBottom: 12,
                    }}
                  >
                    {DISCORD_BADGES.map((b) => {
                      const selected = (memberForm.badges || []).some(
                        (item: MemberBadge) =>
                          item.type === "preset" && item.preset === b.id
                      );
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => togglePresetBadge(b.id, b.label)}
                          style={{
                            background: selected
                              ? "rgba(88, 101, 242, 0.22)"
                              : "#12131a",
                            border: selected
                              ? "2px solid #5865F2"
                              : "1px solid rgba(255,255,255,0.12)",
                            borderRadius: 10,
                            padding: "7px 5px",
                            cursor: "pointer",
                            color: "#fff",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 4,
                            textAlign: "center",
                          }}
                        >
                          <PresetBadgeSvg preset={b.id} size={20} />
                          <span
                            style={{
                              fontSize: 10,
                              lineHeight: 1.2,
                              color: selected ? "#fff" : "#cbd5e1",
                            }}
                          >
                            {b.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div
                    style={{
                      padding: 10,
                      borderRadius: 10,
                      background: "rgba(0,0,0,0.28)",
                      border: "1px dashed rgba(255,255,255,0.18)",
                      marginBottom: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        marginBottom: 8,
                        color: "#e2e8f0",
                      }}
                    >
                      ＋ เพิ่มตรา Custom เอง (อัปโหลดรูปหรือวางลิงก์ + ตั้งชื่อ)
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 8,
                        marginBottom: 8,
                      }}
                    >
                      <input
                        value={customBadgeName}
                        placeholder="ตั้งชื่อตรา (เช่น หัวหน้าแก๊ง / VIP)"
                        onChange={(e) => setCustomBadgeName(e.target.value)}
                      />
                      <input
                        value={customBadgeUrl}
                        placeholder="วาง URL รูปตรา (.png / .gif)"
                        onChange={(e) => setCustomBadgeUrl(e.target.value)}
                      />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "wrap",
                      }}
                    >
                      <label className="upload-btn" style={{ margin: 0 }}>
                        {uploading === "member.customBadge"
                          ? "กำลังอัปโหลดรูปตรา..."
                          : "อัปโหลดรูปตราจากเครื่อง"}
                        <input
                          hidden
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) uploadCustomBadgeFile(f);
                            e.currentTarget.value = "";
                          }}
                        />
                      </label>
                      {customBadgeUrl ? (
                        <img
                          src={customBadgeUrl}
                          alt="badge preview"
                          style={{
                            width: 26,
                            height: 26,
                            objectFit: "contain",
                            borderRadius: 4,
                            background: "rgba(255,255,255,0.08)",
                            padding: 2,
                          }}
                        />
                      ) : null}
                      <button
                        type="button"
                        className="btn"
                        onClick={addCustomBadge}
                      >
                        เพิ่มตรานี้
                      </button>
                    </div>
                  </div>

                  {(memberForm.badges || []).length > 0 && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      <small style={{ color: "#aa999b" }}>
                        ตราที่เลือกไว้ ({memberForm.badges.length} ตรา) — แก้ไขชื่อที่แสดงเมื่อชี้ได้:
                      </small>
                      {(memberForm.badges || []).map(
                        (b: MemberBadge, idx: number) => (
                          <div
                            key={b.id}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                              background: "#12131a",
                              padding: "6px 8px",
                              borderRadius: 8,
                              border: "1px solid rgba(255,255,255,0.1)",
                            }}
                          >
                            <BadgeIcon badge={b} size={20} />
                            <input
                              value={b.label}
                              placeholder="ชื่อตรา"
                              style={{ flex: 1, minWidth: 0 }}
                              onChange={(e) =>
                                setMemberForm((m: any) => ({
                                  ...m,
                                  badges: m.badges.map(
                                    (item: MemberBadge, j: number) =>
                                      j === idx
                                        ? { ...item, label: e.target.value }
                                        : item
                                  ),
                                }))
                              }
                            />
                            <button
                              type="button"
                              className="btn secondary"
                              disabled={idx === 0}
                              onClick={() =>
                                setMemberForm((m: any) => {
                                  const arr = [...m.badges];
                                  [arr[idx - 1], arr[idx]] = [
                                    arr[idx],
                                    arr[idx - 1],
                                  ];
                                  return { ...m, badges: arr };
                                })
                              }
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              className="btn secondary"
                              disabled={idx === memberForm.badges.length - 1}
                              onClick={() =>
                                setMemberForm((m: any) => {
                                  const arr = [...m.badges];
                                  [arr[idx + 1], arr[idx]] = [
                                    arr[idx],
                                    arr[idx + 1],
                                  ];
                                  return { ...m, badges: arr };
                                })
                              }
                            >
                              ↓
                            </button>
                            <button
                              type="button"
                              className="btn danger"
                              onClick={() =>
                                setMemberForm((m: any) => ({
                                  ...m,
                                  badges: m.badges.filter(
                                    (_: any, j: number) => j !== idx
                                  ),
                                }))
                              }
                            >
                              ลบ
                            </button>
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>

                <div className="field">
                  <span>URL รูปโปรไฟล์</span>
                  <input
                    value={memberForm.avatarUrl || ""}
                    placeholder="วางลิงก์รูป หรือเลือกอัปโหลดด้านล่าง"
                    onChange={(e) =>
                      setMemberForm((m: any) => ({
                        ...m,
                        avatarUrl: e.target.value,
                      }))
                    }
                  />
                  <label className="upload-btn" style={{ marginTop: 6 }}>
                    {uploading === "member.avatarUrl"
                      ? "กำลังอัปโหลด..."
                      : "อัปโหลดรูปโปรไฟล์จากเครื่อง"}
                    <input
                      hidden
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) uploadMemberFile(f, "avatarUrl");
                        e.currentTarget.value = "";
                      }}
                    />
                  </label>
                </div>
                <label className="field">
                  <span>Discord ID</span>
                  <input
                    value={memberForm.discordId || ""}
                    onChange={(e) =>
                      setMemberForm((m: any) => ({
                        ...m,
                        discordId: e.target.value,
                      }))
                    }
                  />
                </label>

                <div className="field full">
                  <span style={{ marginBottom: 8, display: "block" }}>
                    เลือกกรอบสไตล์ Discord สำเร็จรูป (แตะเลือกได้ทันที)
                  </span>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(84px, 1fr))",
                      gap: 8,
                      marginBottom: 12,
                    }}
                  >
                    {DISCORD_DECORATIONS.map((dec) => {
                      const active =
                        !memberForm.avatarDecorationUrl &&
                        (memberForm.avatarDecorationPreset || "none") ===
                          dec.id;
                      return (
                        <button
                          key={dec.id}
                          type="button"
                          onClick={() =>
                            setMemberForm((m: any) => ({
                              ...m,
                              avatarDecorationPreset: dec.id,
                              avatarDecorationUrl: "",
                            }))
                          }
                          style={{
                            background: active
                              ? "rgba(56, 189, 248, 0.16)"
                              : "#12131a",
                            border: active
                              ? "2px solid #38bdf8"
                              : "1px solid rgba(255,255,255,0.12)",
                            borderRadius: 12,
                            padding: "8px 4px",
                            cursor: "pointer",
                            color: "#fff",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 6,
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              width: 42,
                              height: 42,
                            }}
                          >
                            <div
                              style={{
                                width: "100%",
                                height: "100%",
                                borderRadius: "50%",
                                background: "#232634",
                              }}
                            />
                            {dec.id !== "none" ? (
                              <div
                                style={{
                                  position: "absolute",
                                  top: "50%",
                                  left: "50%",
                                  width: "126%",
                                  height: "126%",
                                  transform: "translate(-50%, -50%)",
                                  pointerEvents: "none",
                                }}
                              >
                                <DiscordDecoration preset={dec.id} />
                              </div>
                            ) : null}
                          </div>
                          <span style={{ fontSize: 10, lineHeight: 1.2 }}>
                            {dec.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                      flexWrap: "wrap",
                      marginBottom: 6,
                    }}
                  >
                    <span>หรือใส่ลิงก์ / อัปโหลดกรอบรูปเอง</span>
                    <a
                      href="https://avatardecoration.com/"
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        fontSize: 12,
                        color: "#38bdf8",
                        textDecoration: "underline",
                      }}
                    >
                      เปิดเว็บ avatardecoration.com ↗
                    </a>
                  </div>
                  <input
                    value={memberForm.avatarDecorationUrl || ""}
                    placeholder="วางลิงก์ไฟล์กรอบรูป (.png / .gif / .webp)"
                    onChange={(e) => {
                      const val = e.target.value.trim();
                      setMemberForm((m: any) => ({
                        ...m,
                        avatarDecorationUrl: val,
                        avatarDecorationPreset: val
                          ? "none"
                          : m.avatarDecorationPreset,
                      }));
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      marginTop: 6,
                      flexWrap: "wrap",
                    }}
                  >
                    <label className="upload-btn" style={{ margin: 0 }}>
                      {uploading === "member.avatarDecorationUrl"
                        ? "กำลังอัปโหลด..."
                        : "อัปโหลดไฟล์กรอบรูป"}
                      <input
                        hidden
                        type="file"
                        accept="image/png,image/webp,image/gif,image/apng"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) uploadMemberFile(f, "avatarDecorationUrl");
                          e.currentTarget.value = "";
                        }}
                      />
                    </label>
                    {memberForm.avatarDecorationUrl ||
                    (memberForm.avatarDecorationPreset &&
                      memberForm.avatarDecorationPreset !== "none") ? (
                      <button
                        type="button"
                        className="btn danger"
                        onClick={() =>
                          setMemberForm((m: any) => ({
                            ...m,
                            avatarDecorationUrl: "",
                            avatarDecorationPreset: "none",
                          }))
                        }
                      >
                        เอากรอบรูปออก
                      </button>
                    ) : null}
                  </div>
                </div>

                <label className="field full">
                  <span>หมวดหมู่</span>
                  <select
                    value={memberForm.categoryId}
                    onChange={(e) =>
                      setMemberForm((m: any) => ({
                        ...m,
                        categoryId: e.target.value,
                      }))
                    }
                  >
                    {data.categories.map((c: any) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <h3>Social Links (แสดงเป็นไอคอนวงกลม)</h3>
              {(memberForm.socials || []).map((s: any, i: number) => (
                <div
                  className="social-edit"
                  key={i}
                  style={{ alignItems: "center" }}
                >
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      background: useBrandColors
                        ? socialBg(s.platform, s.url, activeGradient)
                        : activeGradient,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      flexShrink: 0,
                    }}
                  >
                    <SocialIcon platform={s.platform} url={s.url} />
                  </span>
                  <select
                    value={s.platform || "Instagram"}
                    onChange={(e) =>
                      setMemberForm((m: any) => ({
                        ...m,
                        socials: m.socials.map((x: any, j: number) =>
                          j === i ? { ...x, platform: e.target.value } : x
                        ),
                      }))
                    }
                  >
                    {!SOCIAL_PLATFORMS.includes(s.platform) && s.platform ? (
                      <option value={s.platform}>{s.platform}</option>
                    ) : null}
                    {SOCIAL_PLATFORMS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <input
                    value={s.url}
                    placeholder="https://..."
                    onChange={(e) =>
                      setMemberForm((m: any) => ({
                        ...m,
                        socials: m.socials.map((x: any, j: number) =>
                          j === i ? { ...x, url: e.target.value } : x
                        ),
                      }))
                    }
                  />
                  <button
                    className="btn danger"
                    onClick={() =>
                      setMemberForm((m: any) => ({
                        ...m,
                        socials: m.socials.filter((_: any, j: number) => j !== i),
                      }))
                    }
                  >
                    ลบ
                  </button>
                </div>
              ))}
              <button className="btn secondary" onClick={addSocial}>
                ＋ เพิ่ม Social Link
              </button>

              {message && <p className="notice">{message}</p>}

              <div className="modal-actions">
                <button className="btn" onClick={saveMember} disabled={busy}>
                  {busy ? "กำลังบันทึก..." : "บันทึกสมาชิก"}
                </button>
                <button
                  className="btn secondary"
                  onClick={() => setMemberForm(null)}
                >
                  ยกเลิก
                </button>
              </div>
            </div>
          </div>
        )}

        {categoryForm && (
          <div className="modal-backdrop">
            <div className="modal-card">
              <div className="section-title">
                <h2>แก้ไขหมวดหมู่</h2>
                <button
                  className="btn secondary"
                  onClick={() => setCategoryForm(null)}
                >
                  ปิด
                </button>
              </div>
              <label className="field">
                <span>ชื่อหมวดหมู่</span>
                <input
                  value={categoryForm.name}
                  onChange={(e) =>
                    setCategoryForm((x: any) => ({
                      ...x,
                      name: e.target.value,
                    }))
                  }
                />
              </label>
              <label className="field">
                <span>คำอธิบาย</span>
                <input
                  value={categoryForm.subtitle}
                  onChange={(e) =>
                    setCategoryForm((x: any) => ({
                      ...x,
                      subtitle: e.target.value,
                    }))
                  }
                />
              </label>
              <label className="field">
                <span>ลำดับการแสดง</span>
                <input
                  type="number"
                  value={categoryForm.order}
                  onChange={(e) =>
                    setCategoryForm((x: any) => ({
                      ...x,
                      order: Number(e.target.value),
                    }))
                  }
                />
              </label>
              <div className="modal-actions">
                <button
                  className="btn"
                  onClick={async () => {
                    if (!categoryForm.name.trim()) return;
                    const nextCategories = data.categories.some(
                      (c: any) => c.id === categoryForm.id
                    )
                      ? data.categories.map((c: any) =>
                          c.id === categoryForm.id ? categoryForm : c
                        )
                      : [...data.categories, categoryForm];
                    const nextData = { ...data, categories: nextCategories };
                    setData(nextData);
                    setCategoryForm(null);
                    await persistData(
                      nextData,
                      "บันทึกหมวดหมู่และอัปเดตหน้าเว็บแล้ว"
                    );
                  }}
                >
                  บันทึกหมวดหมู่
                </button>
                <button
                  className="btn secondary"
                  onClick={() => setCategoryForm(null)}
                >
                  ยกเลิก
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
