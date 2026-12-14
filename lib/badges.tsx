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
  officialUrl: string;
  fallbackColor: string;
}[] = [
  // ตราหลัก & ทีมงาน
  {
    id: "staff",
    label: "Discord Staff",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/5e74e9b61934fc1f67c65515d1f7e60d.png?size=64",
    fallbackColor: "#5865F2",
  },
  {
    id: "partner",
    label: "Partnered Server Owner",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/3f9748e53446a137a052f3454e2de41e.png?size=64",
    fallbackColor: "#5865F2",
  },
  {
    id: "mod-alumni",
    label: "Moderator Programs Alumni",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/fee1624003e2fee35cb398e125dc479b.png?size=64",
    fallbackColor: "#45B6FE",
  },

  // HypeSquad
  {
    id: "hypesquad-events",
    label: "HypeSquad Events",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/bf01d1073931f921909045f3a39fd264.png?size=64",
    fallbackColor: "#FAA61A",
  },
  {
    id: "hypesquad-bravery",
    label: "HypeSquad Bravery",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/8a88d63823d8a71cd5e390baa45efa02.png?size=64",
    fallbackColor: "#9C84EF",
  },
  {
    id: "hypesquad-brilliance",
    label: "HypeSquad Brilliance",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/011940fd013da3f7fb926e4a1cd2e618.png?size=64",
    fallbackColor: "#F47B67",
  },
  {
    id: "hypesquad-balance",
    label: "HypeSquad Balance",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/3aa41de486fa12454c3761e8e5734401.png?size=64",
    fallbackColor: "#45DDC0",
  },

  // นักพัฒนา & นักทดสอบ
  {
    id: "bug-hunter",
    label: "Discord Bug Hunter",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/2717692c7dca7289b35297368a940dd0.png?size=64",
    fallbackColor: "#3BA55C",
  },
  {
    id: "bug-hunter-gold",
    label: "Golden Bug Hunter",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/848f79194d4be5ff5f81505cbd0ce1e6.png?size=64",
    fallbackColor: "#FAA61A",
  },
  {
    id: "active-developer",
    label: "Active Developer",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/6bdc42827a38498929a4920da10fc45f.png?size=64",
    fallbackColor: "#3BA55C",
  },
  {
    id: "verified-bot-dev",
    label: "Early Verified Bot Developer",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/6df5892e0f35b051f8b61eace34f4907.png?size=64",
    fallbackColor: "#5865F2",
  },
  {
    id: "early-supporter",
    label: "Early Supporter",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/7060786766c9c840eb3019e725d2b358.png?size=64",
    fallbackColor: "#5865F2",
  },

  // Nitro ทุกระดับ (Subscriber Tenure)
  {
    id: "nitro",
    label: "Discord Nitro",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/2ba85e8026a8614b640c2837bcdfe21b.png?size=64",
    fallbackColor: "#B845FF",
  },
  {
    id: "nitro-bronze",
    label: "Nitro Bronze (1 Month)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/4f33c4a9c64ce221936bd256c356f91f.png?size=64",
    fallbackColor: "#CD7F32",
  },
  {
    id: "nitro-silver",
    label: "Nitro Silver (3 Months)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/4514fab914bdbfb4ad2fa23df76121a6.png?size=64",
    fallbackColor: "#C0C0C0",
  },
  {
    id: "nitro-gold",
    label: "Nitro Gold (6 Months)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/2895086c18d5531d499862e41d1155a6.png?size=64",
    fallbackColor: "#FFD700",
  },
  {
    id: "nitro-platinum",
    label: "Nitro Platinum (1 Year)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/0334688279c8359120922938dcb1d6f8.png?size=64",
    fallbackColor: "#67E8F9",
  },
  {
    id: "nitro-diamond",
    label: "Nitro Diamond (2 Years)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/0d61871f72bb9a33a7ae568c1fb4f20a.png?size=64",
    fallbackColor: "#38BDF8",
  },
  {
    id: "nitro-emerald",
    label: "Nitro Emerald (3 Years)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/11e2d339068b55d3a506cff34d3780f3.png?size=64",
    fallbackColor: "#10B981",
  },
  {
    id: "nitro-ruby",
    label: "Nitro Ruby (5 Years)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/cd5e2cfd9d7f27a8cdcd3e8a8d5dc9f4.png?size=64",
    fallbackColor: "#F43F5E",
  },
  {
    id: "nitro-opal",
    label: "Nitro Opal (6+ Years)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/5b154df19c53dce2af92c9b61e6be5e2.png?size=64",
    fallbackColor: "#E879F9",
  },

  // Server Booster ครบทุกขั้น (Level 1 - 9)
  {
    id: "boost",
    label: "Server Booster (1 Month)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/51040c70d4f20a921ad6674ff86fc95c.png?size=64",
    fallbackColor: "#FF73FA",
  },
  {
    id: "boost-2m",
    label: "Server Booster (2 Months)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/0e4080d1d333bc7ad29ef6528b6f2fb7.png?size=64",
    fallbackColor: "#FF73FA",
  },
  {
    id: "boost-3m",
    label: "Server Booster (3 Months)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/72bed924410c304dbe3d00a6e593ff59.png?size=64",
    fallbackColor: "#FF73FA",
  },
  {
    id: "boost-6m",
    label: "Server Booster (6 Months)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/df199d2050d3ed4ebf84d64ae83989f8.png?size=64",
    fallbackColor: "#FF73FA",
  },
  {
    id: "boost-9m",
    label: "Server Booster (9 Months)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/996b3e870e8a22ce519b3a50e6bdd52f.png?size=64",
    fallbackColor: "#FF73FA",
  },
  {
    id: "boost-12m",
    label: "Server Booster (1 Year)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/991c9f39ee33d7537d90408c3f2a97c9.png?size=64",
    fallbackColor: "#FF73FA",
  },
  {
    id: "boost-15m",
    label: "Server Booster (15 Months)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/cb3ae83c15e970e8f3d410bc62cb8b99.png?size=64",
    fallbackColor: "#FF73FA",
  },
  {
    id: "boost-18m",
    label: "Server Booster (18 Months)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/7142225d31238f6387d9f09ddaa02759.png?size=64",
    fallbackColor: "#FF73FA",
  },
  {
    id: "boost-24m",
    label: "Server Booster (2 Years)",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/ec92202290b48d0879b7413d2dde3bab.png?size=64",
    fallbackColor: "#FF73FA",
  },

  // ตราอื่นๆ & กิจกรรม Discord
  {
    id: "legacy-username",
    label: "Originally Known As",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/6de6d34650760ba5551a79732e98ed60.png?size=64",
    fallbackColor: "#5865F2",
  },
  {
    id: "quest",
    label: "Completed a Quest",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/7d9ae358c8c5e118768335dbe68b4fb8.png?size=64",
    fallbackColor: "#5865F2",
  },
  {
    id: "orbs",
    label: "Orbs Apprentice",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/83d8a1eb09a8d64e59233eec5d4d5c2d.png?size=64",
    fallbackColor: "#0EA5E9",
  },
  {
    id: "supports-commands",
    label: "Supports Commands",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/6f9e37f9029ff57aef81db857890005e.png?size=64",
    fallbackColor: "#5865F2",
  },
  {
    id: "automod",
    label: "Uses Automod",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/f2459b691ac7453ed6039bbcfaccbfcd.png?size=64",
    fallbackColor: "#5865F2",
  },
  {
    id: "clown",
    label: "Clown",
    officialUrl:
      "https://cdn.discordapp.com/badge-icons/36337c6d03e4e19675ae41847030240b.png?size=64",
    fallbackColor: "#F43F5E",
  },
];

export function PresetBadgeSvg({
  preset,
  size = 20,
}: {
  preset?: string;
  size?: number;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const found = DISCORD_BADGES.find((b) => b.id === preset);

  if (found && !imgFailed) {
    return (
      <img
        src={found.officialUrl}
        alt={found.label}
        width={size}
        height={size}
        loading="lazy"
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

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <polygon
        points="12,2 21,12 12,22 3,12"
        fill={found?.fallbackColor || "#5865F2"}
      />
      <circle cx="12" cy="12" r="4" fill="#FFFFFF" />
    </svg>
  );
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
          transform: scale(1.22);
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
