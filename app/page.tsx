import { unstable_noStore as noStore } from "next/cache";
import { defaultContent } from "@/lib/default-content";
import { getSupabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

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
  const gradient = `linear-gradient(${t.gradientAngle ?? 120}deg, ${(t.gradient ?? defaultContent.theme.gradient).join(",")})`;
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
            ? `linear-gradient(#09030499,#090304dd),url(${site.backgroundUrl}) center/cover fixed,`
            : ""
        }${
          t.glow
            ? `radial-gradient(ellipse at 50% -10%, ${t.accent}44, transparent 48%),`
            : ""
        }${t.background}`,
        color: t.text,
        fontFamily: `${t.font ?? "Prompt"}, sans-serif`,
      }}
    >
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
              border: `1px solid ${t.accent}`,
            }}
          />
        ) : null}
        <div className="eyebrow">{site.tagline}</div>
        <h1
          style={{
            backgroundImage: gradient,
            backgroundClip: "text",
            color: "transparent",
            fontFamily: `${t.headingFont ?? t.font},sans-serif`,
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
                .map((m: any) => (
                  <article className="member" key={m.id}>
                    <div
                      style={{
                        position: "relative",
                        width: 92,
                        height: 92,
                        margin: "0 auto 12px",
                      }}
                    >
                      <img
                        className="avatar"
                        src={
                          m.avatarUrl ||
                          "https://placehold.co/200x200/21090e/ffffff?text=R"
                        }
                        alt={m.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          margin: 0,
                          display: "block",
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
                            width: "124%",
                            height: "124%",
                            transform: "translate(-50%, -50%)",
                            objectFit: "contain",
                            pointerEvents: "none",
                            zIndex: 2,
                          }}
                        />
                      ) : null}
                    </div>
                    <h3>{m.name}</h3>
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
                        .filter((s: any) => s.enabled !== false && s.url)
                        .map((s: any, i: number) => (
                          <a
                            key={i}
                            href={s.url}
                            target="_blank"
                            rel="noreferrer"
                            title={s.platform}
                            aria-label={s.platform}
                            style={{
                              background: gradient,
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
                ))}
            </div>
          </section>
        ))}
      </div>
      {c.music?.enabled && c.music.youtubeUrl ? (
        <div className="musicbar">
          <a href={c.music.youtubeUrl} target="_blank" rel="noreferrer">
            ♫ {c.music.title || "RUSSIA MUSIC"} · เปิดเพลงบน YouTube ↗
          </a>
        </div>
      ) : null}
      <footer className="footer">{site.footerText}</footer>
    </main>
  );
}
