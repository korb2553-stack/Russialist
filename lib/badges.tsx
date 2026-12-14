"use client";
import React, { useState } from "react";

export interface MemberBadge {
  id: string;
  type: "preset" | "custom";
  preset?: string;
  label: string;
  iconUrl?: string;
}

export const DISCORD_BADGES: {
  id: string;
  label: string;
  officialUrl?: string;
}[] = [
  {
    id: "staff",
    label: "Discord Staff",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/5e74e9b61934fc1f67c65515d1f7e60d.png",
  },
  {
    id: "partner",
    label: "Partnered Server Owner",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/3f9748e53446a137a052f3454e2de41e.png",
  },
  {
    id: "hypesquad-events",
    label: "HypeSquad Events",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/bf01d1073931f921909045f3a39fd264.png",
  },
  { id: "hypesquad-bravery", label: "HypeSquad Bravery" },
  { id: "hypesquad-brilliance", label: "HypeSquad Brilliance" },
  { id: "hypesquad-balance", label: "HypeSquad Balance" },
  { id: "bug-hunter", label: "Discord Bug Hunter" },
  { id: "bug-hunter-gold", label: "Golden Bug Hunter" },
  { id: "active-developer", label: "Active Developer" },
  { id: "verified-bot-dev", label: "Early Verified Bot Developer" },
  { id: "early-supporter", label: "Early Supporter" },
  {
    id: "mod-alumni",
    label: "Moderator Programs Alumni",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/fee1624003e2fee35cb398e125dc479b.png",
  },
  {
    id: "nitro",
    label: "Discord Nitro",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/2ba85e8026a8614b640c2837bcdfe21b.png",
  },
  { id: "boost", label: "Server Booster" },
  { id: "legacy-username", label: "Originally Known As" },
  { id: "quest", label: "Completed a Quest" },
  { id: "orbs", label: "Orbs Apprentice" },
];

function FallbackBadgeSvg({
  preset,
  size = 20,
}: {
  preset?: string;
  size?: number;
}) {
  switch (preset) {
    case "staff":
      // Discord Staff: Crossed Hammer & Wrench (Blurple)
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M14.7 3.3a4.5 4.5 0 0 0-5.4 5.4L3.6 14.4a1.8 1.8 0 0 0 0 2.5l1.5 1.5a1.8 1.8 0 0 0 2.5 0l5.7-5.7a4.5 4.5 0 0 0 5.4-5.4l-2.6 2.6-2-2 2.6-2.6Z"
            fill="#5865F2"
          />
          <path
            d="M8.4 3.8 4.2 8l2.1 2.1 1.4-1.4 8.2 8.2a1.7 1.7 0 0 0 2.4 0l1.1-1.1a1.7 1.7 0 0 0 0-2.4l-8.2-8.2 1.4-1.4L10.5 1.7 8.4 3.8Z"
            fill="#7983F5"
          />
        </svg>
      );
    case "partner":
      // Partnered Server Owner: Infinity Link Emblem (Blurple)
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M7.2 16.5C4.5 16.5 2.5 14.6 2.5 12C2.5 9.4 4.5 7.5 7.2 7.5C9.8 7.5 11.4 9.7 12 10.7C12.6 9.7 14.2 7.5 16.8 7.5C19.5 7.5 21.5 9.4 21.5 12C21.5 14.6 19.5 16.5 16.8 16.5C14.2 16.5 12.6 14.3 12 13.3C11.4 14.3 9.8 16.5 7.2 16.5ZM7.2 10.2C6 10.2 5.2 10.9 5.2 12C5.2 13.1 6 13.8 7.2 13.8C8.5 13.8 9.7 12.5 10.3 12C9.7 11.5 8.5 10.2 7.2 10.2ZM16.8 10.2C15.5 10.2 14.3 11.5 13.7 12C14.3 12.5 15.5 13.8 16.8 13.8C18 13.8 18.8 13.1 18.8 12C18.8 10.9 18 10.2 16.8 10.2Z"
            fill="#5865F2"
          />
        </svg>
      );
    case "hypesquad-events":
      // HypeSquad Events: Golden Winged Crest
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L15.2 7.5L22 6.5L18.5 12.5L21 18.5L14.5 17.5L12 22L9.5 17.5L3 18.5L5.5 12.5L2 6.5L8.8 7.5L12 2Z"
            fill="#FAA61A"
          />
          <polygon points="12,7.5 15.5,12 12,16.5 8.5,12" fill="#FFFBEB" />
        </svg>
      );
    case "hypesquad-bravery":
      // HypeSquad Bravery: Purple Chevron Shield
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M3.5 3.5L12 6.2L20.5 3.5L18.8 15.2L12 21.5L5.2 15.2L3.5 3.5Z"
            fill="#9C84EF"
          />
          <path
            d="M8 8.8L12 13.2L16 8.8V12.2L12 16.6L8 12.2V8.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "hypesquad-brilliance":
      // HypeSquad Brilliance: Coral-Red 4-Point Starburst Diamond
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2C13.6 7.4 16.6 10.4 22 12C16.6 13.6 13.6 16.6 12 22C10.4 16.6 7.4 13.6 2 12C7.4 10.4 10.4 7.4 12 2Z"
            fill="#F47B67"
          />
          <polygon points="12,8.2 15.8,12 12,15.8 8.2,12" fill="#FFFFFF" />
        </svg>
      );
    case "hypesquad-balance":
      // HypeSquad Balance: Mint-Teal Inverted Triangle Crest
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M3.5 5.5C3.5 4.4 4.4 3.5 5.5 3.5H18.5C19.6 3.5 20.5 4.4 20.5 5.5C20.5 11.2 16.8 17.5 12 21.2C7.2 17.5 3.5 11.2 3.5 5.5Z"
            fill="#45DDC0"
          />
          <path
            d="M7.5 8.5H16.5V10.8H13.2V16.2H10.8V10.8H7.5V8.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "bug-hunter":
      // Bug Hunter: Green Beetle Silhouette
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M9.5 3.5L10.8 5.8M14.5 3.5L13.2 5.8M5 8.5L7.8 10M19 8.5L16.2 10M4.5 13H7.5M19.5 13H16.5M5.5 18L8 16.2M18.5 18L16 16.2"
            stroke="#3BA55C"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="7" r="2.6" fill="#3BA55C" />
          <ellipse cx="12" cy="14" rx="5" ry="6.2" fill="#3BA55C" />
          <path d="M12 8.5V19.5" stroke="#1E293B" strokeWidth="1.3" />
        </svg>
      );
    case "bug-hunter-gold":
      // Golden Bug Hunter: Gold Beetle Silhouette
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M9.5 3.5L10.8 5.8M14.5 3.5L13.2 5.8M5 8.5L7.8 10M19 8.5L16.2 10M4.5 13H7.5M19.5 13H16.5M5.5 18L8 16.2M18.5 18L16 16.2"
            stroke="#FAA61A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="7" r="2.6" fill="#FAA61A" />
          <ellipse cx="12" cy="14" rx="5" ry="6.2" fill="#FAA61A" />
          <path d="M12 8.5V19.5" stroke="#78350F" strokeWidth="1.3" />
        </svg>
      );
    case "active-developer":
      // Active Developer: Green Rounded Hexagon with Lightning/Slash Mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M11 2.4a2 2 0 0 1 2 0l6.8 3.9a2 2 0 0 1 1 1.7v7.9a2 2 0 0 1-1 1.7L13 21.6a2 2 0 0 1-2 0l-6.8-3.9a2 2 0 0 1-1-1.7V8a2 2 0 0 1 1-1.7L11 2.4Z"
            fill="#3BA55C"
          />
          <path
            d="M13.5 6.5L8.2 13H12L10.5 17.5L15.8 11H12L13.5 6.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "verified-bot-dev":
      // Early Verified Bot Developer: Blurple Rounded Square with </>
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="#5865F2" />
          <path
            d="M9.5 8.2L5.8 12L9.5 15.8M14.5 8.2L18.2 12L14.5 15.8"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "early-supporter":
      // Early Supporter: Classic Nitro Diamond Gem
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon points="6.5,4 17.5,4 21.5,9.8 12,20.5 2.5,9.8" fill="#5865F2" />
          <polygon points="8.5,4 15.5,4 17.5,9.8 12,20.5 6.5,9.8" fill="#7983F5" />
          <polygon points="6.5,4 17.5,4 15.5,9.8 8.5,9.8" fill="#A5B4FC" />
        </svg>
      );
    case "mod-alumni":
      // Moderator Programs Alumni: Sky-Blue Shield with Crest
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2.2L4.2 5.6V11.8C4.2 16.9 7.5 21.3 12 22.5C16.5 21.3 19.8 16.9 19.8 11.8V5.6L12 2.2Z"
            fill="#45B6FE"
          />
          <path
            d="M8.5 12L11 14.5L15.8 9.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nitro":
      // Discord Nitro: Classic Nitro Wheel + Speed Lines
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M3 9.5H8.5M2 12.5H7.5M4 15.5H8.5"
            stroke="#B845FF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="14.5" cy="12" r="6.8" fill="#B845FF" />
          <circle cx="14.5" cy="12" r="3" fill="#FFFFFF" />
        </svg>
      );
    case "boost":
      // Server Booster: Pink Faceted Crystal Gem
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon points="12,2 19.5,8.5 16.8,21 7.2,21 4.5,8.5" fill="#FF73FA" />
          <polygon points="12,5.5 16.2,9.5 14.5,18 9.5,18 7.8,9.5" fill="#FBCFE8" />
        </svg>
      );
    case "legacy-username":
      // Originally Known As: Blurple Rounded Square with #
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="#5865F2" />
          <path
            d="M9.8 6.8L8.4 17.2M15.6 6.8L14.2 17.2M6.5 10H17.8M6.2 14H17.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "quest":
      // Completed a Quest: Quest Diamond Starburst
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon points="12,2 21,12 12,22 3,12" fill="#5865F2" />
          <path
            d="M12 6.2C12.8 9.4 14.6 11.2 17.8 12C14.6 12.8 12.8 14.6 12 17.8C11.2 14.6 9.4 12.8 6.2 12C9.4 11.2 11.2 9.4 12 6.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "orbs":
      // Orbs Apprentice: Glowing Cyan Orb
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.2" fill="#0EA5E9" />
          <circle cx="12" cy="12" r="5.8" fill="#7DD3FC" />
          <circle cx="9.8" cy="9.5" r="2.1" fill="#FFFFFF" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" fill="#5865F2" />
          <circle cx="12" cy="12" r="4" fill="#FFFFFF" />
        </svg>
      );
  }
}

export function PresetBadgeSvg({
  preset,
  size = 20,
}: {
  preset?: string;
  size?: number;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const found = DISCORD_BADGES.find((b) => b.id === preset);

  if (found?.officialUrl && !imgFailed) {
    return (
      <img
        src={found.officialUrl}
        alt={found.label}
        width={size}
        height={size}
        onError={() => setImgFailed(true)}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          display: "block",
        }}
      />
    );
  }

  return <FallbackBadgeSvg preset={preset} size={size} />;
}

export function BadgeIcon({
  badge,
  size = 20,
}: {
  badge: MemberBadge;
  size?: number;
}) {
  if (badge.type === "custom" && badge.iconUrl) {
    return (
      <img
        src={badge.iconUrl}
        alt={badge.label}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          borderRadius: 4,
          display: "block",
        }}
      />
    );
  }
  return <PresetBadgeSvg preset={badge.preset} size={size} />;
}

export function MemberBadges({
  badges,
  size = 20,
}: {
  badges?: MemberBadge[];
  size?: number;
}) {
  const list = Array.isArray(badges)
    ? badges.filter((b) => b && (b.type === "preset" || b.iconUrl))
    : [];
  if (list.length === 0) return null;

  return (
    <>
      <style>{`
        .rl-badge-bar {
          display: inline-flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin: 5px auto 6px;
          padding: 4px 9px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          max-width: 100%;
        }
        .rl-badge-item {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .rl-badge-item:hover,
        .rl-badge-item:focus {
          transform: scale(1.2);
          outline: none;
        }
        .rl-badge-tip {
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
          z-index: 30;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55);
        }
        .rl-badge-item:hover .rl-badge-tip,
        .rl-badge-item:focus .rl-badge-tip {
          opacity: 1;
          visibility: visible;
        }
      `}</style>
      <div className="rl-badge-bar">
        {list.map((b) => (
          <span
            key={b.id}
            className="rl-badge-item"
            tabIndex={0}
            title={b.label}
            aria-label={b.label}
          >
            <BadgeIcon badge={b} size={size} />
            <span className="rl-badge-tip">{b.label}</span>
          </span>
        ))}
      </div>
    </>
  );
}
