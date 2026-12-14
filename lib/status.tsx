"use client";
import React from "react";

export const DISCORD_STATUSES = [
  { id: "none", label: "ไม่มีสถานะ", color: "#80848E" },
  { id: "online", label: "ออนไลน์", color: "#23A55A" },
  { id: "idle", label: "ไม่อยู่", color: "#F0B232" },
  { id: "dnd", label: "ห้ามรบกวน", color: "#F23F43" },
  { id: "streaming", label: "สตรีมมิง", color: "#593695" },
  { id: "vr", label: "เล่น VR", color: "#38BDF8" },
  { id: "offline", label: "ออฟไลน์", color: "#80848E" },
  { id: "custom", label: "กำหนดเอง", color: "#23A55A" },
];

export function getStatusLabel(status?: string, statusText?: string): string {
  if (statusText && statusText.trim()) return statusText.trim();
  const found = DISCORD_STATUSES.find((s) => s.id === status);
  return found && found.id !== "none" ? found.label : "";
}

export function StatusIcon({
  status,
  statusIconUrl,
  statusColor,
  cutoutColor = "#0e1016",
  size = 24,
}: {
  status?: string;
  statusIconUrl?: string;
  statusColor?: string;
  cutoutColor?: string;
  size?: number;
}) {
  if (!status || status === "none") return null;

  if (statusIconUrl && statusIconUrl.trim()) {
    return (
      <img
        src={statusIconUrl.trim()}
        alt=""
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          display: "block",
          borderRadius: "50%",
        }}
      />
    );
  }

  switch (status) {
    case "online":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
          <circle cx="12" cy="12" r="10" fill="#23A55A" />
        </svg>
      );
    case "idle":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
          <mask id={`idle-mask-${size}`}>
            <rect width="24" height="24" fill="white" />
            <circle cx="8" cy="8" r="7" fill="black" />
          </mask>
          <circle cx="12" cy="12" r="10" fill="#F0B232" mask={`url(#idle-mask-${size})`} />
        </svg>
      );
    case "dnd":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
          <circle cx="12" cy="12" r="10" fill="#F23F43" />
          <rect x="6.5" y="10.2" width="11" height="3.6" rx="1.8" fill={cutoutColor} />
        </svg>
      );
    case "streaming":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
          <circle cx="12" cy="12" r="10" fill="#593695" />
          <polygon points="9.5,7.5 17,12 9.5,16.5" fill="#ffffff" />
        </svg>
      );
    case "vr":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
          <rect x="2" y="6" width="20" height="12" rx="4" fill="#0ea5e9" />
          <path
            d="M6.5 10.5h11a1.5 1.5 0 0 1 1.5 1.5v1.2a1.5 1.5 0 0 1-1.5 1.5h-2.8l-1.6-1.8a1.4 1.4 0 0 0-2.2 0l-1.6 1.8H6.5A1.5 1.5 0 0 1 5 13.2V12a1.5 1.5 0 0 1 1.5-1.5z"
            fill="#ffffff"
          />
        </svg>
      );
    case "offline":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
          <circle cx="12" cy="12" r="10" fill="#80848E" />
          <circle cx="12" cy="12" r="5" fill={cutoutColor} />
        </svg>
      );
    case "custom":
    default: {
      const fill =
        statusColor && /^#[0-9a-f]{6}$/i.test(statusColor)
          ? statusColor
          : "#23A55A";
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
          <circle cx="12" cy="12" r="10" fill={fill} />
        </svg>
      );
    }
  }
}

export function MemberStatusBadge({
  status,
  statusText,
  statusIconUrl,
  statusColor,
  cutoutColor = "#0e1016",
  size = 26,
}: {
  status?: string;
  statusText?: string;
  statusIconUrl?: string;
  statusColor?: string;
  cutoutColor?: string;
  size?: number;
}) {
  if (!status || status === "none") return null;

  const finalSize = Math.max(14, Number(size) || 26);
  const pad = Math.max(2, Math.round(finalSize * 0.13));
  const label = getStatusLabel(status, statusText);
  const hasCustomImage = Boolean(statusIconUrl && statusIconUrl.trim());
  const isWideIcon = status === "vr" || hasCustomImage;

  return (
    <span
      title={label || undefined}
      aria-label={label || status}
      style={{
        position: "absolute",
        bottom: -2,
        right: -2,
        zIndex: 6,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: isWideIcon ? "rgba(12, 14, 20, 0.94)" : cutoutColor,
        padding: pad,
        borderRadius: isWideIcon ? Math.round(finalSize * 0.35) : "50%",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.65)",
        border: isWideIcon ? "1.5px solid rgba(255,255,255,0.16)" : "none",
        lineHeight: 0,
        pointerEvents: "auto",
      }}
    >
      <StatusIcon
        status={status}
        statusIconUrl={statusIconUrl}
        statusColor={statusColor}
        cutoutColor={isWideIcon ? "#0c0e14" : cutoutColor}
        size={finalSize}
      />
    </span>
  );
}

