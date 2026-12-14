import MusicPlayer from "@/app/MusicPlayer";
import { unstable_noStore as noStore } from "next/cache";
import { defaultContent } from "@/lib/default-content";
import { getSupabaseAdmin } from "@/lib/supabase";
import { FONTS_URL, nameStyle } from "@/lib/fonts";
import { MemberBadges } from "@/lib/badges";
import { MemberStatusBadge } from "@/lib/status";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

function hexBrightness(hex: string): number {
  const clean = (hex || "").replace("#", "");
  if (clean.length !== 6) return 128;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function getPrimaryThemeColor(colors: string[], fallback = "#38bdf8"): string {
  if (!Array.isArray(colors) || colors.length === 0) return fallback;
  const sorted = [...colors].sort((a, b) => hexBrightness(b) - hexBrightness(a));
  return sorted.find((c) => hexBrightness(c) <= 220) ?? sorted[0] ?? fallback;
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
  if (key.includes("tiktok")) return "#000000";
  if (key.includes("youtube") || key.includes("youtu.be")) return "#FF0000";
  if (key.includes("twitch")) return "#9146FF";
  if (key.includes("roblox")) return "#E2231A";
  if (key.includes("twitter") || key.includes("x.com") || /\bx\b/.test(key))
    return "#000000";
  return fallback;
}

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
          <path d="M36 18 L43 5 L53 14 L60 2 L67 14 L77 5 L84 18 Z" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.5" strokeLinejoin="round" style={{ filter: "drop-shadow(0 2px 6px rgba(251,191,36,0.9))" }} />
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
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  if (key.includes("facebook") || /\bfb\b/.test(key)) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    );
  }

  if (key.includes("discord")) {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    );
  }

  if (key.includes("tiktok")) {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    );
  }

  if (key.includes("youtube") || key.includes("youtu.be")) {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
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

  if (key.includes("twitter") || key.includes("x.com") || /\bx\b/.test(key)) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  if (key.includes("twitch")) {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
      </svg>
    );
  }

  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

async function getContent(): Promise<any> {
  noStore();
  const db = getSupabaseAdmin();
  if (!db) return defaultContent;
  const { data } = await db
    .from("site_content")
    .select("content")
    .eq("id", "main")
    .maybeSingle();
  const raw = data?.content ?? {};
  return {
    ...defaultContent,
    ...raw,
    site: { ...defaultContent.site, ...raw.site },
    theme: { ...defaultContent.theme, ...raw.theme },
    music: { ...defaultContent.music, ...raw.music },
    display: { ...defaultContent.display, ...raw.display },
    categories:
      Array.isArray(raw.categories) && raw.categories.length
        ? raw.categories
        : defaultContent.categories,
    members: Array.isArray(raw.members) ? raw.members : [],
  };
}

export default async function Home() {
  const c = await getContent();
  const t = c.theme ?? defaultContent.theme;
  const site = c.site ?? defaultContent.site;

  const gradColors =
    Array.isArray(t.gradient) && t.gradient.length >= 2
      ? t.gradient
      : defaultContent.theme.gradient;
  const gradient = `linear-gradient(${t.gradientAngle ?? 120}deg, ${gradColors.join(",")})`;
  const primaryColor = getPrimaryThemeColor(gradColors, t.accent || "#38bdf8");

  const brandColor = t.brandColor || primaryColor;
  const eyebrowColor = t.eyebrowColor || primaryColor;
  const roleColor = t.roleColor || primaryColor;
  const avatarBorderColor = t.avatarBorderColor || "#34343a";
  const cardBorderColor = t.cardBorderColor || "#34343a";
  const cardBg = t.cardBg || "rgba(14, 16, 22, 0.78)";
  const dividerColor = t.dividerColor || `${primaryColor}33`;
  const useBrandColors = c.display?.socialBrandColors !== false;

  const members = c.members ?? [];
  const categories = [...(c.categories ?? [])].sort(
    (a: any, b: any) => (a.order ?? 0) - (b.order ?? 0)
  );

  return (
    <main
      className="shell"
      style={{
        background: `${
          site.backgroundUrl
            ? `linear-gradient(rgba(9,10,14,0.72),rgba(9,10,14,0.88)),url(${site.backgroundUrl}) center/cover fixed,`
            : ""
        }${
          t.glow
            ? `radial-gradient(ellipse at 50% -10%, ${primaryColor}44, transparent 48%),`
            : ""
        }${t.background}`,
        color: t.text,
        fontFamily: `"${t.font ?? "Prompt"}", sans-serif`,
      }}
    >
      <link rel="stylesheet" href={FONTS_URL} />
      <style>{`
        @import url("${FONTS_URL}");
        .topbar {
          border-bottom-color: ${dividerColor} !important;
          background: rgba(10, 11, 15, 0.75) !important;
        }
        .brand {
          color: ${brandColor} !important;
        }
        .eyebrow {
          color: ${eyebrowColor} !important;
        }
        .category-head {
          border-bottom-color: ${dividerColor} !important;
        }
        .member {
          background: var(--member-card-bg, ${cardBg}) !important;
          border-color: var(--member-card-border, ${cardBorderColor}) !important;
          position: relative !important;
          overflow: hidden !important;
          padding: 0 18px 22px !important;
        }
        .member .avatar {
          border-color: ${avatarBorderColor} !important;
        }
        .member .role {
          color: ${roleColor} !important;
        }
        .footer {
          border-top-color: ${dividerColor} !important;
        }
        .musicbar a {
          border-color: ${cardBorderColor} !important;
          background: ${cardBg} !important;
          color: ${t.text} !important;
        }
      `}</style>

      <header className="topbar">
        <a className="brand" href="/">
          {site.name}
        </a>
        <span style={{ fontSize: 11, color: t.muted, letterSpacing: ".18em" }}>
          OFFICIAL DIRECTORY
        </span>
      </header>

      <section className="hero">
        {site.bannerUrl ? (
          <img className="banner" src={site.bannerUrl} alt="Site banner" />
        ) : null}
        {site.logoUrl ? (
          <img
            src={site.logoUrl}
            alt="Logo"
            style={{
              width: 66,
              height: 66,
              objectFit: "cover",
              borderRadius: 18,
              marginBottom: 14,
              border: `1px solid ${avatarBorderColor}`,
            }}
          />
        ) : null}
        <div className="eyebrow">{site.tagline}</div>
        <h1
          style={{
            backgroundImage: gradient,
            backgroundClip: "text",
            color: "transparent",
            fontFamily: `"${t.headingFont ?? t.font ?? "Prompt"}", sans-serif`,
          }}
        >
          {site.welcomeTitle}
        </h1>
        <p>{site.welcomeText}</p>
      </section>

      <div className="sections">
        {categories.map((cat: any) => (
          <section className="category" key={cat.id}>
            <div className="category-head">
              <h2
                style={{
                  backgroundImage: gradient,
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {cat.name}
              </h2>
              <p>{cat.subtitle}</p>
            </div>
            <div
              className="members"
              style={{
                ["--member-columns" as any]: Math.min(
                  4,
                  Math.max(1, Number(c.display?.memberColumns) || 3)
                ),
              }}
            >
              {members
                .filter((m: any) => m.categoryId === cat.id)
                .map((m: any) => {
                  const hasBanner = Boolean(
                    m.bannerUrl?.trim() || m.bannerColor?.trim()
                  );
                  const memberCardBg = getMemberCardBackground(m, cardBg);
                  const memberCardBorder =
                    m.cardBorderColor?.trim() || cardBorderColor;
                  const memberCutout =
                    m.cardColor?.trim() || m.cardColor2?.trim() || cardBg;

                  return (
                    <article
                      className="member"
                      key={m.id}
                      style={{
                        ["--member-card-bg" as any]: memberCardBg,
                        ["--member-card-border" as any]: memberCardBorder,
                      }}
                    >
                      {hasBanner ? (
                        <div
                          style={{
                            width: "calc(100% + 36px)",
                            marginLeft: -18,
                            marginRight: -18,
                            height: 92,
                            background:
                              m.bannerColor?.trim() ||
                              "linear-gradient(120deg, #1e293b, #0f172a)",
                            position: "relative",
                            overflow: "hidden",
                          }}
                        >
                          {m.bannerUrl?.trim() ? (
                            <img
                              src={m.bannerUrl.trim()}
                              alt=""
                              aria-hidden="true"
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
                          width: 92,
                          height: 92,
                          margin: hasBanner ? "-46px auto 12px" : "22px auto 12px",
                          zIndex: 3,
                        }}
                      >
                        <img
                          className="avatar"
                          src={
                            m.avatarUrl ||
                            "https://placehold.co/200x200/14161e/ffffff?text=R"
                          }
                          alt={m.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            margin: 0,
                            display: "block",
                            background: memberCutout,
                          }}
                        />
                        {m.avatarDecorationUrl ? (
                          <img
                            src={m.avatarDecorationUrl}
                            alt=""
                            aria-hidden="true"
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
                        ) : m.avatarDecorationPreset &&
                          m.avatarDecorationPreset !== "none" ? (
                          <div
                            aria-hidden="true"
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
                              preset={m.avatarDecorationPreset}
                            />
                          </div>
                        ) : null}
                        <MemberStatusBadge
                          status={m.status}
                          statusText={m.statusText}
                          statusIconUrl={m.statusIconUrl}
                          statusColor={m.statusColor}
                          cutoutColor={memberCutout}
                          size={22}
                        />
                      </div>
                      <h3 style={nameStyle(m, gradient)}>{m.name}</h3>
                      <MemberBadges badges={m.badges} />
                      <div className="role">{m.title || cat.name}</div>
                      {c.display?.showDiscordId && m.discordId ? (
                        <div
                          style={{ fontSize: 10, color: t.muted, marginTop: 5 }}
                        >
                          {m.discordId}
                        </div>
                      ) : null}
                      <div className="socials">
                        {(m.socials ?? [])
                          .filter(
                            (s: any) => s.enabled !== false && s.url?.trim()
                          )
                          .map((s: any, i: number) => (
                            <a
                              key={i}
                              href={s.url}
                              target="_blank"
                              rel="noreferrer"
                              title={s.platform}
                              aria-label={s.platform}
                              style={{
                                background: useBrandColors
                                  ? socialBg(s.platform, s.url, gradient)
                                  : gradient,
                                border: "1px solid rgba(255,255,255,0.18)",
                                width: 36,
                                height: 36,
                                borderRadius: "50%",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: 0,
                                color: "#fff",
                              }}
                            >
                              <SocialIcon platform={s.platform} url={s.url} />
                            </a>
                          ))}
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        ))}
      </div>

      <MusicPlayer
        music={c.music}
        gradient={gradient}
        primaryColor={primaryColor}
        cardBg={cardBg}
        cardBorderColor={cardBorderColor}
        textColor={t.text}
        mutedColor={t.muted || "#aa999b"}
      />

      <footer className="footer">{site.footerText}</footer>
    </main>
  );
}
