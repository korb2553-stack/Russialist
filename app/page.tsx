import MusicPlayer from "@/app/MusicPlayer";
import MemberDirectory from "@/app/MemberDirectory";
import { unstable_noStore as noStore } from "next/cache";
import { defaultContent } from "@/lib/default-content";
import { getSupabaseAdmin } from "@/lib/supabase";
import { FONTS_URL } from "@/lib/fonts";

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
          overflow: visible !important;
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

      <MemberDirectory
        categories={categories}
        members={members}
        gradient={gradient}
        primaryColor={primaryColor}
        cardBg={cardBg}
        cardBorderColor={cardBorderColor}
        avatarBorderColor={avatarBorderColor}
        roleColor={roleColor}
        mutedColor={t.muted || "#9ca3af"}
        showDiscordId={!!c.display?.showDiscordId}
        useBrandColors={useBrandColors}
        memberColumns={Number(c.display?.memberColumns) || 3}
        discordInviteUrl={site.discordInviteUrl}
        discordButtonText={site.discordButtonText}
        groupUrl={site.groupUrl}
        groupButtonText={site.groupButtonText}
        enable3dTilt={c.display?.card3dTilt !== false}
      />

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
