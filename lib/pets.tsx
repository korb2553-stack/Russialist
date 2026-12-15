"use client";
import React, { useMemo, useState } from "react";

export type PetSpeciesItem = {
  id: string;
  label: string;
  emoji: string;
  defaultColor: string;
  accentColor: string;
};

export type PetOutfitItem = {
  id: string;
  label: string;
  category: "ทั่วไป" | "แฟนตาซี" | "อาชีพ" | "สตรีท/กีฬา" | "น่ารัก";
};

export const PET_SPECIES: PetSpeciesItem[] = [
  { id: "dog", label: "หมา", emoji: "🐶", defaultColor: "#d97706", accentColor: "#fef3c7" },
  { id: "cat", label: "แมว", emoji: "🐱", defaultColor: "#f59e0b", accentColor: "#fde68a" },
  { id: "tiger", label: "เสือ", emoji: "🐯", defaultColor: "#f97316", accentColor: "#1e293b" },
  { id: "monkey", label: "ลิง", emoji: "🐵", defaultColor: "#92400e", accentColor: "#fde68a" },
  { id: "rabbit", label: "กระต่าย", emoji: "🐰", defaultColor: "#f8fafc", accentColor: "#fbcfe8" },
  { id: "fox", label: "จิ้งจอก", emoji: "🦊", defaultColor: "#ea580c", accentColor: "#ffffff" },
  { id: "panda", label: "แพนด้า", emoji: "🐼", defaultColor: "#ffffff", accentColor: "#18181b" },
  { id: "bear", label: "หมีน้ำตาล", emoji: "🐻", defaultColor: "#78350f", accentColor: "#d97706" },
  { id: "polarbear", label: "หมีขั้วโลก", emoji: "🐻‍❄️", defaultColor: "#f1f5f9", accentColor: "#bae6fd" },
  { id: "koala", label: "โคอาล่า", emoji: "🐨", defaultColor: "#94a3b8", accentColor: "#e2e8f0" },
  { id: "lion", label: "สิงโต", emoji: "🦁", defaultColor: "#fbbf24", accentColor: "#b45309" },
  { id: "wolf", label: "หมาป่า", emoji: "🐺", defaultColor: "#64748b", accentColor: "#e2e8f0" },
  { id: "raccoon", label: "แรคคูน", emoji: "🦝", defaultColor: "#71717a", accentColor: "#18181b" },
  { id: "hamster", label: "แฮมสเตอร์", emoji: "🐹", defaultColor: "#fdba74", accentColor: "#fff7ed" },
  { id: "frog", label: "กบ", emoji: "🐸", defaultColor: "#22c55e", accentColor: "#bbf7d0" },
  { id: "duck", label: "เป็ด", emoji: "🦆", defaultColor: "#facc15", accentColor: "#f97316" },
  { id: "penguin", label: "เพนกวิน", emoji: "🐧", defaultColor: "#1e293b", accentColor: "#ffffff" },
  { id: "owl", label: "นกฮูก", emoji: "🦉", defaultColor: "#854d0e", accentColor: "#fef08a" },
  { id: "chick", label: "ลูกเจี๊ยบ", emoji: "🐥", defaultColor: "#fde047", accentColor: "#fb923c" },
  { id: "pig", label: "หมู", emoji: "🐷", defaultColor: "#f9a8d4", accentColor: "#f472b6" },
  { id: "cow", label: "วัว", emoji: "🐮", defaultColor: "#ffffff", accentColor: "#1e293b" },
  { id: "sheep", label: "แกะ", emoji: "🐑", defaultColor: "#f8fafc", accentColor: "#cbd5e1" },
  { id: "unicorn", label: "ยูนิคอร์น", emoji: "🦄", defaultColor: "#f5d0fe", accentColor: "#38bdf8" },
  { id: "dragon", label: "มังกรน้อย", emoji: "🐲", defaultColor: "#10b981", accentColor: "#fbbf24" },
  { id: "dino", label: "ไดโนเสาร์", emoji: "🦖", defaultColor: "#4ade80", accentColor: "#15803d" },
  { id: "shark", label: "ฉลามน้อย", emoji: "🦈", defaultColor: "#38bdf8", accentColor: "#e0f2fe" },
  { id: "octopus", label: "ปลาหมึก", emoji: "🐙", defaultColor: "#f43f5e", accentColor: "#fecdd3" },
  { id: "turtle", label: "เต่า", emoji: "🐢", defaultColor: "#16a34a", accentColor: "#854d0e" },
  { id: "bee", label: "ผึ้ง", emoji: "🐝", defaultColor: "#facc15", accentColor: "#18181b" },
  { id: "butterfly", label: "ผีเสื้อ", emoji: "🦋", defaultColor: "#c084fc", accentColor: "#38bdf8" },
  { id: "ghost", label: "น้องผี", emoji: "👻", defaultColor: "#f8fafc", accentColor: "#94a3b8" },
  { id: "robot", label: "หุ่นยนต์จิ๋ว", emoji: "🤖", defaultColor: "#94a3b8", accentColor: "#38bdf8" },
];

export const PET_COLOR_PRESETS: { name: string; hex: string }[] = [
  { name: "ส้มทอง", hex: "#f59e0b" },
  { name: "น้ำตาลคาราเมล", hex: "#b45309" },
  { name: "ขาวครีม", hex: "#f8fafc" },
  { name: "ดำนิล", hex: "#1e293b" },
  { name: "เทาเงิน", hex: "#94a3b8" },
  { name: "ชมพูพาสเทล", hex: "#f472b6" },
  { name: "แดงเชอร์รี่", hex: "#ef4444" },
  { name: "ฟ้าเบบี้บลู", hex: "#38bdf8" },
  { name: "น้ำเงินเข้ม", hex: "#2563eb" },
  { name: "ม่วงลาเวนเดอร์", hex: "#a855f7" },
  { name: "เขียวมิ้นต์", hex: "#10b981" },
  { name: "เขียวใบไม้", hex: "#22c55e" },
  { name: "เหลืองเลมอน", hex: "#facc15" },
  { name: "ส้มพีช", hex: "#fb923c" },
  { name: "โกโก้เข้ม", hex: "#5c2d16" },
  { name: "โรสโกลด์", hex: "#fb7185" },
];

export const PET_OUTFITS: PetOutfitItem[] = [
  { id: "none", label: "ไม่ใส่ชุด", category: "ทั่วไป" },
  { id: "crown", label: "👑 มงกุฎราชา & ผ้าคลุม", category: "แฟนตาซี" },
  { id: "tiara", label: "💎 มงกุฎเจ้าหญิงเพชร", category: "แฟนตาซี" },
  { id: "tuxedo", label: "🎩 สูททักซิโด้ & หมวกสูง", category: "ทั่วไป" },
  { id: "wizard", label: "🧙 หมวกพ่อมด & ผ้าคลุมดาว", category: "แฟนตาซี" },
  { id: "ninja", label: "🥷 ชุดนินจา & ผ้าคาดหัว", category: "แฟนตาซี" },
  { id: "pirate", label: "🏴‍☠️ หมวกโจรสลัด & ผ้าปิดตา", category: "แฟนตาซี" },
  { id: "cowboy", label: "🤠 หมวกคาวบอย & ผ้าพันคอ", category: "ทั่วไป" },
  { id: "police", label: "👮 หมวกตำรวจ & ตรา", category: "อาชีพ" },
  { id: "astronaut", label: "🧑‍🚀 หมวกนักบินอวกาศ", category: "อาชีพ" },
  { id: "superhero", label: "🦸 หน้ากาก & ผ้าคลุมฮีโร่", category: "แฟนตาซี" },
  { id: "graduate", label: "🎓 หมวกรับปริญญา", category: "อาชีพ" },
  { id: "chef", label: "👨‍🍳 หมวกเชฟ & ผ้ากันเปื้อน", category: "อาชีพ" },
  { id: "doctor", label: "🩺 ชุดคุณหมอ & หูฟังแพทย์", category: "อาชีพ" },
  { id: "builder", label: "👷 หมวกนิรภัยวิศวกร", category: "อาชีพ" },
  { id: "knight", label: "⚔️ หมวกเกราะอัศวิน", category: "แฟนตาซี" },
  { id: "santa", label: "🎅 หมวกซานต้าคริสต์มาส", category: "น่ารัก" },
  { id: "pumpkin", label: "🎃 หมวกฟักทองฮาโลวีน", category: "น่ารัก" },
  { id: "devil", label: "😈 เขาปีศาจ & ปีกค้างคาว", category: "แฟนตาซี" },
  { id: "angel", label: "😇 วงแหวนนางฟ้า & ปีกขาว", category: "แฟนตาซี" },
  { id: "sakura", label: "🌸 กิ๊บซากุระ & ยูกาตะ", category: "น่ารัก" },
  { id: "gaming", label: "🎧 หูฟังเกมมิ่ง RGB", category: "สตรีท/กีฬา" },
  { id: "cyber", label: "🔮 แว่นไซเบอร์นีออน", category: "แฟนตาซี" },
  { id: "cool", label: "🕶️ แว่นดำ & สร้อยทอง", category: "สตรีท/กีฬา" },
  { id: "nerd", label: "🤓 แว่นเนิร์ด & หูกระต่าย", category: "ทั่วไป" },
  { id: "ribbon", label: "🎀 โบว์ยักษ์พาสเทล", category: "น่ารัก" },
  { id: "scarf", label: "🧣 ผ้าพันคอไหมพรม", category: "ทั่วไป" },
  { id: "hoodie", label: "👕 เสื้อฮู้ดสตรีท", category: "สตรีท/กีฬา" },
  { id: "vest", label: "🦺 เสื้อกั๊กสูท & เนกไท", category: "ทั่วไป" },
  { id: "karate", label: "🥋 ชุดคาราเต้สายดำ", category: "สตรีท/กีฬา" },
  { id: "soccer", label: "⚽ เสื้อบอลเบอร์ 10", category: "สตรีท/กีฬา" },
  { id: "basketball", label: "🏀 เสื้อบาสเกตบอล", category: "สตรีท/กีฬา" },
  { id: "hawaii", label: "🌺 พวงมาลัยดอกไม้ฮาวาย", category: "น่ารัก" },
  { id: "strawberry", label: "🍓 หมวกสตรอว์เบอร์รี", category: "น่ารัก" },
  { id: "froghat", label: "🐸 หมวกกบเขียว", category: "น่ารัก" },
  { id: "bearhat", label: "🧸 ฮู้ดหมีน้อย", category: "น่ารัก" },
];

export function PetGraphic({
  species = "cat",
  color,
  outfit = "none",
  size = 46,
}: {
  species?: string;
  color?: string;
  outfit?: string;
  size?: number;
}) {
  const meta = PET_SPECIES.find((p) => p.id === species) || PET_SPECIES[1];
  const body = (color || "").trim() || meta.defaultColor;
  const accent = meta.accentColor;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      style={{ overflow: "visible", display: "block" }}
    >
      {/* ปีกและผ้าคลุมด้านหลัง */}
      {(outfit === "angel" || species === "butterfly") && (
        <g>
          <ellipse
            cx="18"
            cy="46"
            rx="13"
            ry="8"
            transform="rotate(-24 18 46)"
            fill={species === "butterfly" ? accent : "#ffffff"}
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <ellipse
            cx="62"
            cy="46"
            rx="13"
            ry="8"
            transform="rotate(24 62 46)"
            fill={species === "butterfly" ? accent : "#ffffff"}
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
        </g>
      )}
      {outfit === "devil" && (
        <g fill="#1e1b4b" stroke="#e11d48" strokeWidth="1.3">
          <path d="M24 44 L8 34 L14 48 L22 49 Z" />
          <path d="M56 44 L72 34 L66 48 L58 49 Z" />
        </g>
      )}
      {(outfit === "crown" || outfit === "superhero") && (
        <path
          d="M24 44 L14 66 L66 66 L56 44 Z"
          fill="#dc2626"
          stroke="#fbbf24"
          strokeWidth="1.5"
        />
      )}

      {/* หางสัตว์ */}
      {species === "cat" ||
      species === "tiger" ||
      species === "lion" ||
      species === "monkey" ? (
        <path
          d="M55 58 Q72 52 67 38"
          fill="none"
          stroke={body}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ) : species === "fox" || species === "wolf" || species === "raccoon" ? (
        <path
          d="M54 58 Q74 56 70 42 Q60 40 54 52 Z"
          fill={body}
          stroke="#0f172a"
          strokeWidth="1.5"
        />
      ) : species === "rabbit" ||
        species === "bear" ||
        species === "panda" ||
        species === "polarbear" ||
        species === "sheep" ? (
        <circle
          cx="60"
          cy="58"
          r="6"
          fill={accent}
          stroke="#0f172a"
          strokeWidth="1.5"
        />
      ) : species === "dino" || species === "dragon" || species === "shark" ? (
        <polygon
          points="54,54 73,48 56,63"
          fill={body}
          stroke="#0f172a"
          strokeWidth="1.5"
        />
      ) : null}

      {/* ลำตัว */}
      {species === "octopus" ? (
        <g fill={body} stroke="#0f172a" strokeWidth="1.8">
          <path d="M22 56 Q18 68 25 68 Q30 62 32 68 Q38 68 40 60 Q42 68 48 68 Q50 62 55 68 Q62 68 58 56 Z" />
          <ellipse cx="40" cy="46" rx="20" ry="18" />
        </g>
      ) : species === "ghost" ? (
        <path
          d="M21 44 C21 24, 59 24, 59 44 L59 67 L52 61 L46 67 L40 61 L34 67 L28 61 L21 67 Z"
          fill={body}
          stroke="#0f172a"
          strokeWidth="1.8"
        />
      ) : (
        <ellipse
          cx="40"
          cy="54"
          rx="17"
          ry="13"
          fill={body}
          stroke="#0f172a"
          strokeWidth="1.8"
        />
      )}

      {/* กระดองเต่า & ลายผึ้ง */}
      {species === "turtle" && (
        <ellipse
          cx="40"
          cy="53"
          rx="18"
          ry="11"
          fill="#854d0e"
          stroke="#fef08a"
          strokeWidth="1.5"
        />
      )}
      {species === "bee" && (
        <g stroke="#18181b" strokeWidth="3">
          <line x1="25" y1="51" x2="55" y2="51" />
          <line x1="26" y1="58" x2="54" y2="58" />
        </g>
      )}

      {/* เสื้อผ้าบนลำตัว */}
      {outfit === "tuxedo" || outfit === "vest" ? (
        <g>
          <path d="M26 46 L54 46 L56 64 L24 64 Z" fill="#18181b" />
          <polygon points="40,46 34,58 46,58" fill="#ffffff" />
          <polygon points="40,47 38,54 40,57 42,54" fill="#ef4444" />
        </g>
      ) : outfit === "hoodie" ? (
        <path
          d="M24 46 Q40 50 56 46 L58 64 L22 64 Z"
          fill="#3b82f6"
          stroke="#1d4ed8"
          strokeWidth="1.5"
        />
      ) : outfit === "soccer" ? (
        <g>
          <path d="M24 46 L56 46 L57 64 L23 64 Z" fill="#ef4444" />
          <text
            x="40"
            y="59"
            textAnchor="middle"
            fontSize="10"
            fontWeight="900"
            fill="#ffffff"
          >
            10
          </text>
        </g>
      ) : outfit === "basketball" ? (
        <g>
          <path d="M26 46 L54 46 L55 64 L25 64 Z" fill="#f97316" />
          <text
            x="40"
            y="59"
            textAnchor="middle"
            fontSize="9"
            fontWeight="900"
            fill="#1e1b4b"
          >
            23
          </text>
        </g>
      ) : outfit === "karate" ? (
        <g>
          <path d="M24 46 L56 46 L57 64 L23 64 Z" fill="#ffffff" />
          <rect x="24" y="55" width="32" height="3.5" fill="#18181b" />
        </g>
      ) : outfit === "sakura" ? (
        <g>
          <path d="M24 46 L56 46 L57 64 L23 64 Z" fill="#f472b6" />
          <rect x="24" y="55" width="32" height="4" fill="#fde047" />
        </g>
      ) : outfit === "doctor" || outfit === "chef" ? (
        <path d="M25 46 L55 46 L56 64 L24 64 Z" fill="#f8fafc" />
      ) : outfit === "scarf" ? (
        <g>
          <rect x="24" y="44" width="32" height="6" rx="3" fill="#ef4444" />
          <rect x="44" y="47" width="6" height="13" rx="2" fill="#dc2626" />
        </g>
      ) : outfit === "hawaii" ? (
        <g>
          <circle cx="28" cy="47" r="3" fill="#f43f5e" />
          <circle cx="34" cy="49" r="3" fill="#facc15" />
          <circle cx="40" cy="50" r="3" fill="#38bdf8" />
          <circle cx="46" cy="49" r="3" fill="#a855f7" />
          <circle cx="52" cy="47" r="3" fill="#22c55e" />
        </g>
      ) : outfit === "cool" ? (
        <path
          d="M28 46 Q40 56 52 46"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="3"
        />
      ) : null}

      {/* หูและเขาสัตว์ */}
      {species === "rabbit" ? (
        <g fill={body} stroke="#0f172a" strokeWidth="1.8">
          <ellipse cx="31" cy="14" rx="5" ry="13" />
          <ellipse cx="49" cy="14" rx="5" ry="13" />
          <ellipse cx="31" cy="14" rx="2.3" ry="9" fill="#fbcfe8" stroke="none" />
          <ellipse cx="49" cy="14" rx="2.3" ry="9" fill="#fbcfe8" stroke="none" />
        </g>
      ) : species === "cat" ||
        species === "tiger" ||
        species === "fox" ||
        species === "wolf" ||
        species === "raccoon" ? (
        <g fill={body} stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round">
          <polygon points="22,28 24,12 35,23" />
          <polygon points="58,28 56,12 45,23" />
        </g>
      ) : species === "dog" ? (
        <g fill={body} stroke="#0f172a" strokeWidth="1.8">
          <ellipse cx="20" cy="31" rx="5.5" ry="10" transform="rotate(16 20 31)" />
          <ellipse cx="60" cy="31" rx="5.5" ry="10" transform="rotate(-16 60 31)" />
        </g>
      ) : species === "bear" ||
        species === "panda" ||
        species === "polarbear" ||
        species === "koala" ||
        species === "monkey" ||
        species === "hamster" ||
        species === "pig" ||
        species === "lion" ? (
        <g
          fill={species === "panda" ? "#18181b" : body}
          stroke="#0f172a"
          strokeWidth="1.8"
        >
          <circle cx="24" cy="21" r={species === "koala" ? 8 : 6.5} />
          <circle cx="56" cy="21" r={species === "koala" ? 8 : 6.5} />
        </g>
      ) : species === "frog" ? (
        <g fill={body} stroke="#0f172a" strokeWidth="1.8">
          <circle cx="29" cy="20" r="6.5" />
          <circle cx="51" cy="20" r="6.5" />
        </g>
      ) : species === "unicorn" ? (
        <g>
          <polygon points="40,5 35,21 45,21" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.5" />
          <polygon points="24,25 25,13 33,21" fill={body} stroke="#0f172a" strokeWidth="1.6" />
          <polygon points="56,25 55,13 47,21" fill={body} stroke="#0f172a" strokeWidth="1.6" />
        </g>
      ) : species === "dragon" || species === "cow" ? (
        <g fill="#fbbf24" stroke="#0f172a" strokeWidth="1.6">
          <polygon points="26,22 21,11 32,19" />
          <polygon points="54,22 59,11 48,19" />
        </g>
      ) : species === "shark" ? (
        <polygon points="40,7 34,21 46,21" fill={body} stroke="#0f172a" strokeWidth="1.8" />
      ) : species === "bee" || species === "butterfly" ? (
        <g stroke="#0f172a" strokeWidth="1.8" fill="none">
          <path d="M33 20 Q28 10 24 12" />
          <path d="M47 20 Q52 10 56 12" />
          <circle cx="24" cy="12" r="2.2" fill="#facc15" />
          <circle cx="56" cy="12" r="2.2" fill="#facc15" />
        </g>
      ) : null}

      {/* แผงคอสิงโต */}
      {species === "lion" && (
        <circle cx="40" cy="34" r="21" fill="#b45309" stroke="#78350f" strokeWidth="1.8" />
      )}

      {/* ส่วนหัว */}
      {species !== "ghost" && species !== "octopus" && (
        <ellipse
          cx="40"
          cy="34"
          rx="18"
          ry="15"
          fill={body}
          stroke="#0f172a"
          strokeWidth="1.8"
        />
      )}

      {/* ลวดลายใบหน้า */}
      {species === "panda" && (
        <g fill="#18181b">
          <ellipse cx="33" cy="33" rx="4.5" ry="3.6" transform="rotate(-18 33 33)" />
          <ellipse cx="47" cy="33" rx="4.5" ry="3.6" transform="rotate(18 47 33)" />
        </g>
      )}
      {species === "tiger" && (
        <g stroke="#18181b" strokeWidth="2.2" strokeLinecap="round">
          <line x1="40" y1="21" x2="40" y2="26" />
          <line x1="35" y1="22" x2="36" y2="26" />
          <line x1="45" y1="22" x2="44" y2="26" />
          <line x1="24" y1="34" x2="28" y2="34" />
          <line x1="56" y1="34" x2="52" y2="34" />
        </g>
      )}
      {species === "monkey" && <ellipse cx="40" cy="36" rx="13" ry="10" fill="#fde68a" />}
      {species === "fox" && (
        <path d="M23 35 Q40 42 57 35 Q53 47 40 48 Q27 47 23 35 Z" fill="#ffffff" />
      )}

      {/* ดวงตาและแว่น */}
      {outfit === "cool" ? (
        <g>
          <rect x="26" y="29" width="12" height="7" rx="2" fill="#090d16" />
          <rect x="42" y="29" width="12" height="7" rx="2" fill="#090d16" />
          <line x1="38" y1="31" x2="42" y2="31" stroke="#090d16" strokeWidth="2" />
        </g>
      ) : outfit === "cyber" ? (
        <rect
          x="25"
          y="29"
          width="30"
          height="7"
          rx="3.5"
          fill="#00f5d4"
          stroke="#0f172a"
          strokeWidth="1.5"
        />
      ) : (
        <g>
          <circle
            cx="33"
            cy={species === "frog" ? 20 : 33}
            r="2.8"
            fill={species === "panda" ? "#ffffff" : "#0f172a"}
          />
          <circle
            cx="47"
            cy={species === "frog" ? 20 : 33}
            r="2.8"
            fill={species === "panda" ? "#ffffff" : "#0f172a"}
          />
          <circle cx="33.8" cy={species === "frog" ? 19.2 : 32.2} r="1" fill="#ffffff" />
          <circle cx="47.8" cy={species === "frog" ? 19.2 : 32.2} r="1" fill="#ffffff" />
        </g>
      )}

      {outfit === "nerd" && (
        <g fill="none" stroke="#1e293b" strokeWidth="1.8">
          <circle cx="33" cy="33" r="5" />
          <circle cx="47" cy="33" r="5" />
          <line x1="38" y1="33" x2="42" y2="33" />
        </g>
      )}

      {/* ปากและจมูก */}
      {species === "duck" || species === "chick" || species === "penguin" || species === "owl" ? (
        <polygon points="36,37 44,37 40,42" fill="#f97316" stroke="#0f172a" strokeWidth="1.2" />
      ) : species === "pig" ? (
        <g>
          <ellipse cx="40" cy="38" rx="6" ry="4" fill="#f472b6" stroke="#0f172a" strokeWidth="1.2" />
          <circle cx="38" cy="38" r="1.1" fill="#831843" />
          <circle cx="42" cy="38" r="1.1" fill="#831843" />
        </g>
      ) : (
        <g>
          <ellipse cx="40" cy="37.5" rx="2.6" ry="1.8" fill="#0f172a" />
          <path
            d="M37 40 Q40 42.5 43 40"
            fill="none"
            stroke="#0f172a"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* แก้มชมพู */}
      <circle cx="27" cy="37" r="2.4" fill="#fb7185" opacity="0.65" />
      <circle cx="53" cy="37" r="2.4" fill="#fb7185" opacity="0.65" />

      {/* หมวกและเครื่องประดับบนหัว */}
      {outfit === "crown" && (
        <polygon
          points="29,20 32,10 37,16 40,8 43,16 48,10 51,20"
          fill="#fbbf24"
          stroke="#0f172a"
          strokeWidth="1.4"
        />
      )}
      {outfit === "tiara" && (
        <g>
          <polygon points="31,20 35,12 40,17 45,12 49,20" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.4" />
          <circle cx="40" cy="14" r="2" fill="#f43f5e" />
        </g>
      )}
      {outfit === "tuxedo" && (
        <g fill="#18181b" stroke="#0f172a" strokeWidth="1.4">
          <rect x="27" y="17" width="26" height="4" rx="2" />
          <rect x="31" y="6" width="18" height="12" rx="2" />
          <rect x="31" y="14" width="18" height="2.5" fill="#ef4444" stroke="none" />
        </g>
      )}
      {outfit === "wizard" && (
        <g>
          <ellipse cx="40" cy="19" rx="16" ry="3.5" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.4" />
          <polygon points="29,19 42,3 51,19" fill="#6366f1" stroke="#0f172a" strokeWidth="1.4" />
          <circle cx="40" cy="12" r="2" fill="#fde047" />
        </g>
      )}
      {outfit === "ninja" && (
        <g>
          <rect x="23" y="22" width="34" height="5" rx="2" fill="#ef4444" />
          <rect x="33" y="21.5" width="14" height="6" rx="1.5" fill="#cbd5e1" stroke="#0f172a" strokeWidth="1.2" />
        </g>
      )}
      {outfit === "pirate" && (
        <g>
          <path d="M23 20 Q40 8 57 20 Z" fill="#18181b" stroke="#0f172a" strokeWidth="1.4" />
          <circle cx="40" cy="15" r="2.5" fill="#ffffff" />
          <circle cx="47" cy="33" r="3.6" fill="#18181b" />
        </g>
      )}
      {outfit === "cowboy" && (
        <g fill="#92400e" stroke="#0f172a" strokeWidth="1.4">
          <ellipse cx="40" cy="19" rx="17" ry="4" />
          <path d="M29 19 Q34 9 40 12 Q46 9 51 19 Z" />
        </g>
      )}
      {outfit === "police" && (
        <g>
          <path d="M26 19 L54 19 L50 11 L30 11 Z" fill="#1d4ed8" stroke="#0f172a" strokeWidth="1.4" />
          <rect x="25" y="18" width="30" height="3" fill="#0f172a" />
          <circle cx="40" cy="15" r="2.2" fill="#fbbf24" />
        </g>
      )}
      {outfit === "astronaut" && (
        <circle
          cx="40"
          cy="34"
          r="21"
          fill="rgba(186,230,253,0.22)"
          stroke="#e2e8f0"
          strokeWidth="2.4"
        />
      )}
      {outfit === "superhero" && (
        <path d="M25 30 L55 30 L53 36 L40 34 L27 36 Z" fill="#ef4444" opacity="0.9" />
      )}
      {outfit === "graduate" && (
        <g>
          <polygon points="40,8 23,15 40,21 57,15" fill="#18181b" stroke="#0f172a" strokeWidth="1.3" />
          <line x1="53" y1="16" x2="55" y2="24" stroke="#fbbf24" strokeWidth="2" />
        </g>
      )}
      {outfit === "chef" && (
        <path
          d="M29 20 C24 14, 30 7, 36 10 C39 6, 45 6, 47 10 C53 8, 57 15, 51 20 Z"
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="1.4"
        />
      )}
      {outfit === "doctor" && (
        <g>
          <rect x="26" y="19" width="28" height="3" fill="#38bdf8" />
          <circle cx="40" cy="18" r="4.5" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.4" />
        </g>
      )}
      {outfit === "builder" && (
        <g fill="#facc15" stroke="#0f172a" strokeWidth="1.4">
          <path d="M26 20 A14 12 0 0 1 54 20 Z" />
          <rect x="23" y="19" width="34" height="3" rx="1.5" />
        </g>
      )}
      {outfit === "knight" && (
        <g fill="#94a3b8" stroke="#0f172a" strokeWidth="1.4">
          <path d="M25 22 A15 14 0 0 1 55 22 Z" />
          <polygon points="40,4 36,11 44,11" fill="#ef4444" />
        </g>
      )}
      {outfit === "santa" && (
        <g>
          <path d="M26 20 Q40 4 56 16 L51 21 Z" fill="#ef4444" stroke="#0f172a" strokeWidth="1.4" />
          <rect x="25" y="18" width="28" height="4.5" rx="2.2" fill="#ffffff" />
          <circle cx="57" cy="17" r="3.5" fill="#ffffff" />
        </g>
      )}
      {outfit === "pumpkin" && (
        <g>
          <ellipse cx="40" cy="16" rx="13" ry="7" fill="#f97316" stroke="#0f172a" strokeWidth="1.4" />
          <rect x="38.5" y="6" width="3" height="4" fill="#16a34a" />
        </g>
      )}
      {outfit === "devil" && (
        <g fill="#e11d48" stroke="#0f172a" strokeWidth="1.4">
          <polygon points="28,21 24,10 34,18" />
          <polygon points="52,21 56,10 46,18" />
        </g>
      )}
      {outfit === "angel" && (
        <ellipse cx="40" cy="10" rx="12" ry="3.2" fill="none" stroke="#fde047" strokeWidth="2.6" />
      )}
      {outfit === "sakura" && (
        <g transform="translate(52,21)">
          <circle cx="0" cy="-3" r="2.6" fill="#fbcfe8" />
          <circle cx="3" cy="0" r="2.6" fill="#f472b6" />
          <circle cx="0" cy="3" r="2.6" fill="#fbcfe8" />
          <circle cx="-3" cy="0" r="2.6" fill="#f472b6" />
          <circle cx="0" cy="0" r="1.4" fill="#fde047" />
        </g>
      )}
      {outfit === "gaming" && (
        <g>
          <path d="M22 33 A18 18 0 0 1 58 33" fill="none" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="18" y="27" width="6" height="12" rx="3" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.4" />
          <rect x="56" y="27" width="6" height="12" rx="3" fill="#e879f9" stroke="#0f172a" strokeWidth="1.4" />
        </g>
      )}
      {outfit === "ribbon" && (
        <g fill="#f472b6" stroke="#0f172a" strokeWidth="1.3">
          <polygon points="40,18 29,12 31,22" />
          <polygon points="40,18 51,12 49,22" />
          <circle cx="40" cy="18" r="3" fill="#fbcfe8" />
        </g>
      )}
      {outfit === "strawberry" && (
        <g>
          <path d="M26 20 Q40 6 54 20 Z" fill="#f43f5e" stroke="#0f172a" strokeWidth="1.4" />
          <path d="M33 12 L40 15 L47 12 L40 9 Z" fill="#22c55e" />
        </g>
      )}
      {outfit === "froghat" && (
        <g fill="#22c55e" stroke="#0f172a" strokeWidth="1.4">
          <path d="M26 20 A14 11 0 0 1 54 20 Z" />
          <circle cx="32" cy="11" r="4" />
          <circle cx="48" cy="11" r="4" />
          <circle cx="32" cy="11" r="1.8" fill="#0f172a" />
          <circle cx="48" cy="11" r="1.8" fill="#0f172a" />
        </g>
      )}
      {outfit === "bearhat" && (
        <g fill="#92400e" stroke="#0f172a" strokeWidth="1.4">
          <path d="M26 20 A14 11 0 0 1 54 20 Z" />
          <circle cx="29" cy="12" r="4" />
          <circle cx="51" cy="12" r="4" />
        </g>
      )}

      {/* อุ้งเท้าเกาะขอบการ์ด */}
      <g fill={body} stroke="#0f172a" strokeWidth="1.6">
        <ellipse className="rl-pet-paw-a" cx="27" cy="66" rx="4.5" ry="3.5" />
        <ellipse className="rl-pet-paw-b" cx="36" cy="67" rx="4.5" ry="3.5" />
        <ellipse className="rl-pet-paw-a" cx="44" cy="67" rx="4.5" ry="3.5" />
        <ellipse className="rl-pet-paw-b" cx="53" cy="66" rx="4.5" ry="3.5" />
      </g>
    </svg>
  );
}

/**
 * ตัวสัตว์เลี้ยงที่ปีนไต่รอบขอบการ์ดทั้ง 4 ด้าน
 */
export function CardBorderPet({
  member,
  index = 0,
  size = 44,
}: {
  member: any;
  index?: number;
  size?: number;
}) {
  const petType = (member?.petType || "").trim();
  if (!petType || petType === "none") return null;

  const petColor = (member?.petColor || "").trim();
  const petOutfit = (member?.petOutfit || "none").trim();
  const petName = (member?.petName || "").trim();
  const speedSec = Math.max(10, Math.min(40, Number(member?.petSpeed) || 20));
  const delaySec = -((index * 3.7) % speedSec);

  return (
    <div className="rl-pet-track" aria-hidden="true">
      <div
        className="rl-pet-climber"
        style={{
          width: size,
          height: size,
          animationDuration: `${speedSec}s`,
          animationDelay: `${delaySec}s`,
        }}
        title={petName ? `สัตว์เลี้ยง: ${petName}` : undefined}
      >
        <div className="rl-pet-waddle">
          <PetGraphic
            species={petType}
            color={petColor}
            outfit={petOutfit}
            size={size}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * UI หน้าแอดมิน: เลือกสัตว์ 32 ชนิด + สี + ชุด 36 แบบแยกแต่ละคน
 */
export function AdminPetSelector({
  value,
  onChange,
}: {
  value: {
    petType?: string;
    petColor?: string;
    petOutfit?: string;
    petName?: string;
    petSpeed?: number;
  };
  onChange: (next: {
    petType: string;
    petColor: string;
    petOutfit: string;
    petName: string;
    petSpeed: number;
  }) => void;
}) {
  const [speciesSearch, setSpeciesSearch] = useState("");
  const [outfitCat, setOutfitCat] = useState<string>("ทั้งหมด");

  const currentType = value?.petType || "none";
  const selectedSpecies = PET_SPECIES.find((p) => p.id === currentType);
  const currentColor =
    value?.petColor || selectedSpecies?.defaultColor || "#f59e0b";
  const currentOutfit = value?.petOutfit || "none";
  const currentName = value?.petName || "";
  const currentSpeed = Number(value?.petSpeed) || 20;

  const filteredSpecies = useMemo(() => {
    const q = speciesSearch.trim().toLowerCase();
    if (!q) return PET_SPECIES;
    return PET_SPECIES.filter(
      (p) => p.label.toLowerCase().includes(q) || p.id.includes(q)
    );
  }, [speciesSearch]);

  const filteredOutfits = useMemo(() => {
    if (outfitCat === "ทั้งหมด") return PET_OUTFITS;
    return PET_OUTFITS.filter((o) => o.category === outfitCat);
  }, [outfitCat]);

  const update = (patch: Partial<typeof value>) => {
    onChange({
      petType: patch.petType ?? currentType,
      petColor: patch.petColor ?? currentColor,
      petOutfit: patch.petOutfit ?? currentOutfit,
      petName: patch.petName ?? currentName,
      petSpeed: patch.petSpeed ?? currentSpeed,
    });
  };

  return (
    <div
      style={{
        padding: 16,
        borderRadius: 16,
        background: "rgba(15, 23, 42, 0.75)",
        border: "1px solid rgba(255, 255, 255, 0.14)",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#fff" }}>
            🐾 สัตว์เลี้ยงประจำการ์ด (ปีนรอบขอบการ์ด)
          </div>
          <div style={{ fontSize: 12, color: "#94a3b8" }}>
            เลือกสัตว์ 32 ชนิด ปรับสี และเลือกชุดแต่งกาย 36 แบบแยกเฉพาะคนนี้
          </div>
        </div>

        {/* พรีวิวสัตว์เลี้ยง */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 14px",
            borderRadius: 14,
            background: "rgba(255, 255, 255, 0.06)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
          }}
        >
          {currentType !== "none" ? (
            <PetGraphic
              species={currentType}
              color={currentColor}
              outfit={currentOutfit}
              size={54}
            />
          ) : (
            <span style={{ fontSize: 12, color: "#94a3b8" }}>ไม่มีสัตว์เลี้ยง</span>
          )}
          <div style={{ fontSize: 12 }}>
            <div style={{ fontWeight: 700, color: "#fff" }}>
              {selectedSpecies ? `${selectedSpecies.emoji} ${selectedSpecies.label}` : "ปิดใช้งาน"}
            </div>
            <div style={{ color: "#94a3b8", fontSize: 11 }}>
              {PET_OUTFITS.find((o) => o.id === currentOutfit)?.label || "ไม่ใส่ชุด"}
            </div>
          </div>
        </div>
      </div>

      {/* 1. เลือกชนิดสัตว์ */}
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
            marginBottom: 8,
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 700, color: "#e2e8f0" }}>
            1. เลือกชนิดสัตว์ ({PET_SPECIES.length} ชนิด)
          </span>
          <input
            type="text"
            value={speciesSearch}
            onChange={(e) => setSpeciesSearch(e.target.value)}
            placeholder="ค้นหาสัตว์ เช่น หมา, แมว, เสือ, ลิง..."
            style={{
              padding: "5px 10px",
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.16)",
              background: "rgba(0,0,0,0.35)",
              color: "#fff",
              fontSize: 12,
              width: 190,
            }}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(92px, 1fr))",
            gap: 6,
            maxHeight: 210,
            overflowY: "auto",
            paddingRight: 4,
          }}
        >
          <button
            type="button"
            onClick={() => update({ petType: "none" })}
            style={{
              padding: "7px 8px",
              borderRadius: 10,
              border:
                currentType === "none"
                  ? "1.5px solid #38bdf8"
                  : "1px solid rgba(255,255,255,0.12)",
              background:
                currentType === "none"
                  ? "rgba(56, 189, 248, 0.2)"
                  : "rgba(255,255,255,0.04)",
              color: "#fff",
              fontSize: 11.5,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            🚫 ไม่ใส่สัตว์
          </button>

          {filteredSpecies.map((sp) => {
            const active = currentType === sp.id;
            return (
              <button
                key={sp.id}
                type="button"
                onClick={() =>
                  update({
                    petType: sp.id,
                    petColor: sp.defaultColor,
                  })
                }
                style={{
                  padding: "7px 8px",
                  borderRadius: 10,
                  border: active
                    ? "1.5px solid #38bdf8"
                    : "1px solid rgba(255,255,255,0.12)",
                  background: active
                    ? "rgba(56, 189, 248, 0.22)"
                    : "rgba(255,255,255,0.04)",
                  color: "#fff",
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <span>{sp.emoji}</span>
                <span
                  style={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {sp.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {currentType !== "none" ? (
        <>
          {/* 2. เลือกสีสัตว์เลี้ยง */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#e2e8f0", marginBottom: 8 }}>
              2. เลือกสีสัตว์เลี้ยง
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <input
                type="color"
                value={currentColor}
                onChange={(e) => update({ petColor: e.target.value })}
                title="เลือกสีอิสระ"
                style={{
                  width: 34,
                  height: 30,
                  border: "none",
                  borderRadius: 8,
                  background: "transparent",
                  cursor: "pointer",
                }}
              />
              {PET_COLOR_PRESETS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => update({ petColor: c.hex })}
                  title={c.name}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: c.hex,
                    border:
                      currentColor.toLowerCase() === c.hex.toLowerCase()
                        ? "2.5px solid #ffffff"
                        : "1px solid rgba(255,255,255,0.3)",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
          </div>

          {/* 3. เลือกชุดแต่งกาย */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                flexWrap: "wrap",
                marginBottom: 8,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 700, color: "#e2e8f0" }}>
                3. เลือกชุดและเครื่องประดับ ({PET_OUTFITS.length} แบบ)
              </span>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {["ทั้งหมด", "ทั่วไป", "แฟนตาซี", "อาชีพ", "สตรีท/กีฬา", "น่ารัก"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setOutfitCat(cat)}
                    style={{
                      padding: "3px 8px",
                      borderRadius: 999,
                      border: "1px solid rgba(255,255,255,0.16)",
                      background: outfitCat === cat ? "#38bdf8" : "rgba(255,255,255,0.06)",
                      color: outfitCat === cat ? "#090d16" : "#e2e8f0",
                      fontSize: 10.5,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(145px, 1fr))",
                gap: 6,
                maxHeight: 200,
                overflowY: "auto",
                paddingRight: 4,
              }}
            >
              {filteredOutfits.map((of) => {
                const active = currentOutfit === of.id;
                return (
                  <button
                    key={of.id}
                    type="button"
                    onClick={() => update({ petOutfit: of.id })}
                    style={{
                      padding: "7px 9px",
                      borderRadius: 10,
                      border: active
                        ? "1.5px solid #38bdf8"
                        : "1px solid rgba(255,255,255,0.12)",
                      background: active
                        ? "rgba(56, 189, 248, 0.22)"
                        : "rgba(255,255,255,0.04)",
                      color: "#fff",
                      fontSize: 11.5,
                      fontWeight: 600,
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    {of.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. ชื่อสัตว์เลี้ยง & ความเร็วการปีน */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div>
              <label style={{ display: "block", fontSize: 11.5, color: "#cbd5e1", marginBottom: 4 }}>
                ชื่อสัตว์เลี้ยง (ไม่บังคับ)
              </label>
              <input
                type="text"
                value={currentName}
                onChange={(e) => update({ petName: e.target.value })}
                placeholder="เช่น น้องส้ม, เจ้าถุงเงิน"
                style={{
                  width: "100%",
                  padding: "7px 10px",
                  borderRadius: 8,
                  border: "1px solid rgba(255,255,255,0.16)",
                  background: "rgba(0,0,0,0.35)",
                  color: "#fff",
                  fontSize: 12,
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 11.5, color: "#cbd5e1", marginBottom: 4 }}>
                ความเร็วปีนรอบการ์ด ({currentSpeed} วิ/รอบ)
              </label>
              <input
                type="range"
                min={10}
                max={36}
                value={currentSpeed}
                onChange={(e) => update({ petSpeed: Number(e.target.value) || 20 })}
                style={{ width: "100%", marginTop: 6 }}
              />
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
