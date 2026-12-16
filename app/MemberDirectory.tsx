"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { nameStyle } from "@/lib/fonts";
import { MemberBadges } from "@/lib/badges";
import { getStatusLabel, MemberStatusBadge, StatusIcon } from "@/lib/status";

type CapturedBadge = {
  img: HTMLImageElement;
  bg?: string;
  border?: string;
  isRound?: boolean;
};

type AmbientEffectMode = "embers" | "snow" | "sakura" | "none";
type StatusFilterMode = "all" | "online" | "playing";

type PetSpecies =
  | "cat"
  | "dog"
  | "dragon"
  | "fox"
  | "rabbit"
  | "slime"
  | "ghost"
  | "robot"
  | "panda"
  | "penguin"
  | "bear"
  | "owl";

type PetOutfit =
  | "none"
  | "crown"
  | "wizard"
  | "sunglasses"
  | "scarf"
  | "headphones"
  | "angel-wings"
  | "devil-wings"
  | "ninja";

interface MemberPetConfig {
  id: string;
  name: string;
  species: PetSpecies;
  outfit: PetOutfit;
  outfitColor?: string;
  outfitUrl?: string;
  imageUrl?: string;
  level: number;
  mood: string;
  canClimb: boolean;
  climbSide: "left" | "right";
}

const LIKES_STORAGE_KEY = "rl_member_likes_v1";

const PET_SPECIES_LABELS: Record<PetSpecies, string> = {
  cat: "แมวเหมียว",
  dog: "น้องหมา",
  dragon: "มังกรจิ๋ว",
  fox: "จิ้งจอกเก้าหาง",
  rabbit: "กระต่ายน้อย",
  slime: "สไลม์",
  ghost: "ภูตน้อย",
  robot: "บอทจิ๋ว",
  panda: "แพนด้า",
  penguin: "เพนกวิน",
  bear: "น้องหมี",
  owl: "นกฮูก",
};

const PET_OUTFIT_LABELS: Record<PetOutfit, string> = {
  none: "ชุดปกติ",
  crown: "มงกุฎราชา",
  wizard: "หมวกพ่อมด",
  sunglasses: "แว่นดำสุดเท่",
  scarf: "ผ้าพันคอ",
  headphones: "หูฟังเกมมิ่ง",
  "angel-wings": "ปีกนางฟ้า",
  "devil-wings": "ปีกปีศาจ",
  ninja: "ผ้าคาดหัวนินจา",
};

function normalizePetSpecies(raw?: string): PetSpecies {
  const key = (raw || "").toLowerCase().trim();
  if (key.includes("dog") || key.includes("หมา") || key.includes("สุนัข"))
    return "dog";
  if (key.includes("dragon") || key.includes("มังกร")) return "dragon";
  if (key.includes("fox") || key.includes("จิ้งจอก")) return "fox";
  if (key.includes("rabbit") || key.includes("bunny") || key.includes("กระต่าย"))
    return "rabbit";
  if (key.includes("slime") || key.includes("สไลม์")) return "slime";
  if (key.includes("ghost") || key.includes("ผี") || key.includes("ภูต"))
    return "ghost";
  if (key.includes("robot") || key.includes("bot") || key.includes("หุ่น"))
    return "robot";
  if (key.includes("panda") || key.includes("แพนด้า")) return "panda";
  if (key.includes("penguin") || key.includes("เพนกวิน")) return "penguin";
  if (key.includes("bear") || key.includes("หมี")) return "bear";
  if (key.includes("owl") || key.includes("นกฮูก")) return "owl";
  return "cat";
}

function normalizePetOutfit(raw?: string): PetOutfit {
  const key = (raw || "").toLowerCase().trim();
  if (!key || key === "none" || key === "ไม่มี") return "none";
  if (key.includes("crown") || key.includes("มงกุฎ")) return "crown";
  if (key.includes("wizard") || key.includes("hat") || key.includes("พ่อมด"))
    return "wizard";
  if (key.includes("glass") || key.includes("แว่น")) return "sunglasses";
  if (key.includes("scarf") || key.includes("ผ้าพันคอ")) return "scarf";
  if (key.includes("headphone") || key.includes("หูฟัง")) return "headphones";
  if (key.includes("angel") || key.includes("นางฟ้า")) return "angel-wings";
  if (key.includes("devil") || key.includes("ปีศาจ")) return "devil-wings";
  if (key.includes("ninja") || key.includes("นินจา")) return "ninja";
  return "none";
}

function resolveMemberPets(m: any): MemberPetConfig[] {
  if (m?.petEnabled === false) return [];

  const rawList: any[] = [];
  if (Array.isArray(m?.pets) && m.pets.length > 0) {
    rawList.push(...m.pets);
  } else if (m?.pet && typeof m.pet === "object") {
    rawList.push(m.pet);
  } else if (
    m?.petName ||
    m?.petType ||
    m?.petSpecies ||
    m?.petImageUrl ||
    m?.petOutfit
  ) {
    rawList.push({
      name: m.petName,
      species: m.petType || m.petSpecies,
      outfit: m.petOutfit,
      outfitColor: m.petOutfitColor,
      outfitUrl: m.petOutfitUrl,
      imageUrl: m.petImageUrl,
      level: m.petLevel,
      mood: m.petMood,
      canClimb: m.petCanClimb,
      climbSide: m.petClimbSide,
    });
  }

  return rawList
    .filter((item) => item && item.enabled !== false)
    .map((item, idx) => {
      const hasAnyData = Boolean(
        item.name ||
          item.species ||
          item.type ||
          item.imageUrl ||
          item.outfit ||
          item.outfitUrl
      );
      if (!hasAnyData) return null;

      const species = normalizePetSpecies(item.species || item.type);
      const outfit = normalizePetOutfit(item.outfit || item.costume);
      const rawLevel = Number(item.level ?? 1);

      return {
        id: String(item.id || `pet-${idx}`),
        name: (item.name || "").trim() || PET_SPECIES_LABELS[species],
        species,
        outfit,
        outfitColor: (item.outfitColor || "").trim() || undefined,
        outfitUrl: (item.outfitUrl || "").trim() || undefined,
        imageUrl: (item.imageUrl || item.iconUrl || "").trim() || undefined,
        level: Number.isFinite(rawLevel) && rawLevel > 0 ? rawLevel : 1,
        mood: (item.mood || "ร่าเริง").trim(),
        canClimb: item.canClimb !== false,
        climbSide: item.climbSide === "left" ? "left" : "right",
      } satisfies MemberPetConfig;
    })
    .filter((x): x is MemberPetConfig => Boolean(x));
}

function PetOutfitOverlay({
  outfit,
  outfitColor,
  outfitUrl,
}: {
  outfit: PetOutfit;
  outfitColor?: string;
  outfitUrl?: string;
}) {
  if (outfitUrl) {
    return (
      <img
        src={outfitUrl}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        style={{
          position: "absolute",
          inset: "-14%",
          width: "128%",
          height: "128%",
          objectFit: "contain",
          pointerEvents: "none",
        }}
      />
    );
  }

  if (outfit === "none") return null;

  const mainCol = outfitColor || "#ef4444";

  return (
    <svg
      viewBox="0 0 64 64"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "visible",
        pointerEvents: "none",
      }}
    >
      {outfit === "angel-wings" && (
        <g>
          <path
            d="M14 34 C-2 24, 0 10, 16 20 C8 25, 10 31, 14 34 Z"
            fill="#ffffff"
            stroke="#bae6fd"
            strokeWidth="1.5"
          />
          <path
            d="M50 34 C66 24, 64 10, 48 20 C56 25, 54 31, 50 34 Z"
            fill="#ffffff"
            stroke="#bae6fd"
            strokeWidth="1.5"
          />
        </g>
      )}

      {outfit === "devil-wings" && (
        <g>
          <path
            d="M14 34 L-2 20 L6 33 L2 39 L14 40 Z"
            fill="#991b1b"
            stroke="#ef4444"
            strokeWidth="1.2"
          />
          <path
            d="M50 34 L66 20 L58 33 L62 39 L50 40 Z"
            fill="#991b1b"
            stroke="#ef4444"
            strokeWidth="1.2"
          />
        </g>
      )}

      {outfit === "crown" && (
        <g>
          <polygon
            points="19,17 23,5 32,12 41,5 45,17"
            fill="#fbbf24"
            stroke="#fef08a"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="11" r="1.8" fill="#ef4444" />
        </g>
      )}

      {outfit === "wizard" && (
        <g>
          <ellipse cx="32" cy="18" rx="22" ry="4.5" fill={outfitColor || "#4f46e5"} />
          <polygon
            points="18,18 33,-2 45,18"
            fill={outfitColor || "#6366f1"}
            stroke="#c7d2fe"
            strokeWidth="1.2"
          />
          <polygon points="31,7 33,10 36,10 34,12 35,15 32,13 29,15 30,12 28,10 31,10" fill="#fde047" />
        </g>
      )}

      {outfit === "sunglasses" && (
        <g>
          <rect x="16" y="30" width="13" height="8" rx="2.5" fill="#090a0f" stroke="#38bdf8" strokeWidth="1.2" />
          <rect x="35" y="30" width="13" height="8" rx="2.5" fill="#090a0f" stroke="#38bdf8" strokeWidth="1.2" />
          <line x1="29" y1="33" x2="35" y2="33" stroke="#38bdf8" strokeWidth="2" />
          <line x1="19" y1="32" x2="23" y2="36" stroke="#ffffff" strokeWidth="1.2" opacity="0.65" />
          <line x1="38" y1="32" x2="42" y2="36" stroke="#ffffff" strokeWidth="1.2" opacity="0.65" />
        </g>
      )}

      {outfit === "scarf" && (
        <g>
          <path
            d="M14 48 Q32 55 50 48 L48 55 Q32 61 16 55 Z"
            fill={mainCol}
          />
          <path
            d="M36 52 L43 52 L45 64 L37 64 Z"
            fill={mainCol}
            stroke="rgba(0,0,0,0.25)"
            strokeWidth="1"
          />
        </g>
      )}

      {outfit === "headphones" && (
        <g>
          <path
            d="M12 34 C12 16, 52 16, 52 34"
            fill="none"
            stroke="#334155"
            strokeWidth="4"
          />
          <rect x="7" y="28" width="7" height="14" rx="3.5" fill={outfitColor || "#22d3ee"} />
          <rect x="50" y="28" width="7" height="14" rx="3.5" fill={outfitColor || "#22d3ee"} />
        </g>
      )}

      {outfit === "ninja" && (
        <g>
          <rect x="13" y="21" width="38" height="6" rx="2" fill={outfitColor || "#1e293b"} />
          <rect x="23" y="20" width="18" height="8" rx="2" fill="#cbd5e1" />
          <path d="M51 23 L61 19 L59 25 L62 29 L51 26 Z" fill={outfitColor || "#1e293b"} />
        </g>
      )}
    </svg>
  );
}

function PetFigure({
  pet,
  size = 38,
}: {
  pet: MemberPetConfig;
  size?: number;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        flexShrink: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {pet.imageUrl && !imgFailed ? (
        <img
          src={pet.imageUrl}
          alt={pet.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            objectFit: "cover",
            display: "block",
          }}
        />
      ) : (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          style={{ display: "block", overflow: "visible" }}
        >
          {pet.species === "cat" && (
            <g>
              <polygon points="14,26 16,8 29,20" fill="#f59e0b" />
              <polygon points="50,26 48,8 35,20" fill="#f59e0b" />
              <polygon points="17,24 18,13 26,20" fill="#fbcfe8" />
              <polygon points="47,24 46,13 38,20" fill="#fbcfe8" />
              <circle cx="32" cy="36" r="20" fill="#fbbf24" />
              <circle cx="25" cy="34" r="2.8" fill="#1e293b" />
              <circle cx="39" cy="34" r="2.8" fill="#1e293b" />
              <circle cx="26" cy="33" r="1" fill="#ffffff" />
              <circle cx="40" cy="33" r="1" fill="#ffffff" />
              <polygon points="30,39 34,39 32,41.5" fill="#fb7185" />
              <path d="M27 43 Q32 47 37 43" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {pet.species === "dog" && (
            <g>
              <ellipse cx="14" cy="34" rx="6" ry="13" transform="rotate(14 14 34)" fill="#92400e" />
              <ellipse cx="50" cy="34" rx="6" ry="13" transform="rotate(-14 50 34)" fill="#92400e" />
              <circle cx="32" cy="36" r="20" fill="#d97706" />
              <ellipse cx="32" cy="41" rx="10" ry="8" fill="#fef3c7" />
              <circle cx="25" cy="33" r="2.8" fill="#1e293b" />
              <circle cx="39" cy="33" r="2.8" fill="#1e293b" />
              <ellipse cx="32" cy="38.5" rx="3.4" ry="2.4" fill="#1e293b" />
              <path d="M28 43 Q32 47 36 43" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {pet.species === "dragon" && (
            <g>
              <polygon points="18,22 12,8 25,17" fill="#fde047" />
              <polygon points="46,22 52,8 39,17" fill="#fde047" />
              <path d="M12 36 L3 28 L9 43 Z" fill="#ef4444" />
              <path d="M52 36 L61 28 L55 43 Z" fill="#ef4444" />
              <circle cx="32" cy="36" r="20" fill="#dc2626" />
              <circle cx="25" cy="34" r="3" fill="#fef08a" />
              <circle cx="39" cy="34" r="3" fill="#fef08a" />
              <circle cx="25" cy="34" r="1.4" fill="#090a0f" />
              <circle cx="39" cy="34" r="1.4" fill="#090a0f" />
              <path d="M25 44 L29 41 L32 44 L35 41 L39 44" fill="none" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {pet.species === "fox" && (
            <g>
              <polygon points="13,28 14,7 29,19" fill="#ea580c" />
              <polygon points="51,28 50,7 35,19" fill="#ea580c" />
              <circle cx="32" cy="36" r="20" fill="#f97316" />
              <path d="M13 38 Q22 54 32 55 Q42 54 51 38 Q40 43 32 39 Q24 43 13 38 Z" fill="#fff7ed" />
              <circle cx="25" cy="34" r="2.7" fill="#1e293b" />
              <circle cx="39" cy="34" r="2.7" fill="#1e293b" />
              <circle cx="32" cy="41" r="2.6" fill="#1e293b" />
            </g>
          )}

          {pet.species === "rabbit" && (
            <g>
              <ellipse cx="23" cy="16" rx="5.5" ry="15" fill="#f8fafc" />
              <ellipse cx="41" cy="16" rx="5.5" ry="15" fill="#f8fafc" />
              <ellipse cx="23" cy="16" rx="2.8" ry="11" fill="#fbcfe8" />
              <ellipse cx="41" cy="16" rx="2.8" ry="11" fill="#fbcfe8" />
              <circle cx="32" cy="38" r="19" fill="#ffffff" />
              <circle cx="25" cy="36" r="2.6" fill="#be185d" />
              <circle cx="39" cy="36" r="2.6" fill="#be185d" />
              <circle cx="32" cy="41" r="2.2" fill="#f472b6" />
            </g>
          )}

          {pet.species === "slime" && (
            <g>
              <path d="M12 44 C12 24, 22 16, 32 16 C42 16, 52 24, 52 44 C52 52, 44 55, 32 55 C20 55, 12 52, 12 44 Z" fill="#38bdf8" />
              <ellipse cx="24" cy="25" rx="5" ry="2.5" transform="rotate(-25 24 25)" fill="#bae6fd" />
              <circle cx="25" cy="38" r="2.8" fill="#0f172a" />
              <circle cx="39" cy="38" r="2.8" fill="#0f172a" />
              <path d="M28 43 Q32 47 36 43" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}

          {pet.species === "ghost" && (
            <g>
              <path d="M15 34 C15 20, 22 13, 32 13 C42 13, 49 20, 49 34 L49 52 L42 47 L36 53 L32 47 L28 53 L22 47 L15 52 Z" fill="#e2e8f0" />
              <circle cx="26" cy="31" r="3" fill="#0f172a" />
              <circle cx="38" cy="31" r="3" fill="#0f172a" />
              <ellipse cx="32" cy="38" rx="3" ry="3.8" fill="#64748b" />
            </g>
          )}

          {pet.species === "robot" && (
            <g>
              <line x1="32" y1="8" x2="32" y2="17" stroke="#94a3b8" strokeWidth="3" />
              <circle cx="32" cy="7" r="3.5" fill="#38bdf8" />
              <rect x="13" y="17" width="38" height="34" rx="10" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
              <rect x="19" y="25" width="26" height="14" rx="5" fill="#0f172a" />
              <circle cx="26" cy="32" r="3" fill="#22d3ee" />
              <circle cx="38" cy="32" r="3" fill="#22d3ee" />
              <line x1="25" y1="44" x2="39" y2="44" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}

          {pet.species === "panda" && (
            <g>
              <circle cx="17" cy="20" r="7" fill="#1e293b" />
              <circle cx="47" cy="20" r="7" fill="#1e293b" />
              <circle cx="32" cy="36" r="20" fill="#ffffff" />
              <ellipse cx="24" cy="34" rx="5.5" ry="4.5" transform="rotate(-18 24 34)" fill="#1e293b" />
              <ellipse cx="40" cy="34" rx="5.5" ry="4.5" transform="rotate(18 40 34)" fill="#1e293b" />
              <circle cx="24" cy="34" r="2" fill="#ffffff" />
              <circle cx="40" cy="34" r="2" fill="#ffffff" />
              <ellipse cx="32" cy="40" rx="3" ry="2" fill="#1e293b" />
              <path d="M28 44 Q32 47 36 44" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {pet.species === "penguin" && (
            <g>
              <circle cx="32" cy="36" r="20" fill="#1e293b" />
              <path d="M18 38 C18 26, 25 23, 32 28 C39 23, 46 26, 46 38 C46 50, 40 54, 32 54 C24 54, 18 50, 18 38 Z" fill="#f8fafc" />
              <circle cx="25" cy="33" r="2.6" fill="#0f172a" />
              <circle cx="39" cy="33" r="2.6" fill="#0f172a" />
              <polygon points="28,38 36,38 32,43" fill="#f59e0b" />
            </g>
          )}

          {pet.species === "bear" && (
            <g>
              <circle cx="17" cy="20" r="7" fill="#78350f" />
              <circle cx="47" cy="20" r="7" fill="#78350f" />
              <circle cx="17" cy="20" r="3.5" fill="#d97706" />
              <circle cx="47" cy="20" r="3.5" fill="#d97706" />
              <circle cx="32" cy="36" r="20" fill="#92400e" />
              <ellipse cx="32" cy="41" rx="9" ry="7" fill="#fde68a" />
              <circle cx="25" cy="33" r="2.6" fill="#1e293b" />
              <circle cx="39" cy="33" r="2.6" fill="#1e293b" />
              <circle cx="32" cy="38.5" r="2.8" fill="#1e293b" />
            </g>
          )}

          {pet.species === "owl" && (
            <g>
              <polygon points="15,22 14,12 24,18" fill="#7c2d12" />
              <polygon points="49,22 50,12 40,18" fill="#7c2d12" />
              <circle cx="32" cy="36" r="20" fill="#9a3412" />
              <circle cx="24" cy="34" r="7.5" fill="#fef3c7" />
              <circle cx="40" cy="34" r="7.5" fill="#fef3c7" />
              <circle cx="24" cy="34" r="3.2" fill="#0f172a" />
              <circle cx="40" cy="34" r="3.2" fill="#0f172a" />
              <polygon points="29,39 35,39 32,45" fill="#f59e0b" />
            </g>
          )}
        </svg>
      )}

      <PetOutfitOverlay
        outfit={pet.outfit}
        outfitColor={pet.outfitColor}
        outfitUrl={pet.outfitUrl}
      />
    </div>
  );
}

function CardClimbingPet({
  pet,
  primaryColor,
}: {
  pet: MemberPetConfig;
  primaryColor: string;
}) {
  const isLeft = pet.climbSide === "left";

  return (
    <div
      className={`rl-card-climber ${
        pet.canClimb ? "is-climbing" : "is-perched"
      } ${isLeft ? "is-left" : "is-right"}`}
      title={`${pet.name} (Lv.${pet.level} · ${PET_OUTFIT_LABELS[pet.outfit]})`}
    >
      <div className="rl-climber-body">
        <PetFigure pet={pet} size={38} />
        <div
          className="rl-climber-tag"
          style={{
            borderColor: `${primaryColor}88`,
          }}
        >
          <span>{pet.name}</span>
          <span style={{ color: "#fbbf24" }}>Lv.{pet.level}</span>
        </div>
      </div>
    </div>
  );
}

function MemberPetShowcase({
  pets,
  gradient,
  primaryColor,
}: {
  pets: MemberPetConfig[];
  gradient: string;
  primaryColor: string;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [patCount, setPatCount] = useState(0);
  const [hop, setHop] = useState(false);

  useEffect(() => {
    setSelectedIdx(0);
    setPatCount(0);
  }, [pets]);

  if (!pets || pets.length === 0) return null;

  const activePet = pets[selectedIdx % pets.length];

  function handlePat() {
    setPatCount((c) => c + 1);
    setHop(true);
    setTimeout(() => setHop(false), 360);
  }

  return (
    <div
      style={{
        margin: "0 auto 12px",
        padding: "11px 13px",
        borderRadius: 16,
        background: "rgba(0, 0, 0, 0.38)",
        border: `1px solid ${primaryColor}55`,
        textAlign: "left",
      }}
    >
      {pets.length > 1 ? (
        <div
          style={{
            display: "flex",
            gap: 6,
            marginBottom: 9,
            overflowX: "auto",
            paddingBottom: 2,
          }}
        >
          {pets.map((p, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                style={{
                  padding: "3px 10px",
                  borderRadius: 999,
                  border: "1px solid",
                  borderColor: active
                    ? "rgba(255,255,255,0.35)"
                    : "rgba(255,255,255,0.12)",
                  background: active ? gradient : "rgba(255,255,255,0.06)",
                  color: "#fff",
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {p.name}
              </button>
            );
          })}
        </div>
      ) : null}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 14,
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.14)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: hop ? "scale(1.2) translateY(-5px)" : "scale(1)",
              transition: "transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <PetFigure pet={activePet} size={38} />
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 13.5, fontWeight: 800, color: "#fff" }}>
                {activePet.name}
              </span>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 800,
                  padding: "1px 7px",
                  borderRadius: 999,
                  background: gradient,
                  color: "#fff",
                }}
              >
                Lv.{activePet.level}
              </span>
            </div>
            <div style={{ fontSize: 11, color: "#cbd5e1", marginTop: 2 }}>
              {PET_SPECIES_LABELS[activePet.species]} · ชุด:{" "}
              <b style={{ color: "#fbbf24" }}>
                {PET_OUTFIT_LABELS[activePet.outfit]}
              </b>
            </div>
            <div style={{ fontSize: 10.5, color: "#94a3b8", marginTop: 1 }}>
              อารมณ์: {activePet.mood}{" "}
              {activePet.canClimb ? "· 🧗 ปีนการ์ดได้" : ""}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handlePat}
          style={{
            padding: "6px 11px",
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.22)",
            background: "rgba(255,255,255,0.08)",
            color: "#fff",
            fontSize: 11,
            fontWeight: 700,
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          ✋ ลูบหัว {patCount > 0 ? `(${patCount})` : ""}
        </button>
      </div>
    </div>
  );
}

function getMemberKey(m: any, fallbackIndex?: number): string {
  const raw = m?.id ?? m?._id ?? m?.uid ?? m?.discordId ?? m?.slug;
  if (raw !== undefined && raw !== null && String(raw).trim() !== "") {
    return String(raw).trim();
  }
  return fallbackIndex !== undefined
    ? `member-${fallbackIndex}`
    : String(m?.name || "member");
}

function resolveMemberAvatar(m: any): string {
  const candidates = [
    m?.avatarUrl,
    m?.avatar,
    m?.imageUrl,
    m?.image,
    m?.photoUrl,
    m?.photo,
    m?.profileImage,
    m?.iconUrl,
  ];
  for (const c of candidates) {
    if (typeof c === "string" && c.trim().length > 0) {
      return c.trim();
    }
  }
  return "";
}

function MemberAvatarImage({
  member,
  gradient,
  className,
  style,
  fontSize = 32,
}: {
  member: any;
  gradient: string;
  className?: string;
  style?: React.CSSProperties;
  fontSize?: number;
}) {
  const src = resolveMemberAvatar(member);
  const [failedSrc, setFailedSrc] = useState<string>("");

  const showImg = Boolean(src) && failedSrc !== src;
  const initial = (member?.name || "?").trim().charAt(0).toUpperCase() || "?";

  if (showImg) {
    return (
      <img
        className={className}
        src={src}
        alt={member?.name || "Member"}
        referrerPolicy="no-referrer"
        onError={() => setFailedSrc(src)}
        style={style}
      />
    );
  }

  return (
    <div
      className={className}
      aria-label={member?.name || "Member"}
      style={{
        ...style,
        background: gradient || "linear-gradient(135deg, #38bdf8, #a855f7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff",
        fontWeight: 800,
        fontSize,
        userSelect: "none",
      }}
    >
      {initial}
    </div>
  );
}

function isMemberOnline(m: any): boolean {
  const st = String(m?.status || "").toLowerCase();
  return Boolean(st && st !== "offline" && st !== "none");
}

function isMemberPlayingOrListening(m: any): boolean {
  const st = String(m?.status || "").toLowerCase();
  return Boolean(st === "streaming" || st === "vr");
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

function getSolidCardFill(m: any, fallbackBg: string): string {
  const bg = getMemberCardBackground(m, fallbackBg);
  if (!bg || bg.startsWith("rgba")) return "#0e1016";
  return bg;
}

function getEffectColors(m: any, primaryColor: string) {
  const c1 = (
    m?.cardEffectColor ||
    m?.cardBorderColor ||
    m?.cardColor2 ||
    m?.cardColor ||
    primaryColor ||
    "#38bdf8"
  ).trim();
  const c2 = (
    m?.cardColor2 ||
    m?.cardColor ||
    primaryColor ||
    "#a855f7"
  ).trim();
  return { c1, c2 };
}

function getContrastText(hex: string): string {
  const clean = (hex || "").replace("#", "");
  if (clean.length !== 6) return "#ffffff";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
  return brightness > 165 ? "#090a0f" : "#ffffff";
}

function socialBg(
  platform: string | undefined,
  url: string | undefined,
  fallback: string
): string {
  const key = `${platform ?? ""} ${url ?? ""}`.toLowerCase();
  if (key.includes("instagram") || /\big\b/.test(key))
    return "linear-gradient(45deg,#f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)";
  if (key.includes("facebook") || /\bfb\b/.test(key)) return "#1877F2";
  if (key.includes("discord")) return "#5865F2";
  if (key.includes("tiktok")) return "#000000";
  if (key.includes("youtube") || key.includes("youtu.be")) return "#FF0000";
  if (key.includes("twitch")) return "#9146FF";
  if (key.includes("roblox")) return "#000000";
  if (key.includes("twitter") || key.includes("x.com") || /\bx\b/.test(key))
    return "#000000";
  return fallback;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function loadImageElement(
  src: string,
  timeoutMs = 6000
): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    const timer = setTimeout(() => resolve(null), timeoutMs);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });
}

async function loadSafeImage(url?: string): Promise<HTMLImageElement | null> {
  const clean = (url || "").trim();
  if (!clean) return null;
  if (clean.startsWith("data:")) {
    return loadImageElement(clean);
  }

  try {
    const res = await fetch(clean, { mode: "cors" });
    if (res.ok) {
      const blob = await res.blob();
      if (blob.size > 0) {
        const dataUrl = await blobToDataUrl(blob);
        const img = await loadImageElement(dataUrl);
        if (img) return img;
      }
    }
  } catch {
    // ข้ามไปใช้ proxy
  }

  try {
    const proxyUrl = `/api/image-proxy?url=${encodeURIComponent(clean)}`;
    const res = await fetch(proxyUrl);
    if (res.ok) {
      const blob = await res.blob();
      if (blob.size > 0) {
        const dataUrl = await blobToDataUrl(blob);
        const img = await loadImageElement(dataUrl);
        if (img) return img;
      }
    }
  } catch {
    // ข้ามไป fallback
  }

  return null;
}

function svgStringToImage(svg: string): Promise<HTMLImageElement | null> {
  const encoded = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  return loadImageElement(encoded, 3000);
}

async function captureModalBadgeImages(
  container: HTMLElement | null
): Promise<CapturedBadge[]> {
  if (!container || typeof window === "undefined") return [];
  const mediaNodes = Array.from(container.querySelectorAll("svg, img"));
  const results: CapturedBadge[] = [];

  for (const node of mediaNodes) {
    let bg: string | undefined;
    let border: string | undefined;
    let isRound = false;

    const parent = node.parentElement;
    if (
      parent &&
      parent !== container &&
      parent !== container.firstElementChild
    ) {
      const pStyle = window.getComputedStyle(parent);
      if (
        pStyle.backgroundColor &&
        pStyle.backgroundColor !== "rgba(0, 0, 0, 0)" &&
        pStyle.backgroundColor !== "transparent"
      ) {
        bg = pStyle.backgroundColor;
      }
      if (
        pStyle.borderWidth &&
        parseFloat(pStyle.borderWidth) > 0 &&
        pStyle.borderColor &&
        pStyle.borderColor !== "rgba(0, 0, 0, 0)"
      ) {
        border = pStyle.borderColor;
      }
      if (pStyle.borderRadius && parseFloat(pStyle.borderRadius) >= 12) {
        isRound = true;
      }
    }

    if (node instanceof SVGSVGElement) {
      const clone = node.cloneNode(true) as SVGSVGElement;
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      if (!clone.getAttribute("viewBox")) {
        const rect = node.getBoundingClientRect();
        const w = rect.width || Number(node.getAttribute("width")) || 24;
        const h = rect.height || Number(node.getAttribute("height")) || 24;
        clone.setAttribute("viewBox", `0 0 ${w} ${h}`);
      }
      clone.setAttribute("width", "84");
      clone.setAttribute("height", "84");
      const computedColor = window.getComputedStyle(node).color;
      if (computedColor) {
        clone.style.color = computedColor;
      }

      const origShapes = node.querySelectorAll(
        "path, circle, rect, polygon, ellipse, line, polyline"
      );
      const cloneShapes = clone.querySelectorAll(
        "path, circle, rect, polygon, ellipse, line, polyline"
      );
      origShapes.forEach((origEl, idx) => {
        const cEl = cloneShapes[idx] as SVGElement | undefined;
        if (!cEl) return;
        const cs = window.getComputedStyle(origEl);
        if (
          cs.fill &&
          cs.fill !== "rgb(0, 0, 0)" &&
          !cEl.getAttribute("fill")
        ) {
          cEl.setAttribute("fill", cs.fill);
        }
        if (
          cs.stroke &&
          cs.stroke !== "none" &&
          !cEl.getAttribute("stroke")
        ) {
          cEl.setAttribute("stroke", cs.stroke);
        }
      });

      const serialized = new XMLSerializer().serializeToString(clone);
      const img = await svgStringToImage(serialized);
      if (img) {
        results.push({ img, bg, border, isRound });
      }
    } else if (node instanceof HTMLImageElement) {
      const src = node.currentSrc || node.getAttribute("src") || "";
      const img = await loadSafeImage(src);
      if (img) {
        results.push({ img, bg, border, isRound });
      }
    }
  }

  return results;
}

function getDecorationSvgString(preset?: string): string | null {
  let inner = "";
  switch (preset) {
    case "nitro-neon":
      inner = `
        <circle cx="60" cy="60" r="51" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="42 14 12 14" />
        <circle cx="60" cy="60" r="46.5" fill="none" stroke="#c084fc" stroke-width="2" stroke-dasharray="24 18" />
        <circle cx="22" cy="26" r="3.5" fill="#7dd3fc" />
        <circle cx="98" cy="94" r="3.5" fill="#e879f9" />
        <circle cx="96" cy="24" r="2.5" fill="#ffffff" />`;
      break;
    case "cyber-glitch":
      inner = `
        <circle cx="60" cy="60" r="50" fill="none" stroke="#00f5d4" stroke-width="3" stroke-dasharray="30 8 6 8" />
        <circle cx="62" cy="59" r="50" fill="none" stroke="#ff007f" stroke-width="2" stroke-dasharray="18 22" opacity="0.85" />
        <path d="M12 60 H22 M98 60 H108 M60 12 V22 M60 98 V108" stroke="#00f5d4" stroke-width="3" stroke-linecap="round" />`;
      break;
    case "golden-crown":
      inner = `
        <circle cx="60" cy="60" r="49" fill="none" stroke="#fbbf24" stroke-width="3" />
        <circle cx="60" cy="60" r="53" fill="none" stroke="#fde68a" stroke-width="1.2" stroke-dasharray="4 6" />
        <path d="M36 18 L43 5 L53 14 L60 2 L67 14 L77 5 L84 18 Z" fill="#fbbf24" stroke="#fef08a" stroke-width="1.5" stroke-linejoin="round" />
        <circle cx="60" cy="11" r="2.2" fill="#ef4444" />
        <circle cx="47" cy="13" r="1.8" fill="#38bdf8" />
        <circle cx="73" cy="13" r="1.8" fill="#38bdf8" />`;
      break;
    case "sakura":
      inner = `
        <circle cx="60" cy="60" r="49" fill="none" stroke="#f9a8d4" stroke-width="2.8" />
        ${[
          [24, 24],
          [96, 28],
          [22, 92],
          [94, 94],
        ]
          .map(
            ([cx, cy]) => `
          <g transform="translate(${cx},${cy})">
            <circle cx="0" cy="-5" r="4.2" fill="#fbcfe8" />
            <circle cx="4.8" cy="-1.5" r="4.2" fill="#f9a8d4" />
            <circle cx="3" cy="4" r="4.2" fill="#fbcfe8" />
            <circle cx="-3" cy="4" r="4.2" fill="#f9a8d4" />
            <circle cx="-4.8" cy="-1.5" r="4.2" fill="#fbcfe8" />
            <circle cx="0" cy="0" r="2.2" fill="#be185d" />
          </g>`
          )
          .join("")}`;
      break;
    case "dragon-fire":
      inner = `
        <circle cx="60" cy="60" r="49" fill="none" stroke="#f97316" stroke-width="3.5" />
        <path d="M22 42 C10 30, 18 14, 30 22 C24 30, 28 36, 22 42 Z" fill="#fb923c" />
        <path d="M98 42 C110 30, 102 14, 90 22 C96 30, 92 36, 98 42 Z" fill="#fb923c" />
        <path d="M20 82 C8 94, 18 110, 32 100 C24 94, 26 88, 20 82 Z" fill="#ef4444" />
        <path d="M100 82 C112 94, 102 110, 88 100 C96 94, 94 88, 100 82 Z" fill="#ef4444" />
        <path d="M52 10 C56 0, 64 0, 68 10 C62 8, 58 8, 52 10 Z" fill="#fde047" />`;
      break;
    case "frost-ice":
      inner = `
        <circle cx="60" cy="60" r="49" fill="none" stroke="#7dd3fc" stroke-width="3" />
        <polygon points="60,2 65,13 55,13" fill="#e0f2fe" />
        <polygon points="60,118 65,107 55,107" fill="#e0f2fe" />
        <polygon points="2,60 13,55 13,65" fill="#bae6fd" />
        <polygon points="118,60 107,55 107,65" fill="#bae6fd" />
        <polygon points="20,20 30,24 24,30" fill="#7dd3fc" />
        <polygon points="100,20 90,24 96,30" fill="#7dd3fc" />
        <polygon points="20,100 30,96 24,90" fill="#7dd3fc" />
        <polygon points="100,100 90,96 96,90" fill="#7dd3fc" />`;
      break;
    case "angel-halo":
      inner = `
        <circle cx="60" cy="60" r="48.5" fill="none" stroke="#fef08a" stroke-width="2.2" opacity="0.85" />
        <ellipse cx="60" cy="8" rx="24" ry="5.5" fill="none" stroke="#fde047" stroke-width="3.5" />
        <path d="M12 56 C0 46, 2 34, 14 42 C6 48, 8 54, 12 56 Z" fill="#fef9c3" />
        <path d="M108 56 C120 46, 118 34, 106 42 C114 48, 112 54, 108 56 Z" fill="#fef9c3" />`;
      break;
    case "devil-horns":
      inner = `
        <circle cx="60" cy="60" r="49" fill="none" stroke="#e11d48" stroke-width="3" />
        <path d="M30 24 C18 14, 20 2, 32 6 C28 12, 33 17, 38 20 Z" fill="#e11d48" stroke="#fda4af" stroke-width="1" />
        <path d="M90 24 C102 14, 100 2, 88 6 C92 12, 87 17, 82 20 Z" fill="#e11d48" stroke="#fda4af" stroke-width="1" />
        <path d="M84 102 Q98 114 108 104 L112 108 L106 98 L98 103 Z" fill="#e11d48" />`;
      break;
    case "galaxy":
      inner = `
        <circle cx="60" cy="60" r="49.5" fill="none" stroke="#818cf8" stroke-width="3" />
        <ellipse cx="60" cy="60" rx="57" ry="18" transform="rotate(-24 60 60)" fill="none" stroke="#c084fc" stroke-width="1.8" stroke-dasharray="36 12" />
        <path d="M94 18 L96 23 L101 25 L96 27 L94 32 L92 27 L87 25 L92 23 Z" fill="#fef08a" />
        <circle cx="24" cy="96" r="2.5" fill="#93c5fd" />
        <circle cx="18" cy="30" r="2" fill="#f0abfc" />`;
      break;
    case "cat-ears":
      inner = `
        <circle cx="60" cy="60" r="49" fill="none" stroke="#f472b6" stroke-width="3" />
        <polygon points="24,28 22,4 44,18" fill="#1f2937" stroke="#f472b6" stroke-width="2.5" stroke-linejoin="round" />
        <polygon points="27,24 26,10 39,18" fill="#f9a8d4" />
        <polygon points="96,28 98,4 76,18" fill="#1f2937" stroke="#f472b6" stroke-width="2.5" stroke-linejoin="round" />
        <polygon points="93,24 94,10 81,18" fill="#f9a8d4" />`;
      break;
    case "lightning":
      inner = `
        <circle cx="60" cy="60" r="49" fill="none" stroke="#facc15" stroke-width="3" />
        <polyline points="22,12 14,26 24,26 16,40" fill="none" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        <polyline points="98,12 106,26 96,26 104,40" fill="none" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        <polyline points="20,82 12,96 22,96 14,110" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        <polyline points="100,82 108,96 98,96 106,110" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />`;
      break;
    default:
      return null;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 120 120">${inner}</svg>`;
}

function getPresetBadgeSvgString(preset?: string): string {
  const id = (preset || "").toLowerCase();
  let inner = "";
  if (id.includes("staff")) {
    inner = `<rect x="2" y="2" width="20" height="20" rx="5" fill="#5865F2"/><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" fill="#fff"/>`;
  } else if (id.includes("partner")) {
    inner = `<circle cx="12" cy="12" r="10" fill="#5865F2"/><path d="M7 12.5l3 3 7-7" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if (id.includes("bravery")) {
    inner = `<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#9c84ef"/><path d="M8 8l4 8 4-8" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if (id.includes("brilliance")) {
    inner = `<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#f47b67"/><circle cx="12" cy="12" r="4.5" stroke="#fff" stroke-width="2.2" fill="none"/>`;
  } else if (id.includes("balance")) {
    inner = `<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#45ddc0"/><path d="M7 10h10M7 14h10" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`;
  } else if (id.includes("hypesquad")) {
    inner = `<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#f8a532"/><polygon points="12,6 14,10 18,10.5 15,13.5 15.8,17.5 12,15.5 8.2,17.5 9,13.5 6,10.5 10,10" fill="#fff"/>`;
  } else if (id.includes("bughunter")) {
    const col = id.includes("gold") ? "#f59e0b" : "#22c55e";
    inner = `<circle cx="12" cy="12" r="10" fill="${col}"/><ellipse cx="12" cy="13" rx="4.5" ry="5.5" fill="#fff"/><circle cx="12" cy="7" r="2.2" fill="#fff"/>`;
  } else if (id.includes("developer")) {
    inner = `<rect x="2" y="2" width="20" height="20" rx="5" fill="#3ba55d"/><path d="M9 8l-4 4 4 4M15 8l4 4-4 4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if (id.includes("early") || id.includes("supporter")) {
    inner = `<polygon points="12,2 21,12 12,22 3,12" fill="#a855f7"/><polygon points="12,6 17,12 12,18 7,12" fill="#f3e8ff"/>`;
  } else if (id.includes("nitro")) {
    inner = `<circle cx="12" cy="12" r="10" fill="#ec4899"/><path d="M13 4L6 14h5l-1 6 8-10h-5l0-6z" fill="#fff"/>`;
  } else if (id.includes("boost")) {
    inner = `<polygon points="12,2 19,12 12,22 5,12" fill="#f472b6"/><polygon points="12,6 16,12 12,18 8,12" fill="#fff"/>`;
  } else if (id.includes("verified")) {
    inner = `<circle cx="12" cy="12" r="10" fill="#38bdf8"/><path d="M7.5 12.2l3 3 6-6.2" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if (id.includes("crown")) {
    inner = `<circle cx="12" cy="12" r="10" fill="#1e1b4b"/><path d="M5 16l1.5-7 3.5 3.5L12 7l2 5.5L17.5 9 19 16H5z" fill="#fbbf24"/>`;
  } else if (id.includes("fire")) {
    inner = `<circle cx="12" cy="12" r="10" fill="#ef4444"/><path d="M12 4c2.5 3 5 5.2 5 8.5a5 5 0 0 1-10 0c0-2.2 1.3-4.2 3-5.7-.2 1.8.8 2.8 2 2.8 0-2.2-.5-3.8 0-5.6z" fill="#fde047"/>`;
  } else if (id.includes("heart")) {
    inner = `<circle cx="12" cy="12" r="10" fill="#f43f5e"/><path d="M12 18.5s-6-3.8-6-8.2A3.3 3.3 0 0 1 12 8.2a3.3 3.3 0 0 1 6 2.1c0 4.4-6 8.2-6 8.2z" fill="#fff"/>`;
  } else {
    inner = `<polygon points="12,2 21,8 18,20 6,20 3,8" fill="#38bdf8"/><polygon points="12,6 17,10 15,17 9,17 7,10" fill="#e0f2fe"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24">${inner}</svg>`;
}

function getSocialIconSvgString(platform?: string, url?: string): string {
  const key = `${platform ?? ""} ${url ?? ""}`.toLowerCase();
  let inner = "";
  if (key.includes("instagram") || /\big\b/.test(key)) {
    inner = `<rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="#ffffff" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#ffffff" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="#ffffff"/>`;
  } else if (key.includes("facebook") || /\bfb\b/.test(key)) {
    inner = `<path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" fill="#ffffff"/>`;
  } else if (key.includes("discord")) {
    inner = `<path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" fill="#ffffff"/>`;
  } else if (key.includes("tiktok")) {
    inner = `<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" fill="#ffffff"/>`;
  } else if (key.includes("youtube") || key.includes("youtu.be")) {
    inner = `<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="#ffffff"/>`;
  } else if (key.includes("roblox")) {
    inner = `<path d="M18.926 23.998 0 18.892 5.075.002 24 5.108ZM15.348 10.09l-5.282-1.453-1.414 5.273 5.282 1.453z" fill="#ffffff"/>`;
  } else if (key.includes("twitter") || key.includes("x.com") || /\bx\b/.test(key)) {
    inner = `<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="#ffffff"/>`;
  } else if (key.includes("twitch")) {
    inner = `<path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" fill="#ffffff"/>`;
  } else {
    inner = `<circle cx="12" cy="12" r="10" fill="none" stroke="#ffffff" stroke-width="2"/><line x1="2" y1="12" x2="22" y2="12" stroke="#ffffff" stroke-width="2"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" fill="none" stroke="#ffffff" stroke-width="2"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24">${inner}</svg>`;
}

function drawStatusGraphic(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  status: string,
  cutoutColor: string,
  statusColor?: string,
  customImg?: HTMLImageElement | null
) {
  ctx.save();
  if (status === "custom" && customImg) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    const sc = Math.max((r * 2) / customImg.width, (r * 2) / customImg.height);
    const dw = customImg.width * sc;
    const dh = customImg.height * sc;
    ctx.drawImage(customImg, cx - dw / 2, cy - dh / 2, dw, dh);
    ctx.restore();
    return;
  }

  const colors: Record<string, string> = {
    online: "#23A55A",
    idle: "#F0B232",
    dnd: "#F23F43",
    offline: "#80848E",
    vr: "#38BDF8",
    streaming: "#593695",
    custom: statusColor || "#23A55A",
  };
  const fill = colors[status] || "#23A55A";

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();

  if (status === "idle") {
    ctx.beginPath();
    ctx.arc(cx - r * 0.34, cy - r * 0.32, r * 0.72, 0, Math.PI * 2);
    ctx.fillStyle = cutoutColor;
    ctx.fill();
  } else if (status === "dnd") {
    const bw = r * 1.15;
    const bh = r * 0.34;
    ctx.fillStyle = "#ffffff";
    drawRoundedRect(ctx, cx - bw / 2, cy - bh / 2, bw, bh, bh / 2);
    ctx.fill();
  } else if (status === "offline") {
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.48, 0, Math.PI * 2);
    ctx.fillStyle = cutoutColor;
    ctx.fill();
  } else if (status === "streaming") {
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.28, cy - r * 0.44);
    ctx.lineTo(cx + r * 0.48, cy);
    ctx.lineTo(cx - r * 0.28, cy + r * 0.44);
    ctx.closePath();
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  } else if (status === "vr") {
    const vw = r * 1.24;
    const vh = r * 0.72;
    ctx.fillStyle = "#ffffff";
    drawRoundedRect(ctx, cx - vw / 2, cy - vh / 2, vw, vh, vh * 0.32);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy + vh * 0.46, r * 0.22, Math.PI, 0);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.restore();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 6
): string[] {
  const rawParagraphs = text.split(/\r?\n/);
  const lines: string[] = [];
  for (const para of rawParagraphs) {
    const chars = Array.from(para);
    let current = "";
    for (const ch of chars) {
      const test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = ch === " " ? "" : ch;
        if (lines.length >= maxLines) break;
      } else {
        current = test;
      }
    }
    if (lines.length >= maxLines) break;
    if (current) lines.push(current);
    if (lines.length >= maxLines) break;
  }
  return lines.slice(0, maxLines);
}

function fitFontSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  startSize: number,
  minSize: number,
  weight: string,
  fontFamily: string,
  maxWidth: number
): number {
  let size = startSize;
  while (size > minSize) {
    ctx.font = `${weight} ${size}px ${fontFamily}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

async function downloadMemberCardImage(
  m: any,
  categoryName: string,
  opts: {
    primaryColor: string;
    roleColor: string;
    avatarBorderColor: string;
    showDiscordId: boolean;
    useBrandColors: boolean;
    gradient: string;
    gradColors?: string[];
    capturedBadges?: CapturedBadge[];
  }
) {
  const customFontName = (m?.nameFont || "").trim();
  const nameFontStack = customFontName
    ? `"${customFontName}", "Prompt", sans-serif`
    : `"Prompt", sans-serif`;
  if (typeof document !== "undefined" && "fonts" in document) {
    try {
      if (customFontName) {
        await document.fonts.load(`700 48px "${customFontName}"`);
      }
      await document.fonts.load(`700 28px "Prompt"`);
    } catch {
      // ใช้ฟอนต์สำรองถ้าโหลดไม่ทัน
    }
  }

  const badgesList = Array.isArray(m?.badges) ? m.badges : [];
  const activeSocials = (m?.socials ?? []).filter(
    (s: any) => s.enabled !== false && s.url?.trim()
  );
  const hasCapturedBadges =
    Array.isArray(opts.capturedBadges) && opts.capturedBadges.length > 0;

  const [
    avatarImg,
    bannerImg,
    customDecImg,
    presetDecImg,
    customStatusImg,
    fallbackBadgeImgs,
    socialIconImgs,
  ] = await Promise.all([
    loadSafeImage(resolveMemberAvatar(m)),
    loadSafeImage(m?.bannerUrl),
    loadSafeImage(m?.avatarDecorationUrl),
    !m?.avatarDecorationUrl &&
    m?.avatarDecorationPreset &&
    m.avatarDecorationPreset !== "none"
      ? (() => {
          const svg = getDecorationSvgString(m.avatarDecorationPreset);
          return svg ? svgStringToImage(svg) : Promise.resolve(null);
        })()
      : Promise.resolve(null),
    m?.status === "custom" && m?.statusIconUrl
      ? loadSafeImage(m.statusIconUrl)
      : Promise.resolve(null),
    hasCapturedBadges
      ? Promise.resolve([])
      : Promise.all(
          badgesList.map((b: any) =>
            b?.type === "custom" && b?.iconUrl
              ? loadSafeImage(b.iconUrl)
              : svgStringToImage(getPresetBadgeSvgString(b?.preset))
          )
        ),
    Promise.all(
      activeSocials.map((s: any) =>
        svgStringToImage(getSocialIconSvgString(s.platform, s.url))
      )
    ),
  ]);

  const finalBadges: CapturedBadge[] = hasCapturedBadges
    ? opts.capturedBadges!
    : fallbackBadgeImgs
        .filter((img): img is HTMLImageElement => Boolean(img))
        .map((img) => ({ img }));

  const decoImg = customDecImg || presetDecImg;

  const W = 838;
  const pad = 44;
  const cardX = pad;
  const cardY = pad;
  const cardW = W - pad * 2;
  const cardR = 48;

  const hasBanner = Boolean(m?.bannerUrl?.trim() || m?.bannerColor?.trim());
  const bannerH = hasBanner ? 248 : 0;
  const avatarR = 116;
  const avatarCx = W / 2;
  const avatarCy = hasBanner ? cardY + bannerH : cardY + 56 + avatarR;

  const measureCanvas = document.createElement("canvas");
  const mCtx = measureCanvas.getContext("2d")!;

  const nameY = avatarCy + avatarR + 62;
  const hasBadges = finalBadges.length > 0;
  const badgesY = nameY + 46;
  const roleY = hasBadges ? badgesY + 50 : nameY + 48;

  let cursorY = roleY;

  const stLabel = getStatusLabel(m?.status, m?.statusText);
  const hasStatusPill = Boolean(m?.status && m.status !== "none" && stLabel);
  let statusPillY = 0;
  if (hasStatusPill) {
    cursorY += 54;
    statusPillY = cursorY;
    cursorY += 22;
  }

  const bioText = (m?.bio || "").trim();
  let bioBoxY = 0;
  let bioBoxH = 0;
  let bioLines: string[] = [];
  if (bioText) {
    mCtx.font = `500 26px "Prompt", sans-serif`;
    bioLines = wrapTextLines(mCtx, bioText, cardW - 140, 6);
    cursorY += 26;
    bioBoxY = cursorY;
    bioBoxH = bioLines.length * 38 + 40;
    cursorY += bioBoxH;
  }

  const hasDiscordId = Boolean(opts.showDiscordId && m?.discordId);
  let discordIdY = 0;
  if (hasDiscordId) {
    cursorY += 40;
    discordIdY = cursorY;
    cursorY += 18;
  }

  const hasSocials = activeSocials.length > 0;
  let socialsY = 0;
  if (hasSocials) {
    cursorY += 56;
    socialsY = cursorY;
    cursorY += 42;
  }

  const cardH = Math.max(540, cursorY - cardY + 48);
  const H = cardH + pad * 2;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#06070c";
  ctx.fillRect(0, 0, W, H);

  const eff = getEffectColors(m, opts.primaryColor);
  const hasEffect = Boolean(m?.cardGlow || m?.cardAnimatedBorder);

  if (hasEffect) {
    ctx.save();
    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.shadowColor = eff.c1;
    ctx.shadowBlur = 42;
    ctx.fillStyle = "#0e1016";
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.clip();

  const c1 = (m?.cardColor || "").trim() || "#0e1016";
  const c2 = (m?.cardColor2 || "").trim();
  const cutoutFill = c1.startsWith("rgba") ? "#0e1016" : c1;
  if (c2) {
    const angleDeg = Number.isFinite(Number(m?.cardGradientAngle))
      ? Number(m.cardGradientAngle)
      : 135;
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const halfDiag = Math.hypot(cardW, cardH) / 2;
    const gx1 = W / 2 - Math.cos(rad) * halfDiag;
    const gy1 = H / 2 - Math.sin(rad) * halfDiag;
    const gx2 = W / 2 + Math.cos(rad) * halfDiag;
    const gy2 = H / 2 + Math.sin(rad) * halfDiag;
    const grad = ctx.createLinearGradient(gx1, gy1, gx2, gy2);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = cutoutFill;
  }
  ctx.fillRect(cardX, cardY, cardW, cardH);

  const topGlow = ctx.createRadialGradient(
    W / 2,
    cardY + 120,
    20,
    W / 2,
    cardY + 180,
    460
  );
  topGlow.addColorStop(0, `${eff.c1}36`);
  topGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = topGlow;
  ctx.fillRect(cardX, cardY, cardW, cardH);

  if (hasBanner) {
    ctx.fillStyle = (m?.bannerColor || "").trim() || "#1e293b";
    ctx.fillRect(cardX, cardY, cardW, bannerH);
    if (bannerImg) {
      const scale = Math.max(
        cardW / bannerImg.width,
        bannerH / bannerImg.height
      );
      const dw = bannerImg.width * scale;
      const dh = bannerImg.height * scale;
      ctx.drawImage(
        bannerImg,
        cardX + (cardW - dw) / 2,
        cardY + (bannerH - dh) / 2,
        dw,
        dh
      );
    }
  }

  const tagText = (m?.cardTag || "").trim();
  if (tagText) {
    const tagBg =
      (m?.cardTagColor || "").trim() || opts.primaryColor || "#ef4444";
    ctx.font = `800 22px "Prompt", sans-serif`;
    const upperTag = tagText.toUpperCase();
    const tw = ctx.measureText(upperTag).width;
    const pillW = tw + 40;
    const pillH = 44;
    const pillX = cardX + 28;
    const pillY = cardY + 28;
    ctx.fillStyle = tagBg;
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 22);
    ctx.fill();
    ctx.fillStyle = getContrastText(tagBg);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(upperTag, pillX + pillW / 2, pillY + pillH / 2 + 1);
  }

  ctx.save();
  ctx.beginPath();
  ctx.arc(avatarCx, avatarCy, avatarR, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = cutoutFill;
  ctx.fill();
  ctx.clip();

  if (avatarImg) {
    const scale = Math.max(
      (avatarR * 2) / avatarImg.width,
      (avatarR * 2) / avatarImg.height
    );
    const dw = avatarImg.width * scale;
    const dh = avatarImg.height * scale;
    ctx.drawImage(avatarImg, avatarCx - dw / 2, avatarCy - dh / 2, dw, dh);
  } else {
    const initGrad = ctx.createLinearGradient(
      avatarCx - avatarR,
      avatarCy - avatarR,
      avatarCx + avatarR,
      avatarCy + avatarR
    );
    initGrad.addColorStop(0, eff.c1);
    initGrad.addColorStop(1, eff.c2);
    ctx.fillStyle = initGrad;
    ctx.fillRect(
      avatarCx - avatarR,
      avatarCy - avatarR,
      avatarR * 2,
      avatarR * 2
    );
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 88px "Prompt", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      (m?.name || "R").trim().charAt(0).toUpperCase(),
      avatarCx,
      avatarCy + 4
    );
  }
  ctx.restore();

  ctx.beginPath();
  ctx.arc(avatarCx, avatarCy, avatarR + 2, 0, Math.PI * 2);
  ctx.lineWidth = 5;
  ctx.strokeStyle = opts.avatarBorderColor || eff.c1;
  ctx.stroke();

  if (decoImg) {
    const decoSize = avatarR * 2 * 1.26;
    ctx.drawImage(
      decoImg,
      avatarCx - decoSize / 2,
      avatarCy - decoSize / 2,
      decoSize,
      decoSize
    );
  }

  if (m?.status && m.status !== "none") {
    const stR = Math.round((Number(m.statusSize) || 26) * 1.25);
    const sx = avatarCx + avatarR * 0.72;
    const sy = avatarCy + avatarR * 0.72;
    ctx.beginPath();
    ctx.arc(sx, sy, stR + 7, 0, Math.PI * 2);
    ctx.fillStyle = cutoutFill;
    ctx.fill();
    drawStatusGraphic(
      ctx,
      sx,
      sy,
      stR,
      m.status,
      cutoutFill,
      m.statusColor,
      customStatusImg
    );
  }

  const displayName = (m?.name || "MEMBER").trim();
  const baseNameSize = customFontName ? 42 : 48;
  const fittedNameSize = fitFontSize(
    ctx,
    displayName,
    baseNameSize,
    24,
    "800",
    nameFontStack,
    cardW - 84
  );
  ctx.font = `800 ${fittedNameSize}px ${nameFontStack}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const measuredNameW = Math.min(
    cardW - 84,
    ctx.measureText(displayName).width
  );

  if (
    m?.nameThemeGradient &&
    Array.isArray(opts.gradColors) &&
    opts.gradColors.length >= 2
  ) {
    const ng = ctx.createLinearGradient(
      W / 2 - measuredNameW / 2,
      nameY,
      W / 2 + measuredNameW / 2,
      nameY
    );
    opts.gradColors.forEach((col, i) => {
      ng.addColorStop(i / (opts.gradColors!.length - 1), col);
    });
    ctx.fillStyle = ng;
  } else {
    const nc1 = (m?.nameColor || "").trim();
    const nc2 = (m?.nameColor2 || "").trim();
    if (nc1 && nc2) {
      const ng = ctx.createLinearGradient(
        W / 2 - measuredNameW / 2,
        nameY,
        W / 2 + measuredNameW / 2,
        nameY
      );
      ng.addColorStop(0, nc1);
      ng.addColorStop(1, nc2);
      ctx.fillStyle = ng;
    } else if (nc1) {
      ctx.fillStyle = nc1;
    } else {
      ctx.fillStyle = "#ffffff";
    }
  }
  ctx.fillText(displayName, W / 2, nameY);

  if (hasBadges) {
    const badgeSize = 44;
    const badgeGap = 12;
    const totalBadgesW =
      finalBadges.length * badgeSize + (finalBadges.length - 1) * badgeGap;
    let bx = W / 2 - totalBadgesW / 2;
    for (const item of finalBadges) {
      if (item.bg) {
        ctx.save();
        drawRoundedRect(
          ctx,
          bx - 4,
          badgesY - badgeSize / 2 - 4,
          badgeSize + 8,
          badgeSize + 8,
          item.isRound ? (badgeSize + 8) / 2 : 10
        );
        ctx.fillStyle = item.bg;
        ctx.fill();
        if (item.border) {
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = item.border;
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.drawImage(
        item.img,
        bx,
        badgesY - badgeSize / 2,
        badgeSize,
        badgeSize
      );
      bx += badgeSize + badgeGap;
    }
  }

  const roleText = (m?.title || categoryName || "").trim();
  const fittedRoleSize = fitFontSize(
    ctx,
    roleText,
    26,
    16,
    "700",
    `"Prompt", sans-serif`,
    cardW - 96
  );
  ctx.font = `700 ${fittedRoleSize}px "Prompt", sans-serif`;
  ctx.fillStyle = opts.roleColor || opts.primaryColor || "#38bdf8";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(roleText, W / 2, roleY);

  if (hasStatusPill) {
    const pillFontSize = fitFontSize(
      ctx,
      stLabel,
      24,
      16,
      "600",
      `"Prompt", sans-serif`,
      cardW - 180
    );
    ctx.font = `600 ${pillFontSize}px "Prompt", sans-serif`;
    const textW = ctx.measureText(stLabel).width;
    const iconR = 14;
    const gap = 12;
    const contentW = iconR * 2 + gap + textW;
    const pillW = contentW + 48;
    const pillH = 52;
    const pillX = W / 2 - pillW / 2;

    ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
    drawRoundedRect(
      ctx,
      pillX,
      statusPillY - pillH / 2,
      pillW,
      pillH,
      pillH / 2
    );
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 2;
    ctx.stroke();

    const startX = W / 2 - contentW / 2;
    drawStatusGraphic(
      ctx,
      startX + iconR,
      statusPillY,
      iconR,
      m.status,
      "#0c0e14",
      m.statusColor,
      customStatusImg
    );

    ctx.fillStyle = "#f1f5f9";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(stLabel, startX + iconR * 2 + gap, statusPillY + 1);
  }

  if (bioText && bioLines.length > 0) {
    const boxW = cardW - 88;
    const boxX = W / 2 - boxW / 2;
    ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
    drawRoundedRect(ctx, boxX, bioBoxY, boxW, bioBoxH, 28);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = `500 26px "Prompt", sans-serif`;
    ctx.fillStyle = "#e2e8f0";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    bioLines.forEach((line, idx) => {
      ctx.fillText(line, W / 2, bioBoxY + 38 + idx * 38);
    });
  }

  if (hasDiscordId) {
    const idLabel = `ID: ${m.discordId}`;
    ctx.font = `600 22px monospace`;
    const idW = Math.min(cardW - 100, ctx.measureText(idLabel).width + 44);
    const idH = 44;
    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    drawRoundedRect(ctx, W / 2 - idW / 2, discordIdY - idH / 2, idW, idH, 16);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#9ca3af";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(idLabel, W / 2, discordIdY + 1);
  }

  if (hasSocials) {
    const btnSize = 80;
    const btnGap = 20;
    const totalSocialW =
      activeSocials.length * btnSize + (activeSocials.length - 1) * btnGap;
    let sx = W / 2 - totalSocialW / 2;

    activeSocials.forEach((s: any, idx: number) => {
      const cx = sx + btnSize / 2;
      const cy = socialsY;
      const r = btnSize / 2;
      const key = `${s.platform ?? ""} ${s.url ?? ""}`.toLowerCase();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.closePath();

      if (opts.useBrandColors) {
        if (key.includes("instagram") || /\big\b/.test(key)) {
          const igGrad = ctx.createLinearGradient(
            cx - r,
            cy + r,
            cx + r,
            cy - r
          );
          igGrad.addColorStop(0, "#f09433");
          igGrad.addColorStop(0.25, "#e6683c");
          igGrad.addColorStop(0.5, "#dc2743");
          igGrad.addColorStop(0.75, "#cc2366");
          igGrad.addColorStop(1, "#bc1888");
          ctx.fillStyle = igGrad;
        } else if (key.includes("facebook") || /\bfb\b/.test(key)) {
          ctx.fillStyle = "#1877F2";
        } else if (key.includes("discord")) {
          ctx.fillStyle = "#5865F2";
        } else if (key.includes("youtube") || key.includes("youtu.be")) {
          ctx.fillStyle = "#FF0000";
        } else if (key.includes("twitch")) {
          ctx.fillStyle = "#9146FF";
        } else if (
          key.includes("tiktok") ||
          key.includes("roblox") ||
          key.includes("twitter") ||
          key.includes("x.com") ||
          /\bx\b/.test(key)
        ) {
          ctx.fillStyle = "#000000";
        } else {
          ctx.fillStyle = opts.primaryColor || "#38bdf8";
        }
      } else {
        ctx.fillStyle = opts.primaryColor || "#38bdf8";
      }
      ctx.fill();

      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
      ctx.stroke();

      const iconImg = socialIconImgs[idx];
      if (iconImg) {
        const iconSize = 38;
        ctx.drawImage(
          iconImg,
          cx - iconSize / 2,
          cy - iconSize / 2,
          iconSize,
          iconSize
        );
      }
      ctx.restore();

      sx += btnSize + btnGap;
    });
  }

  ctx.restore();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.lineWidth = hasEffect ? 4 : 3;
  ctx.strokeStyle = hasEffect
    ? eff.c1
    : (m?.cardBorderColor || "").trim() || "rgba(255, 255, 255, 0.16)";
  ctx.stroke();

  const safeSlug =
    displayName
      .toLowerCase()
      .replace(/[^a-z0-9ก-๙_-]+/gi, "-")
      .replace(/^-+|-+$/g, "") || "member";
  const fileName = `${safeSlug}-card.png`;

  await new Promise<void>((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve();
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 3000);
      resolve();
    }, "image/png");
  });
}

function AmbientParticlesCanvas({
  mode,
  primaryColor,
}: {
  mode: AmbientEffectMode;
  primaryColor: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (mode === "none") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const count = width < 640 ? 28 : 48;
    const emberPalette = [
      primaryColor || "#ef4444",
      "#f97316",
      "#fbbf24",
      "#fb7185",
    ];

    const particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r:
        mode === "embers"
          ? 1.5 + Math.random() * 2.8
          : mode === "snow"
          ? 1.8 + Math.random() * 3.2
          : 4 + Math.random() * 4.5,
      vx: (Math.random() - 0.5) * (mode === "sakura" ? 1.2 : 0.6),
      vy:
        mode === "embers"
          ? -(0.55 + Math.random() * 1.35)
          : mode === "snow"
          ? 0.55 + Math.random() * 1.15
          : 0.75 + Math.random() * 1.2,
      alpha: 0.35 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.04,
      color: emberPalette[idx % emberPalette.length],
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += 0.025;
        p.rot += p.vRot;
        p.x += p.vx + Math.sin(p.phase) * 0.45;
        p.y += p.vy;

        if (mode === "embers") {
          if (p.y < -20) {
            p.y = height + 16;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;

          const flicker = p.alpha * (0.7 + 0.3 * Math.sin(p.phase * 2));
          ctx.save();
          ctx.globalAlpha = Math.max(0.1, Math.min(1, flicker));
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (mode === "snow") {
          if (p.y > height + 20) {
            p.y = -16;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = "#e0f2fe";
          ctx.shadowBlur = 6;
          ctx.shadowColor = "rgba(186, 230, 253, 0.7)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (mode === "sakura") {
          if (p.y > height + 24) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x < -24) p.x = width + 24;
          if (p.x > width + 24) p.x = -24;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = "#f9a8d4";
          ctx.beginPath();
          ctx.moveTo(0, -p.r);
          ctx.bezierCurveTo(p.r, -p.r, p.r, p.r, 0, p.r * 1.2);
          ctx.bezierCurveTo(-p.r, p.r, -p.r, -p.r, 0, -p.r);
          ctx.fill();
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [mode, primaryColor]);

  if (mode === "none") return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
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
          <path d="M90 24 C102 14, 100 2, 88 6 C92 12, 87 17, 82 20 Z" fill="#e11d48" stroke="#fda4af" stroke-width="1" />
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
          <polygon points="24,28 22,4 44,18" fill="#1f2937" stroke="#f472b6" stroke-width="2.5" strokeLinejoin="round" />
          <polygon points="27,24 26,10 39,18" fill="#f9a8d4" />
          <polygon points="96,28 98,4 76,18" fill="#1f2937" stroke="#f472b6" stroke-width="2.5" strokeLinejoin="round" />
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

function SocialIcon({
  platform,
  url,
  size = 16,
}: {
  platform?: string;
  url?: string;
  size?: number;
}) {
  const key = `${platform ?? ""} ${url ?? ""}`.toLowerCase();

  if (key.includes("instagram") || /\big\b/.test(key)) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  if (key.includes("facebook") || /\bfb\b/.test(key)) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    );
  }

  if (key.includes("discord")) {
    return (
      <svg width={size + 1} height={size + 1} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    );
  }

  if (key.includes("tiktok")) {
    return (
      <svg width={size - 1} height={size - 1} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    );
  }

  if (key.includes("youtube") || key.includes("youtu.be")) {
    return (
      <svg width={size + 1} height={size + 1} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }

  if (key.includes("roblox")) {
    return (
      <svg width={size - 1} height={size - 1} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.926 23.998 0 18.892 5.075.002 24 5.108ZM15.348 10.09l-5.282-1.453-1.414 5.273 5.282 1.453z" />
      </svg>
    );
  }

  if (key.includes("twitter") || key.includes("x.com") || /\bx\b/.test(key)) {
    return (
      <svg width={size - 2} height={size - 2} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  if (key.includes("twitch")) {
    return (
      <svg width={size - 1} height={size - 1} viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
      </svg>
    );
  }

  return (
    <svg width={size - 1} height={size - 1} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function handleCardTiltMove(
  e: React.PointerEvent<HTMLElement>,
  enabled: boolean,
  maxDeg = 9
) {
  if (!enabled) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width;
  const py = (e.clientY - rect.top) / rect.height;
  const rotY = (px - 0.5) * maxDeg * 2;
  const rotX = (0.5 - py) * maxDeg * 2;
  el.style.setProperty("--rx", `${rotX.toFixed(2)}deg`);
  el.style.setProperty("--ry", `${rotY.toFixed(2)}deg`);
  el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
  el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  el.style.setProperty("--shine-op", "1");
}

function handleCardTiltLeave(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
  el.style.setProperty("--shine-op", "0");
}

export default function MemberDirectory({
  categories,
  members,
  gradient,
  gradColors,
  primaryColor,
  cardBg,
  cardBorderColor,
  avatarBorderColor,
  roleColor,
  mutedColor,
  showDiscordId,
  useBrandColors,
  memberColumns,
  discordInviteUrl,
  discordButtonText,
  groupUrl,
  groupButtonText,
  enable3dTilt = true,
  announcements,
  announcementText,
  ambientEffect = "embers",
}: {
  categories: any[];
  members: any[];
  gradient: string;
  gradColors?: string[];
  primaryColor: string;
  cardBg: string;
  cardBorderColor: string;
  avatarBorderColor: string;
  roleColor: string;
  mutedColor: string;
  showDiscordId: boolean;
  useBrandColors: boolean;
  memberColumns: number;
  discordInviteUrl?: string;
  discordButtonText?: string;
  groupUrl?: string;
  groupButtonText?: string;
  enable3dTilt?: boolean;
  announcements?: string[];
  announcementText?: string;
  ambientEffect?: AmbientEffectMode;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilterMode>("all");
  const [sortBy, setSortBy] = useState<"default" | "likes">("default");
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [selectedCategoryName, setSelectedCategoryName] = useState("");
  const [closing, setClosing] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [savingImg, setSavingImg] = useState(false);
  const [savedImg, setSavedImg] = useState(false);

  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const [effectMode, setEffectMode] = useState<AmbientEffectMode>(
    ambientEffect || "embers"
  );

  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [extraLikes, setExtraLikes] = useState<Record<string, number>>({});
  const [justLikedId, setJustLikedId] = useState<string | null>(null);

  const cardAudioRef = useRef<HTMLAudioElement | null>(null);
  const pausedGlobalAudiosRef = useRef<HTMLAudioElement[]>([]);
  const [isCardSongPlaying, setIsCardSongPlaying] = useState(false);
  const [cardSongBlocked, setCardSongBlocked] = useState(false);

  const deepLinkHandled = useRef(false);
  const modalBadgesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(LIKES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.likedIds) setLikedIds(parsed.likedIds);
        if (parsed?.extraLikes) setExtraLikes(parsed.extraLikes);
      }
    } catch {
      // ข้ามถ้าอ่าน storage ไม่ได้
    }
  }, []);

  const enrichedMembers = useMemo(() => {
    return members.map((m: any, idx: number) => {
      const memberKey = getMemberKey(m, idx);
      const baseLikes = Number(m?.likes) || 0;
      const totalLikes = baseLikes + (extraLikes[memberKey] || 0);
      const existingAvatar = resolveMemberAvatar(m);
      const resolvedPets = resolveMemberPets(m);

      return {
        ...m,
        _key: memberKey,
        avatarUrl: existingAvatar || m?.avatarUrl || "",
        _likes: totalLikes,
        _pets: resolvedPets,
      };
    });
  }, [members, extraLikes]);

  const { onlineCount, playingCount } = useMemo(() => {
    let online = 0;
    let playing = 0;
    for (const m of enrichedMembers) {
      if (isMemberOnline(m)) online += 1;
      if (isMemberPlayingOrListening(m)) playing += 1;
    }
    return { onlineCount: online, playingCount: playing };
  }, [enrichedMembers]);

  const topRankMap = useMemo(() => {
    const sorted = [...enrichedMembers]
      .filter((m: any) => m._likes > 0)
      .sort((a: any, b: any) => b._likes - a._likes);
    const map: Record<string, number> = {};
    sorted.slice(0, 3).forEach((m: any, idx: number) => {
      map[m._key] = idx + 1;
    });
    return map;
  }, [enrichedMembers]);

  const compareMembers = useMemo(() => {
    return compareIds
      .map((id) =>
        enrichedMembers.find((m: any) => m._key === String(id))
      )
      .filter(Boolean);
  }, [compareIds, enrichedMembers]);

  useEffect(() => {
    if (deepLinkHandled.current || typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const targetId = params.get("member");
    if (!targetId) return;
    const found = enrichedMembers.find((m: any) => m._key === targetId);
    if (found) {
      deepLinkHandled.current = true;
      const cat = categories.find((c: any) => c.id === found.categoryId);
      setSelectedMemberId(found._key);
      setSelectedCategoryName(cat?.name || "");
    }
  }, [enrichedMembers, categories]);

  const activeMember = useMemo(() => {
    if (!selectedMemberId) return null;
    return (
      enrichedMembers.find((m: any) => m._key === selectedMemberId) || null
    );
  }, [enrichedMembers, selectedMemberId]);

  useEffect(() => {
    const songUrl = (
      activeMember?.cardSongUrl ||
      activeMember?.songUrl ||
      activeMember?.musicUrl ||
      ""
    ).trim();

    if (!activeMember || !songUrl) {
      if (cardAudioRef.current) {
        cardAudioRef.current.pause();
        cardAudioRef.current.src = "";
        cardAudioRef.current = null;
      }
      setIsCardSongPlaying(false);
      setCardSongBlocked(false);

      if (pausedGlobalAudiosRef.current.length > 0) {
        pausedGlobalAudiosRef.current.forEach((el) => {
          el.play().catch(() => {});
        });
        pausedGlobalAudiosRef.current = [];
      }
      return;
    }

    if (typeof document !== "undefined") {
      const playingAudios = Array.from(
        document.querySelectorAll("audio")
      ).filter((el) => !el.paused && el !== cardAudioRef.current);
      if (playingAudios.length > 0) {
        playingAudios.forEach((el) => el.pause());
        pausedGlobalAudiosRef.current = playingAudios;
      }
    }

    const audio = new Audio(songUrl);
    audio.loop = true;
    audio.volume = 0.55;
    cardAudioRef.current = audio;

    audio
      .play()
      .then(() => {
        setIsCardSongPlaying(true);
        setCardSongBlocked(false);
      })
      .catch(() => {
        setIsCardSongPlaying(false);
        setCardSongBlocked(true);
      });

    return () => {
      audio.pause();
      audio.src = "";
      if (cardAudioRef.current === audio) {
        cardAudioRef.current = null;
      }
      setIsCardSongPlaying(false);
      if (pausedGlobalAudiosRef.current.length > 0) {
        pausedGlobalAudiosRef.current.forEach((el) => {
          el.play().catch(() => {});
        });
        pausedGlobalAudiosRef.current = [];
      }
    };
  }, [
    activeMember?._key,
    activeMember?.cardSongUrl,
    activeMember?.songUrl,
    activeMember?.musicUrl,
  ]);

  function toggleCardSong() {
    const audio = cardAudioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => {
          setIsCardSongPlaying(true);
          setCardSongBlocked(false);
        })
        .catch(() => {});
    } else {
      audio.pause();
      setIsCardSongPlaying(false);
    }
  }

  function handleToggleLike(memberKey: string, e?: React.MouseEvent) {
    if (e) e.stopPropagation();
    const id = String(memberKey);
    const alreadyLiked = Boolean(likedIds[id]);
    const nextLiked = { ...likedIds, [id]: !alreadyLiked };
    const currentExtra = extraLikes[id] || 0;
    const nextExtra = {
      ...extraLikes,
      [id]: alreadyLiked ? Math.max(0, currentExtra - 1) : currentExtra + 1,
    };

    setLikedIds(nextLiked);
    setExtraLikes(nextExtra);

    if (!alreadyLiked) {
      setJustLikedId(id);
      setTimeout(() => {
        setJustLikedId((curr) => (curr === id ? null : curr));
      }, 450);
    }

    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(
          LIKES_STORAGE_KEY,
          JSON.stringify({ likedIds: nextLiked, extraLikes: nextExtra })
        );
      } catch {
        // ข้ามถ้าเต็ม
      }
    }
  }

  function handleToggleCompare(memberKey: string, e?: React.MouseEvent) {
    if (e) e.stopPropagation();
    const id = String(memberKey);
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((item) => item !== id);
        if (next.length < 2) setShowCompareModal(false);
        return next;
      }
      if (prev.length === 0) {
        return [id];
      }
      if (prev.length === 1) {
        setShowCompareModal(true);
        return [prev[0], id];
      }
      setShowCompareModal(true);
      return [prev[0], id];
    });
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    return categories
      .filter(
        (cat: any) => selectedCategory === "all" || cat.id === selectedCategory
      )
      .map((cat: any) => {
        const catMembers = enrichedMembers
          .filter((m: any) => {
            if (m.categoryId !== cat.id) return false;
            if (statusFilter === "online" && !isMemberOnline(m)) return false;
            if (
              statusFilter === "playing" &&
              !isMemberPlayingOrListening(m)
            ) {
              return false;
            }
            if (!normalizedQuery) return true;
            const petNames = (m._pets || []).map((p: MemberPetConfig) => p.name);
            const haystack = [
              m.name,
              m.title,
              m.bio,
              m.discordId,
              m.statusText,
              m.cardTag,
              m.gameUid,
              ...petNames,
              cat.name,
            ]
              .filter(Boolean)
              .join(" ")
              .toLowerCase();
            return haystack.includes(normalizedQuery);
          })
          .sort((a: any, b: any) => {
            if (sortBy === "likes") {
              return (b._likes || 0) - (a._likes || 0);
            }
            return 0;
          });
        return { cat, members: catMembers };
      })
      .filter((sec: any) => {
        if (normalizedQuery || statusFilter !== "all") {
          return sec.members.length > 0;
        }
        return true;
      });
  }, [
    categories,
    enrichedMembers,
    selectedCategory,
    statusFilter,
    normalizedQuery,
    sortBy,
  ]);

  const totalMatched = useMemo(
    () =>
      filteredSections.reduce(
        (acc: number, sec: any) => acc + sec.members.length,
        0
      ),
    [filteredSections]
  );

  const tickerItems = useMemo(() => {
    if (Array.isArray(announcements) && announcements.length > 0) {
      return announcements.filter((t) => Boolean(t?.trim()));
    }
    if (announcementText?.trim()) {
      return announcementText
        .split(/\||\n/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
    const items: string[] = [
      `ยินดีต้อนรับสู่ทำเนียบสมาชิก · สมาชิกทั้งหมด ${members.length} คน`,
      "กดปุ่ม VS บนการ์ดสมาชิก 2 ใบเพื่อเทียบพลังและความฮอตแบบตัวต่อตัวได้เลย!",
    ];
    const topMember = [...enrichedMembers].sort(
      (a: any, b: any) => (b._likes || 0) - (a._likes || 0)
    )[0];
    if (topMember && topMember._likes > 0) {
      items.unshift(
        `🔥 อันดับ 1 ยอดหัวใจสูงสุดตอนนี้: ${topMember.name} (${topMember._likes} ♥)`
      );
    }
    return items;
  }, [
    announcements,
    announcementText,
    members.length,
    enrichedMembers,
  ]);

  function openMember(member: any, categoryName: string) {
    if (isCompareMode) {
      handleToggleCompare(member._key);
      return;
    }
    setClosing(false);
    setIsFlipped(false);
    setCopiedId(false);
    setCopiedLink(false);
    setSavedImg(false);
    setSelectedMemberId(member._key);
    setSelectedCategoryName(categoryName);
  }

  function closeMember() {
    if (!selectedMemberId || closing) return;
    setClosing(true);
    setTimeout(() => {
      setSelectedMemberId(null);
      setClosing(false);
      setIsFlipped(false);
    }, 220);
  }

  async function copyShareLink(memberKey: string) {
    if (typeof window === "undefined") return;
    const shareUrl = `${window.location.origin}${window.location.pathname}?member=${encodeURIComponent(memberKey)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  }

  async function handleSaveCardImage() {
    if (!activeMember || savingImg) return;
    setSavingImg(true);
    try {
      const capturedBadges = await captureModalBadgeImages(
        modalBadgesRef.current
      );
      await downloadMemberCardImage(activeMember, selectedCategoryName, {
        primaryColor,
        roleColor,
        avatarBorderColor,
        showDiscordId,
        useBrandColors,
        gradient,
        gradColors,
        capturedBadges,
      });
      setSavedImg(true);
      setTimeout(() => setSavedImg(false), 2400);
    } finally {
      setSavingImg(false);
    }
  }

  useEffect(() => {
    if (!selectedMemberId && !showCompareModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showCompareModal) {
          setShowCompareModal(false);
        } else {
          closeMember();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedMemberId, showCompareModal, closing]);

  const modalHasBanner = Boolean(
    activeMember?.bannerUrl?.trim() || activeMember?.bannerColor?.trim()
  );
  const modalCardBg = activeMember
    ? getSolidCardFill(activeMember, cardBg)
    : cardBg;
  const modalInnerBg = modalCardBg.includes("gradient(")
    ? modalCardBg
    : `linear-gradient(${modalCardBg}, ${modalCardBg})`;
  const modalCardBorder =
    activeMember?.cardBorderColor?.trim() || cardBorderColor;
  const modalCutout =
    activeMember?.cardColor?.trim() ||
    activeMember?.cardColor2?.trim() ||
    "#0e1016";
  const modalStatusLabel = activeMember
    ? getStatusLabel(activeMember.status, activeMember.statusText)
    : "";
  const modalStatusSize = activeMember
    ? Math.round((Number(activeMember.statusSize) || 26) * 1.25)
    : 32;
  const modalHasGlow = Boolean(activeMember?.cardGlow);
  const modalHasAnimatedBorder = Boolean(activeMember?.cardAnimatedBorder);
  const modalEffect = activeMember
    ? getEffectColors(activeMember, primaryColor)
    : { c1: primaryColor, c2: primaryColor };
  const modalTag = (activeMember?.cardTag || "").trim();
  const modalTagBg =
    (activeMember?.cardTagColor || "").trim() || primaryColor || "#ef4444";
  const modalSongUrl = (
    activeMember?.cardSongUrl ||
    activeMember?.songUrl ||
    activeMember?.musicUrl ||
    ""
  ).trim();
  const modalShareUrl =
    typeof window !== "undefined" && activeMember
      ? `${window.location.origin}${window.location.pathname}?member=${encodeURIComponent(
          activeMember._key
        )}`
      : "";

  const hasCommunityLinks = Boolean(
    discordInviteUrl?.trim() || groupUrl?.trim()
  );

  const memberA = compareMembers[0];
  const memberB = compareMembers[1];

  return (
    <>
      <AmbientParticlesCanvas mode={effectMode} primaryColor={primaryColor} />

      <style>{`
        @keyframes rlTickerScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes rlPulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(0.82); }
        }
        @keyframes rlPetClimbCycle {
          0% {
            transform: translate3d(0, 128px, 0) rotate(-14deg) scale(0.94);
          }
          14% {
            transform: translate3d(0, 96px, 0) rotate(12deg) scale(1);
          }
          28% {
            transform: translate3d(0, 64px, 0) rotate(-12deg) scale(0.95);
          }
          42% {
            transform: translate3d(0, 32px, 0) rotate(12deg) scale(1);
          }
          56% {
            transform: translate3d(0, 0px, 0) rotate(-6deg) scale(1.04);
          }
          70% {
            transform: translate3d(0, -4px, 0) rotate(5deg) scale(1.04);
          }
          84% {
            transform: translate3d(0, 0px, 0) rotate(-4deg) scale(1);
          }
          92% {
            transform: translate3d(0, 64px, 0) rotate(10deg) scale(0.96);
          }
          100% {
            transform: translate3d(0, 128px, 0) rotate(-14deg) scale(0.94);
          }
        }
        @keyframes rlPetPerchBob {
          0%, 100% { transform: translateY(0px) rotate(-3deg); }
          50% { transform: translateY(-4px) rotate(3deg); }
        }
        .rl-card-climber {
          position: absolute;
          top: -22px;
          z-index: 12;
          pointer-events: none;
        }
        .rl-card-climber.is-right {
          right: 14px;
        }
        .rl-card-climber.is-left {
          left: 14px;
        }
        .rl-card-climber.is-climbing .rl-climber-body {
          animation: rlPetClimbCycle 7.6s ease-in-out infinite;
        }
        .rl-card-climber.is-perched .rl-climber-body {
          animation: rlPetPerchBob 2.2s ease-in-out infinite;
        }
        .rl-climber-body {
          display: flex;
          flex-direction: column;
          align-items: center;
          filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.65));
        }
        .rl-climber-tag {
          margin-top: -4px;
          padding: 1px 7px;
          border-radius: 999px;
          background: rgba(10, 12, 18, 0.9);
          border: 1px solid;
          font-size: 9px;
          font-weight: 800;
          color: #ffffff;
          white-space: nowrap;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .rl-ticker-bar {
          max-width: 1120px;
          margin: 0 auto 18px;
          padding: 0 16px;
          position: relative;
          z-index: 3;
        }
        .rl-ticker-inner {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid;
          backdrop-filter: blur(8px);
          overflow: hidden;
        }
        .rl-ticker-badge {
          flex-shrink: 0;
          padding: 3px 10px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #ffffff;
        }
        .rl-ticker-viewport {
          flex: 1;
          overflow: hidden;
          mask-image: linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent);
        }
        .rl-ticker-track {
          display: inline-flex;
          white-space: nowrap;
          animation: rlTickerScroll 26s linear infinite;
        }
        .rl-ticker-inner:hover .rl-ticker-track {
          animation-play-state: paused;
        }
        .rl-ticker-item {
          font-size: 12px;
          font-weight: 600;
          color: #e2e8f0;
          padding-right: 42px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .rl-community-bar {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          max-width: 720px;
          margin: -4px auto 20px;
          padding: 0 16px;
          position: relative;
          z-index: 3;
        }
        .rl-join-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 20px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.03em;
          color: #ffffff;
          text-decoration: none;
          border: 1px solid rgba(255, 255, 255, 0.22);
          transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;
        }
        .rl-join-btn:hover {
          transform: translateY(-2px);
          filter: brightness(1.08);
        }
        .rl-filter-wrap {
          max-width: 1120px;
          margin: 0 auto 24px;
          padding: 0 16px;
          display: flex;
          flex-direction: column;
          gap: 11px;
          position: relative;
          z-index: 3;
        }
        .rl-search-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .rl-search-box {
          position: relative;
          display: flex;
          align-items: center;
          width: 100%;
          max-width: 410px;
        }
        .rl-search-input {
          width: 100%;
          padding: 11px 40px 11px 40px;
          border-radius: 999px;
          border: 1px solid;
          font-size: 14px;
          color: #ffffff;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .rl-search-input::placeholder {
          color: rgba(255, 255, 255, 0.45);
        }
        .rl-search-input:focus {
          border-color: ${primaryColor} !important;
          box-shadow: 0 0 0 3px ${primaryColor}26;
        }
        .rl-sort-btn {
          padding: 11px 15px;
          border-radius: 999px;
          border: 1px solid;
          font-size: 12px;
          font-weight: 700;
          color: #ffffff;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: transform 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;
        }
        .rl-sort-btn:hover {
          transform: translateY(-1px);
        }
        .rl-live-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .rl-status-pill {
          padding: 6px 13px;
          border-radius: 999px;
          border: 1px solid;
          font-size: 12px;
          font-weight: 700;
          color: #f8fafc;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
        }
        .rl-status-pill:hover {
          transform: translateY(-1px);
        }
        .rl-online-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 8px #22c55e;
          animation: rlPulseDot 1.8s ease-in-out infinite;
        }
        .rl-cat-pills {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .rl-cat-pill {
          padding: 7px 14px;
          border-radius: 999px;
          border: 1px solid;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.04em;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: transform 0.16s ease, opacity 0.16s ease, box-shadow 0.16s ease;
        }
        .rl-cat-pill:hover {
          transform: translateY(-1px);
        }
        .member-clickable {
          cursor: pointer;
          overflow: visible !important;
          transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease;
          -webkit-tap-highlight-color: transparent;
        }
        .member-clickable:hover {
          transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(-4px);
        }
        .member-clickable:active {
          transform: scale(0.97);
        }
        @media (hover: none), (pointer: coarse) {
          .member-clickable,
          .member-clickable:hover {
            transform: none;
          }
        }
        .member.member-vs-selected {
          outline: 2.5px solid ${primaryColor};
          outline-offset: 2px;
        }
        .rl-holo-shine {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          z-index: 4;
          opacity: var(--shine-op, 0);
          transition: opacity 0.25s ease;
          mix-blend-mode: screen;
          background: radial-gradient(
            circle 190px at var(--mx, 50%) var(--my, 50%),
            rgba(255, 255, 255, 0.22),
            rgba(125, 211, 252, 0.11) 36%,
            rgba(232, 121, 249, 0.07) 58%,
            transparent 80%
          );
        }
        .rl-corner-tag {
          position: absolute;
          top: 10px;
          left: 10px;
          z-index: 6;
          padding: 3px 9px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
          pointer-events: none;
        }
        .rl-top-right-actions {
          position: absolute;
          top: 10px;
          right: 10px;
          z-index: 7;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        @keyframes rlHeartPop {
          0% { transform: scale(1); }
          45% { transform: scale(1.36); }
          100% { transform: scale(1); }
        }
        .rl-vs-pill {
          padding: 4px 8px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(10, 12, 18, 0.72);
          backdrop-filter: blur(6px);
          color: #cbd5e1;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: transform 0.15s ease, background 0.15s ease, color 0.15s ease;
        }
        .rl-vs-pill:hover {
          transform: scale(1.07);
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.45);
        }
        .rl-vs-pill.is-picked {
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.5);
        }
        .rl-like-pill {
          padding: 4px 9px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(10, 12, 18, 0.72);
          backdrop-filter: blur(6px);
          color: #f8fafc;
          font-size: 11px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          transition: transform 0.16s ease, background 0.16s ease, border-color 0.16s ease;
        }
        .rl-like-pill:hover {
          transform: scale(1.07);
          background: rgba(244, 63, 94, 0.28);
          border-color: rgba(244, 63, 94, 0.65);
        }
        .rl-like-pill.is-liked {
          background: rgba(244, 63, 94, 0.26);
          border-color: #fb7185;
          color: #ffe4e6;
        }
        .rl-like-pill.is-pop {
          animation: rlHeartPop 0.42s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes rlEqBounce {
          0%, 100% { transform: scaleY(0.35); }
          50% { transform: scaleY(1); }
        }
        .rl-eq-bars {
          display: inline-flex;
          align-items: flex-end;
          gap: 2px;
          height: 12px;
        }
        .rl-eq-bars span {
          width: 2.5px;
          height: 12px;
          border-radius: 2px;
          background: #38bdf8;
          animation: rlEqBounce 0.75s ease-in-out infinite;
        }
        .rl-eq-bars span:nth-child(2) {
          animation-delay: 0.2s;
        }
        .rl-eq-bars span:nth-child(3) {
          animation-delay: 0.4s;
        }
        @property --rl-border-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes rlBorderAngleSpin {
          0% { --rl-border-angle: 0deg; }
          100% { --rl-border-angle: 360deg; }
        }
        @keyframes rlNeonPulse {
          0%, 100% {
            box-shadow:
              0 0 16px var(--card-glow-soft),
              0 0 32px var(--card-glow-faint),
              inset 0 0 12px var(--card-glow-faint);
          }
          50% {
            box-shadow:
              0 0 24px var(--card-glow-strong),
              0 0 46px var(--card-glow-soft),
              inset 0 0 18px var(--card-glow-soft);
          }
        }
        .member.member-has-glow {
          animation: rlNeonPulse 2.8s ease-in-out infinite;
          border-color: var(--card-effect-color) !important;
        }
        .member.member-animated-border {
          border: 2px solid transparent !important;
          background-color: transparent !important;
          background-image:
            var(--member-inner-bg, linear-gradient(var(--member-solid-bg, #0e1016), var(--member-solid-bg, #0e1016))),
            conic-gradient(
              from var(--rl-border-angle),
              transparent 0%,
              var(--card-effect-color) 18%,
              #ffffff 25%,
              var(--card-effect-color) 32%,
              transparent 50%,
              var(--card-effect-color-2) 72%,
              #ffffff 78%,
              var(--card-effect-color-2) 84%,
              transparent 100%
            ) !important;
          background-origin: border-box !important;
          background-clip: padding-box, border-box !important;
          animation: rlBorderAngleSpin 3.4s linear infinite !important;
        }
        .member.member-has-glow.member-animated-border {
          border-color: transparent !important;
          animation: rlNeonPulse 2.8s ease-in-out infinite, rlBorderAngleSpin 3.4s linear infinite !important;
        }
        .member.member-animated-border::before,
        .member.member-animated-border::after,
        .member-animated-border::before,
        .member-animated-border::after {
          content: none !important;
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
        @keyframes rlBackdropFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes rlBackdropFadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes rlCardFlyIn {
          0% {
            opacity: 0;
            transform: translate3d(0, 110px, 0) scale(0.68) rotateX(16deg) rotate(-3.5deg);
          }
          65% {
            opacity: 1;
            transform: translate3d(0, -8px, 0) scale(1.02) rotateX(0deg) rotate(0.7deg);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1) rotateX(0deg) rotate(0deg);
          }
        }
        @keyframes rlCardFlyOut {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, 80px, 0) scale(0.75);
          }
        }
        .rl-fly-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(5, 6, 11, 0.84);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 18px 14px;
          perspective: 1200px;
          overflow-y: auto;
          animation: rlBackdropFadeIn 0.24s ease forwards;
        }
        .rl-fly-overlay.is-closing {
          animation: rlBackdropFadeOut 0.22s ease forwards;
        }
        .rl-fly-card-shell {
          width: 100%;
          max-width: 382px;
          position: relative;
          perspective: 1200px;
          will-change: transform, opacity;
          animation: rlCardFlyIn 0.48s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .rl-fly-card-shell.is-closing {
          animation: rlCardFlyOut 0.22s cubic-bezier(0.4, 0, 1, 1) forwards;
        }
        .rl-fly-flip-inner {
          position: relative;
          width: 100%;
          transform-style: preserve-3d;
          -webkit-transform-style: preserve-3d;
          transition: transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .rl-fly-flip-inner.is-flipped {
          transform: rotateY(180deg);
        }
        .rl-fly-card {
          width: 100%;
          border-radius: 24px;
          border: 1.5px solid;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.78), 0 0 36px rgba(255, 255, 255, 0.06);
          position: relative;
          overflow: hidden;
          text-align: center;
          padding: 0 20px 22px;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rl-fly-card-back {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border-radius: 24px;
          border: 1.5px solid;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.78), 0 0 36px rgba(255, 255, 255, 0.06);
          overflow-y: auto;
          text-align: center;
          padding: 24px 20px 22px;
          transform: rotateY(180deg);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .rl-fly-card.rl-fly-has-glow,
        .rl-fly-card-back.rl-fly-has-glow {
          animation: rlNeonPulse 2.8s ease-in-out infinite;
          border-color: var(--card-effect-color) !important;
        }
        .rl-fly-card.rl-fly-animated-border {
          border: 2.5px solid transparent !important;
          background-color: transparent !important;
          background-image:
            var(--member-inner-bg, linear-gradient(var(--member-solid-bg, #0e1016), var(--member-solid-bg, #0e1016))),
            conic-gradient(
              from var(--rl-border-angle),
              transparent 0%,
              var(--card-effect-color) 18%,
              #ffffff 25%,
              var(--card-effect-color) 32%,
              transparent 50%,
              var(--card-effect-color-2) 72%,
              #ffffff 78%,
              var(--card-effect-color-2) 84%,
              transparent 100%
            ) !important;
          background-origin: border-box !important;
          background-clip: padding-box, border-box !important;
          animation: rlBorderAngleSpin 3.4s linear infinite !important;
        }
        .rl-fly-card.rl-fly-has-glow.rl-fly-animated-border {
          border-color: transparent !important;
          animation: rlNeonPulse 2.8s ease-in-out infinite, rlBorderAngleSpin 3.4s linear infinite !important;
        }
        .rl-fly-card.rl-fly-animated-border::before,
        .rl-fly-card.rl-fly-animated-border::after,
        .rl-fly-animated-border::before,
        .rl-fly-animated-border::after {
          content: none !important;
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
        .rl-fly-close-x {
          position: absolute !important;
          top: 12px;
          right: 12px;
          z-index: 25 !important;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: rgba(10, 12, 18, 0.78);
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          backdrop-filter: blur(6px);
          transition: transform 0.16s ease, background 0.16s ease;
        }
        .rl-fly-close-x:hover {
          background: rgba(239, 68, 68, 0.85);
          transform: scale(1.08);
        }
        .rl-modal-actions {
          display: flex;
          justify-content: center;
          gap: 7px;
          flex-wrap: wrap;
          margin-top: 14px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .rl-action-chip {
          padding: 7px 12px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          font-size: 11.5px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          transition: transform 0.15s ease, background 0.15s ease;
        }
        .rl-action-chip:hover {
          background: rgba(255, 255, 255, 0.16);
          transform: translateY(-1px);
        }
        .rl-fly-close-btn {
          margin-top: 12px;
          padding: 9px 22px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: rgba(18, 20, 29, 0.9);
          color: #ffffff;
          font-size: 12.5px;
          font-weight: 600;
          letter-spacing: 0.03em;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
          transition: transform 0.16s ease, background 0.16s ease;
        }
        .rl-fly-close-btn:hover {
          background: rgba(255, 255, 255, 0.14);
          transform: translateY(-1px);
        }
        .rl-vs-dock {
          position: fixed;
          left: 50%;
          bottom: 58px;
          transform: translateX(-50%);
          z-index: 45;
          width: calc(100% - 24px);
          max-width: 520px;
          padding: 10px 14px;
          border-radius: 999px;
          background: rgba(11, 13, 21, 0.92);
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(12px);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.68);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .rl-vs-slot {
          display: flex;
          align-items: center;
          gap: 7px;
          min-width: 0;
          flex: 1;
        }
        .rl-vs-modal-box {
          width: 100%;
          max-width: 720px;
          border-radius: 24px;
          border: 1.5px solid rgba(255, 255, 255, 0.18);
          background: #0c0e15;
          box-shadow: 0 32px 80px rgba(0, 0, 0, 0.85);
          padding: 18px 16px 20px;
          position: relative;
          animation: rlCardFlyIn 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .rl-vs-duel-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
          gap: 10px;
          align-items: stretch;
        }
        .rl-vs-fighter {
          border-radius: 18px;
          border: 1.5px solid;
          padding: 0 12px 14px;
          text-align: center;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .rl-vs-stat-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 108px minmax(0, 1fr);
          gap: 8px;
          align-items: center;
          padding: 8px 10px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 12px;
        }
        .rl-effect-switcher {
          position: fixed;
          right: 14px;
          bottom: 14px;
          z-index: 40;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 5px;
          border-radius: 999px;
          background: rgba(12, 14, 22, 0.84);
          border: 1px solid rgba(255, 255, 255, 0.16);
          backdrop-filter: blur(10px);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5);
        }
        .rl-effect-opt {
          padding: 5px 9px;
          border-radius: 999px;
          border: none;
          background: transparent;
          color: rgba(255, 255, 255, 0.72);
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .rl-effect-opt.is-active {
          color: #ffffff;
        }
      `}</style>

      {tickerItems.length > 0 ? (
        <div className="rl-ticker-bar">
          <div
            className="rl-ticker-inner"
            style={{
              background: cardBg,
              borderColor: cardBorderColor,
            }}
          >
            <span
              className="rl-ticker-badge"
              style={{ background: gradient }}
            >
              ประกาศ
            </span>
            <div className="rl-ticker-viewport">
              <div className="rl-ticker-track">
                {[...tickerItems, ...tickerItems].map((msg, idx) => (
                  <span className="rl-ticker-item" key={idx}>
                    <span>✦</span>
                    <span>{msg}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {hasCommunityLinks ? (
        <div className="rl-community-bar">
          {discordInviteUrl?.trim() ? (
            <a
              href={discordInviteUrl.trim()}
              target="_blank"
              rel="noreferrer"
              className="rl-join-btn"
              style={{
                background: "#5865F2",
                boxShadow: "0 8px 24px rgba(88, 101, 242, 0.42)",
              }}
            >
              <SocialIcon platform="discord" size={17} />
              <span>{discordButtonText?.trim() || "เข้าร่วม Discord"}</span>
            </a>
          ) : null}

          {groupUrl?.trim() ? (
            <a
              href={groupUrl.trim()}
              target="_blank"
              rel="noreferrer"
              className="rl-join-btn"
              style={{
                background: gradient,
                boxShadow: `0 8px 24px ${primaryColor}38`,
              }}
            >
              <SocialIcon
                platform={
                  groupUrl.toLowerCase().includes("roblox")
                    ? "roblox"
                    : "website"
                }
                url={groupUrl}
                size={16}
              />
              <span>{groupButtonText?.trim() || "เข้ากลุ่มของเรา"}</span>
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="rl-filter-wrap">
        <div className="rl-search-row">
          <div className="rl-search-box">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke={mutedColor}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                position: "absolute",
                left: 15,
                pointerEvents: "none",
              }}
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="rl-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อสมาชิก, ตำแหน่ง, สัตว์เลี้ยง หรือ Discord ID..."
              style={{
                background: cardBg,
                borderColor: cardBorderColor,
              }}
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="ล้างคำค้นหา"
                style={{
                  position: "absolute",
                  right: 10,
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  border: "none",
                  background: "rgba(255,255,255,0.12)",
                  color: "#fff",
                  fontSize: 12,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ✕
              </button>
            ) : null}
          </div>

          <button
            type="button"
            className="rl-sort-btn"
            onClick={() =>
              setSortBy((prev) => (prev === "default" ? "likes" : "default"))
            }
            style={{
              background: sortBy === "likes" ? gradient : cardBg,
              borderColor:
                sortBy === "likes"
                  ? "rgba(255,255,255,0.35)"
                  : cardBorderColor,
              boxShadow:
                sortBy === "likes" ? `0 6px 18px ${primaryColor}33` : "none",
            }}
          >
            <span>
              {sortBy === "likes" ? "🔥 เรียงตามยอดหัวใจ" : "⇅ เรียงตามปกติ"}
            </span>
          </button>

          <button
            type="button"
            className="rl-sort-btn"
            onClick={() => {
              if (compareIds.length === 2) {
                setShowCompareModal(true);
              } else {
                setIsCompareMode((prev) => !prev);
              }
            }}
            style={{
              background:
                isCompareMode || compareIds.length > 0 ? gradient : cardBg,
              borderColor:
                isCompareMode || compareIds.length > 0
                  ? "rgba(255,255,255,0.4)"
                  : cardBorderColor,
              boxShadow:
                isCompareMode || compareIds.length > 0
                  ? `0 6px 18px ${primaryColor}33`
                  : "none",
            }}
          >
            <span>
              ⚔️ เทียบการ์ด
              {compareIds.length > 0 ? ` (${compareIds.length}/2)` : ""}
            </span>
          </button>
        </div>

        <div className="rl-live-bar">
          <button
            type="button"
            className="rl-status-pill"
            onClick={() => setStatusFilter("all")}
            style={{
              background: statusFilter === "all" ? gradient : cardBg,
              borderColor:
                statusFilter === "all"
                  ? "rgba(255,255,255,0.35)"
                  : cardBorderColor,
            }}
          >
            <span>สมาชิกทั้งหมด ({members.length})</span>
          </button>

          <button
            type="button"
            className="rl-status-pill"
            onClick={() =>
              setStatusFilter((prev) => (prev === "online" ? "all" : "online"))
            }
            style={{
              background:
                statusFilter === "online"
                  ? "rgba(34, 197, 94, 0.24)"
                  : cardBg,
              borderColor:
                statusFilter === "online" ? "#22c55e" : cardBorderColor,
            }}
          >
            <span className="rl-online-dot" />
            <span>
              ออนไลน์ {onlineCount} / {members.length} คน
            </span>
          </button>

          <button
            type="button"
            className="rl-status-pill"
            onClick={() =>
              setStatusFilter((prev) =>
                prev === "playing" ? "all" : "playing"
              )
            }
            style={{
              background:
                statusFilter === "playing"
                  ? "rgba(56, 189, 248, 0.24)"
                  : cardBg,
              borderColor:
                statusFilter === "playing" ? "#38bdf8" : cardBorderColor,
            }}
          >
            <span>🎮 กำลังสตรีม / VR ({playingCount})</span>
          </button>
        </div>

        {categories.length > 1 ? (
          <div className="rl-cat-pills">
            <button
              type="button"
              className="rl-cat-pill"
              onClick={() => setSelectedCategory("all")}
              style={{
                background: selectedCategory === "all" ? gradient : cardBg,
                borderColor:
                  selectedCategory === "all"
                    ? "rgba(255,255,255,0.35)"
                    : cardBorderColor,
                color: "#ffffff",
                boxShadow:
                  selectedCategory === "all"
                    ? `0 6px 18px ${primaryColor}33`
                    : "none",
              }}
            >
              <span>ทุกหมวดหมู่</span>
              <span
                style={{
                  fontSize: 10,
                  padding: "1px 7px",
                  borderRadius: 999,
                  background: "rgba(0,0,0,0.32)",
                }}
              >
                {members.length}
              </span>
            </button>

            {categories.map((cat: any) => {
              const count = members.filter(
                (m: any) => m.categoryId === cat.id
              ).length;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className="rl-cat-pill"
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    background: isActive ? gradient : cardBg,
                    borderColor: isActive
                      ? "rgba(255,255,255,0.35)"
                      : cardBorderColor,
                    color: "#ffffff",
                    boxShadow: isActive
                      ? `0 6px 18px ${primaryColor}33`
                      : "none",
                  }}
                >
                  <span>{cat.name}</span>
                  <span
                    style={{
                      fontSize: 10,
                      padding: "1px 7px",
                      borderRadius: 999,
                      background: "rgba(0,0,0,0.32)",
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {totalMatched === 0 &&
      (normalizedQuery ||
        selectedCategory !== "all" ||
        statusFilter !== "all") ? (
        <div
          style={{
            maxWidth: 460,
            margin: "24px auto 48px",
            padding: "28px 20px",
            borderRadius: 18,
            background: cardBg,
            border: `1px solid ${cardBorderColor}`,
            textAlign: "center",
            position: "relative",
            zIndex: 3,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>
            ไม่พบสมาชิกตามตัวกรองที่เลือก
          </div>
          <div style={{ fontSize: 13, color: mutedColor, marginBottom: 14 }}>
            ลองล้างตัวกรองสถานะหรือค้นหาด้วยคำอื่น
          </div>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
              setStatusFilter("all");
            }}
            style={{
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.22)",
              background: gradient,
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            แสดงสมาชิกทั้งหมด
          </button>
        </div>
      ) : null}

      <div className="sections" style={{ position: "relative", zIndex: 2 }}>
        {filteredSections.map(({ cat, members: catMembers }: any) => (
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
                  Math.max(1, Number(memberColumns) || 3)
                ),
              }}
            >
              {catMembers.map((m: any) => {
                const hasBanner = Boolean(
                  m.bannerUrl?.trim() || m.bannerColor?.trim()
                );
                const memberCardBg = getMemberCardBackground(m, cardBg);
                const memberSolidBg = getSolidCardFill(m, cardBg);
                const memberInnerBg = memberSolidBg.includes("gradient(")
                  ? memberSolidBg
                  : `linear-gradient(${memberSolidBg}, ${memberSolidBg})`;
                const memberCardBorder =
                  m.cardBorderColor?.trim() || cardBorderColor;
                const memberCutout =
                  m.cardColor?.trim() || m.cardColor2?.trim() || "#0e1016";
                const statusSize = Number(m.statusSize) || 26;
                const hasGlow = Boolean(m.cardGlow);
                const hasAnimatedBorder = Boolean(m.cardAnimatedBorder);
                const eff = getEffectColors(m, primaryColor);
                const cornerTag = (m.cardTag || "").trim();
                const cornerTagBg =
                  (m.cardTagColor || "").trim() || primaryColor || "#ef4444";
                const rank = topRankMap[m._key];
                const isLiked = Boolean(likedIds[m._key]);
                const isPop = justLikedId === m._key;
                const vsIndex = compareIds.indexOf(m._key);
                const isPickedVs = vsIndex !== -1;
                const leadPet: MemberPetConfig | undefined = m._pets?.[0];

                return (
                  <article
                    className={`member member-clickable${
                      hasGlow ? " member-has-glow" : ""
                    }${hasAnimatedBorder ? " member-animated-border" : ""}${
                      isPickedVs ? " member-vs-selected" : ""
                    }`}
                    key={m._key}
                    role="button"
                    tabIndex={0}
                    aria-label={`ดูการ์ดของ ${m.name}`}
                    onPointerMove={(e) =>
                      handleCardTiltMove(e, enable3dTilt, 8)
                    }
                    onPointerLeave={handleCardTiltLeave}
                    onClick={() => openMember(m, cat.name)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openMember(m, cat.name);
                      }
                    }}
                    style={{
                      ["--member-card-bg" as any]: memberCardBg,
                      ["--member-solid-bg" as any]: memberSolidBg,
                      ["--member-inner-bg" as any]: memberInnerBg,
                      ["--member-card-border" as any]: memberCardBorder,
                      ["--card-effect-color" as any]: eff.c1,
                      ["--card-effect-color-2" as any]: eff.c2,
                      ["--card-glow-strong" as any]: `${eff.c1}aa`,
                      ["--card-glow-soft" as any]: `${eff.c1}66`,
                      ["--card-glow-faint" as any]: `${eff.c1}2b`,
                    }}
                  >
                    {enable3dTilt ? <div className="rl-holo-shine" /> : null}

                    {leadPet ? (
                      <CardClimbingPet
                        pet={leadPet}
                        primaryColor={primaryColor}
                      />
                    ) : null}

                    {cornerTag ? (
                      <span
                        className="rl-corner-tag"
                        style={{
                          background: cornerTagBg,
                          color: getContrastText(cornerTagBg),
                        }}
                      >
                        {rank === 1 ? `👑 #1 · ${cornerTag}` : cornerTag}
                      </span>
                    ) : rank ? (
                      <span
                        className="rl-corner-tag"
                        style={{
                          background:
                            rank === 1
                              ? "linear-gradient(135deg,#fbbf24,#f59e0b)"
                              : rank === 2
                              ? "linear-gradient(135deg,#e2e8f0,#94a3b8)"
                              : "linear-gradient(135deg,#f97316,#b45309)",
                          color: "#090a0f",
                        }}
                      >
                        {rank === 1 ? "👑 #1 HOT" : `#${rank} HOT`}
                      </span>
                    ) : null}

                    <div className="rl-top-right-actions">
                      <button
                        type="button"
                        className={`rl-vs-pill${
                          isPickedVs ? " is-picked" : ""
                        }`}
                        onClick={(e) => handleToggleCompare(m._key, e)}
                        title="เลือกการ์ดนี้เพื่อเปรียบเทียบ VS"
                        style={{
                          background: isPickedVs ? gradient : undefined,
                        }}
                      >
                        {isPickedVs ? `VS #${vsIndex + 1}` : "VS"}
                      </button>

                      <button
                        type="button"
                        className={`rl-like-pill${isLiked ? " is-liked" : ""}${
                          isPop ? " is-pop" : ""
                        }`}
                        onClick={(e) => handleToggleLike(m._key, e)}
                        aria-label={`กดหัวใจให้ ${m.name}`}
                        title="กดหัวใจให้สมาชิก"
                      >
                        <span
                          style={{ color: isLiked ? "#fb7185" : "#f43f5e" }}
                        >
                          {isLiked ? "♥" : "♡"}
                        </span>
                        <span>{m._likes || 0}</span>
                      </button>
                    </div>

                    {hasBanner ? (
                      <div
                        style={{
                          width: "calc(100% + 36px)",
                          marginLeft: -18,
                          marginRight: -18,
                          height: 92,
                          borderTopLeftRadius: "inherit",
                          borderTopRightRadius: "inherit",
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
                            referrerPolicy="no-referrer"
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
                        margin: hasBanner
                          ? "-46px auto 12px"
                          : "26px auto 12px",
                        zIndex: 3,
                      }}
                    >
                      <MemberAvatarImage
                        member={m}
                        gradient={gradient}
                        className="avatar"
                        fontSize={36}
                        style={{
                          width: "100%",
                          height: "100%",
                          margin: 0,
                          display: "block",
                          borderRadius: "50%",
                          objectFit: "cover",
                          background: memberCutout,
                        }}
                      />
                      {m.avatarDecorationUrl ? (
                        <img
                          src={m.avatarDecorationUrl}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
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
                        size={statusSize}
                      />
                    </div>
                    <h3 style={nameStyle(m, gradient)}>{m.name}</h3>
                    <MemberBadges badges={m.badges} />
                    <div className="role">{m.title || cat.name}</div>

                    {showDiscordId && m.discordId ? (
                      <div
                        style={{
                          fontSize: 10,
                          color: mutedColor,
                          marginTop: 5,
                        }}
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
                            onClick={(e) => e.stopPropagation()}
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

      {isCompareMode || compareIds.length > 0 ? (
        <div className="rl-vs-dock">
          <div className="rl-vs-slot">
            {memberA ? (
              <>
                <MemberAvatarImage
                  member={memberA}
                  gradient={gradient}
                  fontSize={13}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: `1.5px solid ${primaryColor}`,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#fff",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {memberA.name}
                </span>
              </>
            ) : (
              <span style={{ fontSize: 11.5, color: mutedColor }}>
                เลือกการ์ดใบที่ 1
              </span>
            )}
          </div>

          <span
            style={{
              fontSize: 11,
              fontWeight: 900,
              padding: "3px 8px",
              borderRadius: 999,
              background: gradient,
              color: "#fff",
              flexShrink: 0,
            }}
          >
            VS
          </span>

          <div className="rl-vs-slot" style={{ justifyContent: "flex-end" }}>
            {memberB ? (
              <>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#fff",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {memberB.name}
                </span>
                <MemberAvatarImage
                  member={memberB}
                  gradient={gradient}
                  fontSize={13}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: `1.5px solid ${primaryColor}`,
                    flexShrink: 0,
                  }}
                />
              </>
            ) : (
              <span style={{ fontSize: 11.5, color: mutedColor }}>
                เลือกใบที่ 2
              </span>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            {compareMembers.length === 2 ? (
              <button
                type="button"
                onClick={() => setShowCompareModal(true)}
                style={{
                  padding: "6px 12px",
                  borderRadius: 999,
                  border: "none",
                  background: gradient,
                  color: "#fff",
                  fontSize: 11.5,
                  fontWeight: 800,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                เทียบเลย
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => {
                setCompareIds([]);
                setIsCompareMode(false);
                setShowCompareModal(false);
              }}
              aria-label="ปิดโหมดเทียบการ์ด"
              style={{
                width: 26,
                height: 26,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.08)",
                color: "#fff",
                fontSize: 11,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✕
            </button>
          </div>
        </div>
      ) : null}

      <div className="rl-effect-switcher" aria-label="เลือกเอฟเฟกต์ฉากหลัง">
        {(
          [
            { id: "embers", label: "🔥 ไฟ" },
            { id: "snow", label: "❄️ หิมะ" },
            { id: "sakura", label: "🌸 ซากุระ" },
            { id: "none", label: "ปิด" },
          ] as { id: AmbientEffectMode; label: string }[]
        ).map((item) => {
          const active = effectMode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`rl-effect-opt${active ? " is-active" : ""}`}
              onClick={() => setEffectMode(item.id)}
              style={{
                background: active ? gradient : "transparent",
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {showCompareModal && memberA && memberB ? (
        <div
          className="rl-fly-overlay"
          onClick={() => setShowCompareModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="เปรียบเทียบการ์ดสมาชิก"
        >
          <div
            className="rl-vs-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="rl-fly-close-x"
              onClick={() => setShowCompareModal(false)}
              aria-label="ปิดหน้าต่างเทียบการ์ด"
            >
              ✕
            </button>

            <div
              style={{
                textAlign: "center",
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 14,
                backgroundImage: gradient,
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              ⚔️ CARD VS COMPARISON
            </div>

            <div className="rl-vs-duel-grid">
              {[memberA, memberB].map((fighter: any, sideIdx: number) => {
                const fBg = getSolidCardFill(fighter, cardBg);
                const fBorder =
                  fighter.cardBorderColor?.trim() || cardBorderColor;
                const fCat =
                  categories.find((c: any) => c.id === fighter.categoryId)
                    ?.name || "";
                const fHasBanner = Boolean(
                  fighter.bannerUrl?.trim() || fighter.bannerColor?.trim()
                );
                const fLiked = Boolean(likedIds[fighter._key]);

                return (
                  <React.Fragment key={fighter._key}>
                    {sideIdx === 1 ? (
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 8,
                        }}
                      >
                        <div
                          style={{
                            width: 38,
                            height: 38,
                            borderRadius: "50%",
                            background: gradient,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 13,
                            fontWeight: 900,
                            color: "#fff",
                            boxShadow: `0 0 20px ${primaryColor}66`,
                          }}
                        >
                          VS
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setCompareIds((prev) =>
                              prev.length === 2 ? [prev[1], prev[0]] : prev
                            )
                          }
                          title="สลับฝั่งซ้าย-ขวา"
                          style={{
                            padding: "4px 8px",
                            borderRadius: 999,
                            border: "1px solid rgba(255,255,255,0.18)",
                            background: "rgba(255,255,255,0.08)",
                            color: "#e2e8f0",
                            fontSize: 11,
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          ⇄
                        </button>
                      </div>
                    ) : null}

                    <div
                      className="rl-vs-fighter"
                      style={{
                        background: fBg,
                        borderColor: fBorder,
                      }}
                    >
                      <div>
                        {fHasBanner ? (
                          <div
                            style={{
                              width: "calc(100% + 24px)",
                              marginLeft: -12,
                              marginRight: -12,
                              height: 64,
                              background:
                                fighter.bannerColor?.trim() ||
                                "linear-gradient(120deg, #1e293b, #0f172a)",
                              overflow: "hidden",
                            }}
                          >
                            {fighter.bannerUrl?.trim() ? (
                              <img
                                src={fighter.bannerUrl.trim()}
                                alt=""
                                referrerPolicy="no-referrer"
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                }}
                              />
                            ) : null}
                          </div>
                        ) : null}

                        <div
                          style={{
                            position: "relative",
                            width: 72,
                            height: 72,
                            zIndex: 3,
                            margin: fHasBanner
                              ? "-36px auto 8px"
                              : "14px auto 8px",
                          }}
                        >
                          <MemberAvatarImage
                            member={fighter}
                            gradient={gradient}
                            fontSize={28}
                            style={{
                              width: "100%",
                              height: "100%",
                              borderRadius: "50%",
                              objectFit: "cover",
                              display: "block",
                              background: fBg,
                              border: `2px solid ${avatarBorderColor}`,
                            }}
                          />
                          {fighter.avatarDecorationUrl ? (
                            <img
                              src={fighter.avatarDecorationUrl}
                              alt=""
                              referrerPolicy="no-referrer"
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
                          ) : fighter.avatarDecorationPreset &&
                            fighter.avatarDecorationPreset !== "none" ? (
                            <div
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
                                preset={fighter.avatarDecorationPreset}
                              />
                            </div>
                          ) : null}
                          <MemberStatusBadge
                            status={fighter.status}
                            statusText={fighter.statusText}
                            statusIconUrl={fighter.statusIconUrl}
                            statusColor={fighter.statusColor}
                            cutoutColor={fBg}
                            size={20}
                          />
                        </div>

                        <div
                          style={{
                            fontSize: 16,
                            fontWeight: 800,
                            lineHeight: 1.2,
                            marginBottom: 4,
                            ...nameStyle(fighter, gradient),
                          }}
                        >
                          {fighter.name}
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            marginBottom: 4,
                          }}
                        >
                          <MemberBadges badges={fighter.badges} size={17} />
                        </div>

                        <div
                          style={{
                            fontSize: 11.5,
                            fontWeight: 700,
                            color: roleColor || primaryColor,
                          }}
                        >
                          {fighter.title || fCat}
                        </div>
                      </div>

                      <div
                        style={{
                          marginTop: 10,
                          display: "flex",
                          justifyContent: "center",
                          gap: 6,
                          flexWrap: "wrap",
                        }}
                      >
                        <button
                          type="button"
                          className="rl-action-chip"
                          onClick={() => handleToggleLike(fighter._key)}
                          style={{
                            borderColor: fLiked
                              ? "#fb7185"
                              : "rgba(255,255,255,0.2)",
                            background: fLiked
                              ? "rgba(244,63,94,0.25)"
                              : "rgba(255,255,255,0.08)",
                          }}
                        >
                          <span style={{ color: "#fb7185" }}>
                            {fLiked ? "♥" : "♡"}
                          </span>
                          <span>{fighter._likes || 0}</span>
                        </button>

                        <button
                          type="button"
                          className="rl-action-chip"
                          onClick={() => {
                            setShowCompareModal(false);
                            setSelectedMemberId(fighter._key);
                            setSelectedCategoryName(fCat);
                          }}
                        >
                          <span>เปิดการ์ด</span>
                        </button>
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 7,
                marginTop: 14,
              }}
            >
              <div className="rl-vs-stat-row">
                <div
                  style={{
                    textAlign: "left",
                    fontWeight: 800,
                    color:
                      (memberA._likes || 0) >= (memberB._likes || 0) &&
                      (memberA._likes || 0) > 0
                        ? "#fbbf24"
                        : "#f8fafc",
                  }}
                >
                  ♥ {memberA._likes || 0}{" "}
                  {(memberA._likes || 0) > (memberB._likes || 0) ? "👑" : ""}
                </div>
                <div
                  style={{
                    textAlign: "center",
                    fontSize: 11,
                    color: mutedColor,
                    fontWeight: 700,
                  }}
                >
                  ยอดหัวใจ
                </div>
                <div
                  style={{
                    textAlign: "right",
                    fontWeight: 800,
                    color:
                      (memberB._likes || 0) >= (memberA._likes || 0) &&
                      (memberB._likes || 0) > 0
                        ? "#fbbf24"
                        : "#f8fafc",
                  }}
                >
                  {(memberB._likes || 0) > (memberA._likes || 0) ? "👑 " : ""}♥{" "}
                  {memberB._likes || 0}
                </div>
              </div>

              <div className="rl-vs-stat-row">
                <div style={{ textAlign: "left", color: "#e2e8f0" }}>
                  {memberA._pets?.[0]?.name || "ไม่มี"}
                </div>
                <div
                  style={{
                    textAlign: "center",
                    fontSize: 11,
                    color: mutedColor,
                    fontWeight: 700,
                  }}
                >
                  สัตว์เลี้ยงคู่ใจ
                </div>
                <div style={{ textAlign: "right", color: "#e2e8f0" }}>
                  {memberB._pets?.[0]?.name || "ไม่มี"}
                </div>
              </div>

              <div className="rl-vs-stat-row">
                <div style={{ textAlign: "left", fontWeight: 700 }}>
                  {Array.isArray(memberA.badges) ? memberA.badges.length : 0}{" "}
                  ตรา
                </div>
                <div
                  style={{
                    textAlign: "center",
                    fontSize: 11,
                    color: mutedColor,
                    fontWeight: 700,
                  }}
                >
                  ตราประดับ
                </div>
                <div style={{ textAlign: "right", fontWeight: 700 }}>
                  {Array.isArray(memberB.badges) ? memberB.badges.length : 0}{" "}
                  ตรา
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 8,
                marginTop: 14,
              }}
            >
              <button
                type="button"
                className="rl-action-chip"
                onClick={() => {
                  setCompareIds([]);
                  setIsCompareMode(false);
                  setShowCompareModal(false);
                }}
              >
                ล้างคู่เทียบ
              </button>
              <button
                type="button"
                className="rl-action-chip"
                onClick={() => setShowCompareModal(false)}
                style={{
                  background: gradient,
                  borderColor: "rgba(255,255,255,0.28)",
                }}
              >
                ปิดหน้าต่างเทียบ
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {activeMember && (
        <div
          className={`rl-fly-overlay ${closing ? "is-closing" : ""}`}
          onClick={closeMember}
          role="dialog"
          aria-modal="true"
          aria-label={`ข้อมูลสมาชิก ${activeMember.name}`}
        >
          <div
            className={`rl-fly-card-shell ${closing ? "is-closing" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`rl-fly-flip-inner${isFlipped ? " is-flipped" : ""}`}
            >
              <div
                className={`rl-fly-card${
                  modalHasGlow ? " rl-fly-has-glow" : ""
                }${modalHasAnimatedBorder ? " rl-fly-animated-border" : ""}`}
                onPointerMove={(e) =>
                  handleCardTiltMove(e, enable3dTilt && !isFlipped, 6)
                }
                onPointerLeave={handleCardTiltLeave}
                style={{
                  background: modalCardBg,
                  borderColor: modalCardBorder,
                  pointerEvents: isFlipped ? "none" : "auto",
                  ["--member-solid-bg" as any]: modalCardBg,
                  ["--member-inner-bg" as any]: modalInnerBg,
                  ["--card-effect-color" as any]: modalEffect.c1,
                  ["--card-effect-color-2" as any]: modalEffect.c2,
                  ["--card-glow-strong" as any]: `${modalEffect.c1}aa`,
                  ["--card-glow-soft" as any]: `${modalEffect.c1}66`,
                  ["--card-glow-faint" as any]: `${modalEffect.c1}2b`,
                }}
              >
                {enable3dTilt ? <div className="rl-holo-shine" /> : null}

                {modalTag ? (
                  <span
                    className="rl-corner-tag"
                    style={{
                      top: 14,
                      left: 14,
                      fontSize: 11,
                      padding: "4px 11px",
                      background: modalTagBg,
                      color: getContrastText(modalTagBg),
                    }}
                  >
                    {modalTag}
                  </span>
                ) : null}

                <button
                  type="button"
                  className="rl-fly-close-x"
                  onClick={closeMember}
                  aria-label="ปิดหน้าต่าง"
                  title="ปิดหน้าต่าง"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>

                {modalHasBanner ? (
                  <div
                    style={{
                      width: "calc(100% + 40px)",
                      marginLeft: -20,
                      marginRight: -20,
                      height: 118,
                      background:
                        activeMember.bannerColor?.trim() ||
                        "linear-gradient(120deg, #1e293b, #0f172a)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {activeMember.bannerUrl?.trim() ? (
                      <img
                        src={activeMember.bannerUrl.trim()}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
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
                    width: 110,
                    height: 110,
                    margin: modalHasBanner
                      ? "-55px auto 12px"
                      : "26px auto 12px",
                    zIndex: 3,
                  }}
                >
                  <MemberAvatarImage
                    member={activeMember}
                    gradient={gradient}
                    fontSize={44}
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      objectFit: "cover",
                      display: "block",
                      background: modalCutout,
                      border: `2.5px solid ${avatarBorderColor}`,
                    }}
                  />
                  {activeMember.avatarDecorationUrl ? (
                    <img
                      src={activeMember.avatarDecorationUrl}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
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
                  ) : activeMember.avatarDecorationPreset &&
                    activeMember.avatarDecorationPreset !== "none" ? (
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
                        preset={activeMember.avatarDecorationPreset}
                      />
                    </div>
                  ) : null}
                  <MemberStatusBadge
                    status={activeMember.status}
                    statusText={activeMember.statusText}
                    statusIconUrl={activeMember.statusIconUrl}
                    statusColor={activeMember.statusColor}
                    cutoutColor={modalCutout}
                    size={modalStatusSize}
                  />
                </div>

                <h2
                  style={{
                    margin: "0 0 6px",
                    fontSize: 23,
                    fontWeight: 800,
                    lineHeight: 1.2,
                    ...nameStyle(activeMember, gradient),
                  }}
                >
                  {activeMember.name}
                </h2>

                <div
                  ref={modalBadgesRef}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: 6,
                  }}
                >
                  <MemberBadges badges={activeMember.badges} size={22} />
                </div>

                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: roleColor || primaryColor,
                    letterSpacing: "0.06em",
                    marginBottom: 10,
                  }}
                >
                  {activeMember.title || selectedCategoryName}
                </div>

                <MemberPetShowcase
                  pets={activeMember._pets}
                  gradient={gradient}
                  primaryColor={primaryColor}
                />

                {activeMember.status &&
                activeMember.status !== "none" &&
                modalStatusLabel ? (
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      padding: "5px 13px",
                      borderRadius: 999,
                      background: "rgba(0, 0, 0, 0.38)",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      fontSize: 12,
                      color: "#f1f5f9",
                      marginBottom: 10,
                      maxWidth: "100%",
                    }}
                  >
                    <StatusIcon
                      status={activeMember.status}
                      statusIconUrl={activeMember.statusIconUrl}
                      statusColor={activeMember.statusColor}
                      cutoutColor="#0c0e14"
                      size={16}
                    />
                    <span
                      style={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {modalStatusLabel}
                    </span>
                  </div>
                ) : null}

                {modalSongUrl ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      padding: "8px 12px",
                      borderRadius: 14,
                      background: "rgba(56, 189, 248, 0.12)",
                      border: "1px solid rgba(56, 189, 248, 0.32)",
                      marginBottom: 10,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        minWidth: 0,
                      }}
                    >
                      {isCardSongPlaying ? (
                        <div className="rl-eq-bars" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                      ) : (
                        <span style={{ fontSize: 14 }}>🎧</span>
                      )}
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: "#e0f2fe",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {activeMember.cardSongTitle?.trim() ||
                          "เพลงประจำตัวการ์ด"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={toggleCardSong}
                      style={{
                        padding: "4px 11px",
                        borderRadius: 999,
                        border: "1px solid rgba(255,255,255,0.25)",
                        background: gradient,
                        color: "#fff",
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: "pointer",
                        flexShrink: 0,
                      }}
                    >
                      {isCardSongPlaying
                        ? "⏸ หยุด"
                        : cardSongBlocked
                        ? "▶ กดเล่นเพลง"
                        : "▶ เล่นเพลง"}
                    </button>
                  </div>
                ) : null}

                {activeMember.bio?.trim() ? (
                  <div
                    style={{
                      margin: "0 auto 12px",
                      padding: "10px 13px",
                      borderRadius: 14,
                      background: "rgba(0, 0, 0, 0.34)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      fontSize: 13,
                      lineHeight: 1.5,
                      color: "#e2e8f0",
                      whiteSpace: "pre-line",
                      wordBreak: "break-word",
                    }}
                  >
                    {activeMember.bio.trim()}
                  </div>
                ) : null}

                {showDiscordId && activeMember.discordId ? (
                  <div style={{ marginBottom: 12 }}>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(activeMember.discordId);
                        setCopiedId(true);
                        setTimeout(() => setCopiedId(false), 1800);
                      }}
                      style={{
                        padding: "5px 12px",
                        borderRadius: 8,
                        border: "1px solid rgba(255,255,255,0.14)",
                        background: "rgba(255,255,255,0.06)",
                        color: mutedColor,
                        fontSize: 11,
                        fontFamily: "monospace",
                        cursor: "pointer",
                      }}
                    >
                      ID: {activeMember.discordId} ·{" "}
                      <b style={{ color: "#fff" }}>
                        {copiedId ? "คัดลอกแล้ว ✓" : "คัดลอก"}
                      </b>
                    </button>
                  </div>
                ) : null}

                {(activeMember.socials ?? []).filter(
                  (s: any) => s.enabled !== false && s.url?.trim()
                ).length > 0 ? (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: 10,
                      flexWrap: "wrap",
                      marginTop: 4,
                    }}
                  >
                    {(activeMember.socials ?? [])
                      .filter((s: any) => s.enabled !== false && s.url?.trim())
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
                            border: "1px solid rgba(255,255,255,0.22)",
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#fff",
                            boxShadow: "0 6px 16px rgba(0,0,0,0.35)",
                          }}
                        >
                          <SocialIcon
                            platform={s.platform}
                            url={s.url}
                            size={18}
                          />
                        </a>
                      ))}
                  </div>
                ) : null}

                <div className="rl-modal-actions">
                  <button
                    type="button"
                    className="rl-action-chip"
                    onClick={() => handleToggleLike(activeMember._key)}
                    style={{
                      borderColor: likedIds[activeMember._key]
                        ? "#fb7185"
                        : "rgba(255,255,255,0.2)",
                      background: likedIds[activeMember._key]
                        ? "rgba(244, 63, 94, 0.25)"
                        : "rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <span style={{ color: "#fb7185" }}>
                      {likedIds[activeMember._key] ? "♥" : "♡"}
                    </span>
                    <span>{activeMember._likes || 0}</span>
                  </button>

                  <button
                    type="button"
                    className="rl-action-chip"
                    onClick={() => {
                      const id = activeMember._key;
                      closeMember();
                      handleToggleCompare(id);
                    }}
                  >
                    <span>⚔️ เทียบ VS</span>
                  </button>

                  <button
                    type="button"
                    className="rl-action-chip"
                    onClick={() => setIsFlipped(true)}
                  >
                    <span>↻ พลิกด้านหลัง</span>
                  </button>

                  <button
                    type="button"
                    className="rl-action-chip"
                    onClick={() => copyShareLink(activeMember._key)}
                  >
                    <span>{copiedLink ? "คัดลอกลิงก์ ✓" : "แชร์ลิงก์"}</span>
                  </button>

                  <button
                    type="button"
                    className="rl-action-chip"
                    disabled={savingImg}
                    onClick={handleSaveCardImage}
                    style={{
                      background: gradient,
                      borderColor: "rgba(255,255,255,0.28)",
                    }}
                  >
                    <span>
                      {savingImg
                        ? "กำลังสร้าง..."
                        : savedImg
                        ? "บันทึกแล้ว ✓"
                        : "บันทึกรูป"}
                    </span>
                  </button>
                </div>
              </div>

              <div
                className={`rl-fly-card-back${
                  modalHasGlow ? " rl-fly-has-glow" : ""
                }`}
                style={{
                  background: modalCardBg,
                  borderColor: modalCardBorder,
                  pointerEvents: isFlipped ? "auto" : "none",
                  ["--card-effect-color" as any]: modalEffect.c1,
                  ["--card-glow-strong" as any]: `${modalEffect.c1}aa`,
                  ["--card-glow-soft" as any]: `${modalEffect.c1}66`,
                  ["--card-glow-faint" as any]: `${modalEffect.c1}2b`,
                }}
              >
                <button
                  type="button"
                  className="rl-fly-close-x"
                  onClick={closeMember}
                  aria-label="ปิดหน้าต่าง"
                >
                  ✕
                </button>

                <div>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: roleColor || primaryColor,
                      marginBottom: 10,
                    }}
                  >
                    MEMBER COLLECTOR PASS
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "10px 12px",
                      borderRadius: 16,
                      background: "rgba(0,0,0,0.34)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      marginBottom: 12,
                      textAlign: "left",
                    }}
                  >
                    <MemberAvatarImage
                      member={activeMember}
                      gradient={gradient}
                      fontSize={20}
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: `2px solid ${avatarBorderColor}`,
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 800,
                          ...nameStyle(activeMember, gradient),
                        }}
                      >
                        {activeMember.name}
                      </div>
                      <div style={{ fontSize: 11.5, color: mutedColor }}>
                        {activeMember.title || selectedCategoryName}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 8,
                      marginBottom: 14,
                      textAlign: "left",
                    }}
                  >
                    <div
                      style={{
                        padding: "9px 11px",
                        borderRadius: 12,
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <div style={{ fontSize: 10, color: mutedColor }}>
                        หมวดหมู่
                      </div>
                      <div
                        style={{
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: "#fff",
                          marginTop: 2,
                        }}
                      >
                        {selectedCategoryName || "-"}
                      </div>
                    </div>

                    <div
                      style={{
                        padding: "9px 11px",
                        borderRadius: 12,
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <div style={{ fontSize: 10, color: mutedColor }}>
                        ยอดหัวใจสะสม
                      </div>
                      <div
                        style={{
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: "#fb7185",
                          marginTop: 2,
                        }}
                      >
                        ♥ {activeMember._likes || 0} คะแนน
                      </div>
                    </div>

                    {activeMember.gameUid || activeMember.robloxUsername ? (
                      <div
                        style={{
                          padding: "9px 11px",
                          borderRadius: 12,
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          gridColumn: "1 / -1",
                        }}
                      >
                        <div style={{ fontSize: 10, color: mutedColor }}>
                          Game UID / ชื่อในเกม
                        </div>
                        <div
                          style={{
                            fontSize: 12.5,
                            fontWeight: 700,
                            color: "#fff",
                            marginTop: 2,
                          }}
                        >
                          {activeMember.gameUid || activeMember.robloxUsername}
                        </div>
                      </div>
                    ) : null}

                    {activeMember.joinedAt ? (
                      <div
                        style={{
                          padding: "9px 11px",
                          borderRadius: 12,
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          gridColumn: "1 / -1",
                        }}
                      >
                        <div style={{ fontSize: 10, color: mutedColor }}>
                          วันที่เข้าร่วม
                        </div>
                        <div
                          style={{
                            fontSize: 12.5,
                            fontWeight: 700,
                            color: "#fff",
                            marginTop: 2,
                          }}
                        >
                          {activeMember.joinedAt}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {modalShareUrl ? (
                    <div
                      style={{
                        padding: 12,
                        borderRadius: 16,
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                    >
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&bgcolor=0e1016&color=ffffff&data=${encodeURIComponent(
                          modalShareUrl
                        )}`}
                        alt="QR Code แชร์การ์ด"
                        width={126}
                        height={126}
                        style={{
                          borderRadius: 10,
                          margin: "0 auto 8px",
                          display: "block",
                          border: "1px solid rgba(255,255,255,0.16)",
                        }}
                      />
                      <div style={{ fontSize: 11, color: mutedColor }}>
                        สแกน QR Code เพื่อเปิดการ์ดของ {activeMember.name}
                      </div>
                    </div>
                  ) : null}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 8,
                    marginTop: 14,
                  }}
                >
                  <button
                    type="button"
                    className="rl-action-chip"
                    onClick={() => setIsFlipped(false)}
                    style={{
                      background: gradient,
                      borderColor: "rgba(255,255,255,0.28)",
                    }}
                  >
                    <span>↺ กลับด้านหน้า</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="rl-fly-close-btn"
            onClick={closeMember}
          >
            <span>ปิดการ์ด (ESC)</span>
          </button>
        </div>
      )}
    </>
  );
}
