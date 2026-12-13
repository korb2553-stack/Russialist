"use client";
import { useEffect, useState } from "react";
import { defaultContent } from "@/lib/default-content";

type AnyObj = Record<string, any>;
const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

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

const fonts = [
  "Prompt",
  "Kanit",
  "Sarabun",
  "Mitr",
  "Mali",
  "IBM Plex Sans Thai",
  "Noto Sans Thai",
  "K2D",
  "Chakra Petch",
  "Arial",
];

const SOCIAL_PLATFORMS = [
  "Instagram",
  "Facebook",
  "Discord",
  "TikTok",
  "YouTube",
  "X",
  "Twitch",
  "Website",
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
  const [categoryForm, setCategoryForm] = useState<AnyObj | null>(null);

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
        const d = await r.json();
        const c = mergeContent(d.content ?? {});
        setData(c);
        setJson(JSON.stringify(c, null, 2));
        setLogged(true);
      } else if (r.status === 401) {
        setLogged(false);
      } else {
        const d = await r.json();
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
        const d = await r.json();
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
      const d = await r.json();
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

  async function upload(file: File, field: string) {
    setUploading(field);
    setMessage("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "อัปโหลดไม่สำเร็จ");
      update(field, d.url);
      setMessage("อัปโหลดรูปสำเร็จ อย่าลืมกดบันทึก");
    } catch (e: any) {
      setMessage(e.message);
    } finally {
      setUploading("");
    }
  }

  async function uploadMemberFile(
    file: File,
    key: "avatarUrl" | "avatarDecorationUrl"
  ) {
    setUploading(`member.${key}`);
    setMessage("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "อัปโหลดไม่สำเร็จ");
      setMemberForm((m: any) => (m ? { ...m, [key]: d.url } : m));
    } catch (e: any) {
      setMessage(e.message);
    } finally {
      setUploading("");
    }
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

  function color(label: string, path: string) {
    const value =
      path.split(".").reduce((o: any, k) => o?.[k], data) ?? "#000000";
    return (
      <label className="field color-field">
        <span>{label}</span>
        <div>
          <input
            type="color"
            value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"}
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
    setMemberForm({
      id: uid(),
      categoryId: data.categories[0]?.id || "",
      name: "",
      title: "",
      avatarUrl: "",
      avatarDecorationUrl: "",
      discordId: "",
      socials: [],
    });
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

  const activeGradient = `linear-gradient(${data.theme?.gradientAngle ?? 120}deg, ${(data.theme?.gradient ?? defaultContent.theme.gradient).join(",")})`;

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
                  {field("ชื่อเว็บไซต์", "site.name")}
                  {field("ข้อความ Tagline", "site.tagline")}
                  {field("หัวข้อหลัก", "site.welcomeTitle")}
                  {field("คำอธิบายหน้าแรก", "site.welcomeText")}
                  <div className="full">
                    {field("ข้อความท้ายเว็บ", "site.footerText")}
                  </div>
                </div>
              )}

              {tab === "members" && (
                <>
                  <div className="toolbar">
                    <p>สมาชิกทั้งหมด {data.members.length} คน</p>
                    <button className="btn" onClick={addMember}>
                      ＋ เพิ่มสมาชิก
                    </button>
                  </div>
                  {data.members.length === 0 && (
                    <div className="empty-admin">
                      ยังไม่มีสมาชิก กด “เพิ่มสมาชิก” เพื่อเริ่มต้น
                    </div>
                  )}
                  <div className="member-list">
                    {data.members.map((m: any) => (
                      <article className="member-row" key={m.id}>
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
                                width: "124%",
                                height: "124%",
                                transform: "translate(-50%, -50%)",
                                objectFit: "contain",
                                pointerEvents: "none",
                              }}
                            />
                          ) : null}
                        </div>
                        <div className="member-info">
                          <b>{m.name}</b>
                          <small>
                            {m.title || "ไม่ระบุตำแหน่ง"} ·{" "}
                            {data.categories.find(
                              (c: any) => c.id === m.categoryId
                            )?.name || "ไม่มีหมวด"}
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
                                      background: activeGradient,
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
                        <button
                          className="btn secondary"
                          onClick={() => setMemberForm(clone(m))}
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
                    ))}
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
                  <div style={{ marginBottom: 20 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 10,
                      }}
                    >
                      <h3 style={{ margin: 0 }}>
                        เลือกชุดสี Smooth Gradients (20 แบบ)
                      </h3>
                      <span style={{ fontSize: 12, color: "#aa999b" }}>
                        แตะเพื่อเปลี่ยนสีทันที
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
                              setData((old: any) => {
                                const n = clone(old);
                                n.theme.gradient = [c1, c2];
                                n.theme.accent = c2;
                                return n;
                              });
                              setMessage(
                                `เลือกชุดสี ${c1} → ${c2} แล้ว อย่าลืมกด "บันทึกและเผยแพร่"`
                              );
                            }}
                            style={{
                              background: "#120608",
                              border: isSelected
                                ? "2px solid #ffffff"
                                : "1px solid rgba(255,255,255,0.14)",
                              borderRadius: 14,
                              padding: 8,
                              cursor: "pointer",
                              textAlign: "left",
                              color: "#fff",
                              transition: "transform 0.15s ease",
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

                  <div className="form-grid">
                    {color("สีพื้นหลัง", "theme.background")}
                    {color("สีพื้นผิวการ์ด", "theme.surface")}
                    {color("สีตัวอักษร", "theme.text")}
                    {color("สีข้อความรอง", "theme.muted")}
                    {color("สีหลัก / Accent", "theme.accent")}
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
                          "#e32636",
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
                    รองรับ PNG, JPG, WEBP และ GIF ขนาดไม่เกิน 8 MB ต่อไฟล์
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
                    เปิดแสดงลิงก์เพลง
                  </label>
                  {field("ชื่อเพลง / ชื่อ Playlist", "music.title")}
                  {field(
                    "YouTube URL",
                    "music.youtubeUrl",
                    "https://www.youtube.com/watch?v=..."
                  )}
                  <label className="check-row">
                    <input
                      type="checkbox"
                      checked={!!data.music.playlist}
                      onChange={(e) =>
                        update("music.playlist", e.target.checked)
                      }
                    />{" "}
                    ลิงก์เป็น Playlist
                  </label>
                  <label className="field">
                    <span>ระดับเสียง (ใช้เป็นค่าตั้งต้นเมื่อเพิ่ม player)</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={data.music.volume}
                      onChange={(e) =>
                        update("music.volume", Number(e.target.value))
                      }
                    />
                    <b>{data.music.volume}%</b>
                  </label>
                  <p className="help">
                    ขณะนี้หน้าเว็บจะแสดงปุ่มเปิด YouTube
                    ยังไม่ใช่เครื่องเล่นเพลงฝังในหน้าเว็บ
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
                    แสดง Discord ID บนการ์ดสมาชิก
                  </label>
                  <label className="check-row">
                    <input
                      type="checkbox"
                      checked={!!data.display.showSocialLabels}
                      onChange={(e) =>
                        update("display.showSocialLabels", e.target.checked)
                      }
                    />{" "}
                    แสดงชื่อแพลตฟอร์มบนปุ่ม Social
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

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  marginBottom: 16,
                  padding: "14px 10px",
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: 88,
                    height: 88,
                    marginBottom: 8,
                  }}
                >
                  <img
                    src={
                      memberForm.avatarUrl ||
                      "https://placehold.co/200x200/21090e/ffffff?text=R"
                    }
                    alt="Avatar preview"
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      objectFit: "cover",
                      display: "block",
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
                        width: "124%",
                        height: "124%",
                        transform: "translate(-50%, -50%)",
                        objectFit: "contain",
                        pointerEvents: "none",
                      }}
                    />
                  ) : null}
                </div>
                <small style={{ color: "#aa999b", fontSize: 11 }}>
                  ตัวอย่างรูปโปรไฟล์และกรอบตกแต่ง
                </small>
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
                    <span>กรอบรูปโปรไฟล์ (Avatar Decoration URL)</span>
                    <a
                      href="https://avatardecoration.com/"
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        fontSize: 12,
                        color: "#ff7a8a",
                        textDecoration: "underline",
                      }}
                    >
                      เปิดเว็บ avatardecoration.com ↗
                    </a>
                  </div>
                  <input
                    value={memberForm.avatarDecorationUrl || ""}
                    placeholder="วางลิงก์รูปกรอบตกแต่งจาก avatardecoration.com"
                    onChange={(e) =>
                      setMemberForm((m: any) => ({
                        ...m,
                        avatarDecorationUrl: e.target.value,
                      }))
                    }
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
                        : "หรืออัปโหลดไฟล์กรอบรูป"}
                      <input
                        hidden
                        type="file"
                        accept="image/png,image/webp,image/gif"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) uploadMemberFile(f, "avatarDecorationUrl");
                          e.currentTarget.value = "";
                        }}
                      />
                    </label>
                    {memberForm.avatarDecorationUrl ? (
                      <button
                        type="button"
                        className="btn danger"
                        onClick={() =>
                          setMemberForm((m: any) => ({
                            ...m,
                            avatarDecorationUrl: "",
                          }))
                        }
                      >
                        ลบกรอบรูป
                      </button>
                    ) : null}
                  </div>
                  <small
                    style={{
                      color: "#aa999b",
                      fontSize: 11,
                      marginTop: 4,
                      display: "block",
                    }}
                  >
                    วิธีใช้: กดเปิด avatardecoration.com → กดค้าง/คลิกขวาที่กรอบที่ชอบ →
                    เลือก “คัดลอกลิงก์รูปภาพ (Copy Image Address)” แล้วนำมาวางในช่องนี้
                  </small>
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
                      background: activeGradient,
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
