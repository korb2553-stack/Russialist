import React from "react";

export const DISCORD_STATUSES: {
  id: string;
  label: string;
  defaultText: string;
}[] = [
  { id: "none", label: "ไม่แสดงสถานะ", defaultText: "" },
  { id: "online", label: "ออนไลน์ (Online)", defaultText: "ออนไลน์" },
  { id: "vr", label: "แว่น VR (VR Headset)", defaultText: "กำลังเล่น VR" },
  { id: "idle", label: "ไม่อยู่ (Idle)", defaultText: "ไม่อยู่" },
  { id: "dnd", label: "ห้ามรบกวน (DND)", defaultText: "ห้ามรบกวน" },
  { id: "streaming", label: "กำลังสตรีม (Streaming)", defaultText: "กำลังสตรีม" },
  { id: "mobile", label: "มือถือ (Mobile)", defaultText: "ออนไลน์บนมือถือ" },
  { id: "offline", label: "ออฟไลน์ (Offline)", defaultText: "ออฟไลน์" },
  { id: "custom", label: "คัตตอมเอง (ใส่รูป/สี)", defaultText: "Custom Status" },
];

export function toOpaqueColor(bg?: string): string {
  if (!bg) return "#0e1016";
  const rgba = bg.match(
    /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*[\d.]+)?\s*\)/i
  );
  if (rgba) return `rgb(${rgba[1]}, ${rgba[2]}, ${rgba[3]})`;
  return bg;
}

export function StatusIcon({
  status,
  statusIconUrl,
  statusColor,
  cutoutColor = "#0e1016",
  size = 22,
}: {
  status?: string;
  statusIconUrl?: string;
  statusColor?: string;
  cutoutColor?: string;
  size?: number;
}) {
  const bg = toOpaqueColor(cutoutColor);

  if (status === "custom") {
    if (statusIconUrl?.trim()) {
      return (
        <span
          style={{
            width: size + 2,
            height: size + 2,
            borderRadius: "50%",
            background: bg,
            border: `3px solid ${bg}`,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            boxSizing: "border-box",
          }}
        >
          <img
            src={statusIconUrl.trim()}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </span>
      );
    }
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" fill={bg} />
        <circle cx="12" cy="12" r="7.5" fill={statusColor || "#23A55A"} />
      </svg>
    );
  }

  switch (status) {
    case "online":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="11" fill={bg} />
          <circle cx="12" cy="12" r="7.5" fill="#23A55A" />
        </svg>
      );
    case "vr":
      // แว่น VR สีเขียวขอบตัดพื้นหลังแบบ Discord
      return (
        <svg
          width={Math.round(size * 1.24)}
          height={size}
          viewBox="0 0 30 24"
          fill="none"
        >
          <path
            d="M7 2.5H23A4.5 4.5 0 0 1 27.5 7V15A4.5 4.5 0 0 1 23 19.5H18.4L16.3 16.9A1.6 1.6 0 0 0 13.7 16.9L11.6 19.5H7A4.5 4.5 0 0 1 2.5 15V7A4.5 4.5 0 0 1 7 2.5Z"
            fill="#23A55A"
            stroke={bg}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 6.2H22.5A2.2 2.2 0 0 1 24.7 8.4V12.8A2.2 2.2 0 0 1 22.5 15H17.8L16.2 13.2A1.6 1.6 0 0 0 13.8 13.2L12.2 15H7.5A2.2 2.2 0 0 1 5.3 12.8V8.4A2.2 2.2 0 0 1 7.5 6.2Z"
            fill={bg}
          />
        </svg>
      );
    case "idle":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="11" fill={bg} />
          <circle cx="12" cy="12" r="7.5" fill="#F0B232" />
          <circle cx="9.2" cy="9.2" r="5.6" fill={bg} />
        </svg>
      );
    case "dnd":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="11" fill={bg} />
          <circle cx="12" cy="12" r="7.5" fill="#F23F43" />
          <rect x="7.5" y="10.4" width="9" height="3.2" rx="1.6" fill={bg} />
        </svg>
      );
    case "streaming":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="11" fill={bg} />
          <circle cx="12" cy="12" r="7.5" fill="#593695" />
          <polygon points="10.2,8.4 16.2,12 10.2,15.6" fill="#FFFFFF" />
        </svg>
      );
    case "mobile":
      return (
        <svg
          width={Math.round(size * 0.85)}
          height={Math.round(size * 1.12)}
          viewBox="0 0 20 26"
          fill="none"
        >
          <rect x="1.5" y="1.5" width="17" height="23" rx="4.5" fill={bg} />
          <rect x="4" y="4" width="12" height="18" rx="2.5" fill="#23A55A" />
          <rect x="6" y="6.8" width="8" height="10" rx="1" fill={bg} />
          <circle cx="10" cy="19.3" r="1.2" fill={bg} />
        </svg>
      );
    case "offline":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="11" fill={bg} />
          <circle cx="12" cy="12" r="7.5" fill="#80848E" />
          <circle cx="12" cy="12" r="3.6" fill={bg} />
        </svg>
      );
    default:
      return null;
  }
}

export function MemberStatusBadge({
  status,
  statusText,
  statusIconUrl,
  statusColor,
  cutoutColor = "#0e1016",
  size = 22,
}: {
  status?: string;
  statusText?: string;
  statusIconUrl?: string;
  statusColor?: string;
  cutoutColor?: string;
  size?: number;
}) {
  if (!status || status === "none") return null;
  const preset = DISCORD_STATUSES.find((s) => s.id === status);
  const label = (statusText || "").trim() || preset?.defaultText || "";

  return (
    <>
      <style>{`
        .rl-status-wrap {
          position: absolute;
          bottom: -2px;
          right: -2px;
          z-index: 5;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .rl-status-wrap:hover,
        .rl-status-wrap:focus {
          transform: scale(1.15);
          outline: none;
        }
        .rl-status-tip {
          position: absolute;
          bottom: calc(100% + 6px);
          left: 50%;
          transform: translateX(-50%);
          background: #111216;
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.18);
          font-size: 11px;
          font-weight: 600;
          line-height: 1.2;
          padding: 4px 8px;
          border-radius: 6px;
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.15s ease;
          z-index: 40;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55);
        }
        .rl-status-wrap:hover .rl-status-tip,
        .rl-status-wrap:focus .rl-status-tip {
          opacity: 1;
          visibility: visible;
        }
      `}</style>
      <span
        className="rl-status-wrap"
        tabIndex={0}
        title={label}
        aria-label={label}
      >
        <StatusIcon
          status={status}
          statusIconUrl={statusIconUrl}
          statusColor={statusColor}
          cutoutColor={cutoutColor}
          size={size}
        />
        {label ? <span className="rl-status-tip">{label}</span> : null}
      </span>
    </>
  );
}
