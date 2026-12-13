import { unstable_noStore as noStore } from "next/cache";
import { defaultContent } from "@/lib/default-content";
import { getSupabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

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
                            style={{ background: gradient }}
                          >
                            {c.display?.showSocialLabels === false
                              ? s.platform
                              : `${s.platform} ↗`}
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
