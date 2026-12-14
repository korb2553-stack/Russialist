import React from "react";

export interface MemberBadge {
  id: string;
  type: "preset" | "custom";
  preset?: string;
  label: string;
  iconUrl?: string;
}

export const DISCORD_BADGES: { id: string; label: string }[] = [
  { id: "staff", label: "Discord Staff" },
  { id: "partner", label: "Partnered Server Owner" },
  { id: "hypesquad-events", label: "HypeSquad Events" },
  { id: "hypesquad-bravery", label: "HypeSquad Bravery" },
  { id: "hypesquad-brilliance", label: "HypeSquad Brilliance" },
  { id: "hypesquad-balance", label: "HypeSquad Balance" },
  { id: "bug-hunter", label: "Discord Bug Hunter" },
  { id: "bug-hunter-gold", label: "Golden Bug Hunter" },
  { id: "active-developer", label: "Active Developer" },
  { id: "verified-bot-dev", label: "Early Verified Bot Developer" },
  { id: "early-supporter", label: "Early Supporter" },
  { id: "mod-alumni", label: "Moderator Programs Alumni" },
  { id: "nitro", label: "Discord Nitro" },
  { id: "boost", label: "Server Booster" },
  { id: "legacy-username", label: "Originally Known As" },
  { id: "quest", label: "Completed a Quest" },
  { id: "orbs", label: "Orbs Apprentice" },
];

export function PresetBadgeSvg({
  preset,
  size = 18,
}: {
  preset?: string;
  size?: number;
}) {
  switch (preset) {
    case "staff":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z" fill="#5865F2" />
          <path d="M9.2 8.5L15.5 14.8M14.8 8.5L8.5 14.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="12" cy="11.7" r="2" fill="#FFFFFF" />
        </svg>
      );
    case "partner":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#5865F2" />
          <path
            d="M8.5 14.5C6.8 14.5 5.5 13.4 5.5 12C5.5 10.6 6.8 9.5 8.5 9.5C10.5 9.5 13.5 14.5 15.5 14.5C17.2 14.5 18.5 13.4 18.5 12C18.5 10.6 17.2 9.5 15.5 9.5C13.5 9.5 10.5 14.5 8.5 14.5Z"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "hypesquad-events":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon points="12,2 21,9 17.5,21 6.5,21 3,9" fill="#FAA61A" />
          <polygon points="12,5.5 17.5,10 15.2,18 8.8,18 6.5,10" fill="#FFF3C4" />
        </svg>
      );
    case "hypesquad-bravery":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M4 3H20L18.5 15.5L12 21L5.5 15.5L4 3Z" fill="#9C84EF" />
          <path d="M8.5 8.5L12 13.5L15.5 8.5M9 14.5L12 17.5L15 14.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "hypesquad-brilliance":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon points="12,2 21,12 12,22 3,12" fill="#F47B67" />
          <circle cx="12" cy="12" r="4" fill="#FFFFFF" />
          <path d="M12 5.5V7.5M12 16.5V18.5M5.5 12H7.5M16.5 12H18.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "hypesquad-balance":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="#45DDC0" />
          <path d="M7.5 11H16.5M12 7.5V16.5M8.5 15.5H15.5" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "bug-hunter":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#3BA55C" />
          <ellipse cx="12" cy="13" rx="4.2" ry="5" fill="#FFFFFF" />
          <circle cx="12" cy="7.5" r="2.2" fill="#FFFFFF" />
          <path d="M6.5 10L8.5 11M17.5 10L15.5 11M6 13.5H8M16 13.5H18M6.8 17L8.8 15.8M17.2 17L15.2 15.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "bug-hunter-gold":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#FAA61A" />
          <ellipse cx="12" cy="13" rx="4.2" ry="5" fill="#FFFBEB" />
          <circle cx="12" cy="7.5" r="2.2" fill="#FFFBEB" />
          <path d="M6.5 10L8.5 11M17.5 10L15.5 11M6 13.5H8M16 13.5H18M6.8 17L8.8 15.8M17.2 17L15.2 15.8" stroke="#FFFBEB" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "active-developer":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="#3BA55C" />
          <path d="M13 6.5L8.5 13H12L11 17.5L15.5 11H12L13 6.5Z" fill="#FFFFFF" />
        </svg>
      );
    case "verified-bot-dev":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#5865F2" />
          <path d="M9.5 8.5L6 12L9.5 15.5M14.5 8.5L18 12L14.5 15.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "early-supporter":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon points="7,4 17,4 21,10 12,21 3,10" fill="#5865F2" />
          <polygon points="9,6 15,6 17.5,10 12,17.5 6.5,10" fill="#FBBF24" />
        </svg>
      );
    case "mod-alumni":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L4.5 5.5V12C4.5 16.9 7.7 21.3 12 22.5C16.3 21.3 19.5 16.9 19.5 12V5.5L12 2Z" fill="#38BDF8" />
          <path d="M8.8 12.2L11 14.4L15.5 9.8" stroke="#0F172A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "nitro":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#B845FF" />
          <path d="M7 14.5C7.8 10.5 11.2 8 15.5 8.2L17.5 6.5L16.5 10.5C17.2 12.8 16 15.8 13 16.8L10.5 14.5H7Z" fill="#FFFFFF" />
          <circle cx="13" cy="11.5" r="1.4" fill="#B845FF" />
        </svg>
      );
    case "boost":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon points="12,2 19,8.5 16.5,21 7.5,21 5,8.5" fill="#FF73FA" />
          <polygon points="12,5 16,9.2 14.3,18 9.7,18 8,9.2" fill="#FCE7F3" />
        </svg>
      );
    case "legacy-username":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#5865F2" />
          <path d="M9.5 7L8.5 17M15.5 7L14.5 17M6.8 10H17.2M6.5 14H16.9" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "quest":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#14B8A6" />
          <polygon points="12,5 14.2,9.8 19.2,10.3 15.4,13.7 16.5,18.7 12,16.1 7.5,18.7 8.6,13.7 4.8,10.3 9.8,9.8" fill="#FEF08A" />
        </svg>
      );
    case "orbs":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#0EA5E9" />
          <circle cx="12" cy="12" r="6" fill="#E0F2FE" />
          <circle cx="10" cy="10" r="2" fill="#FFFFFF" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#64748B" />
          <circle cx="12" cy="12" r="4" fill="#FFFFFF" />
        </svg>
      );
  }
}

export function BadgeIcon({
  badge,
  size = 18,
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
  size = 18,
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
          gap: 5px;
          margin: 5px auto 6px;
          padding: 3px 8px;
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
          transform: scale(1.18);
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
