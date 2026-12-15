'use client';

import React from 'react';
import { AnimalType, PetOutfitId } from '../types/member';

function adjustHexColor(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function renderAnimalBody(animal: AnimalType, color: string) {
  const light = adjustHexColor(color, 45);
  const dark = adjustHexColor(color, -45);

  switch (animal) {
    case 'dog':
      return (
        <g>
          <path d="M14 27 L11 11 L26 20 Z" fill={dark} />
          <path d="M50 27 L53 11 L38 20 Z" fill={dark} />
          <ellipse cx="32" cy="39" rx="19" ry="16" fill={color} />
          <ellipse cx="32" cy="44" rx="12" ry="9" fill={light} />
          <circle cx="24" cy="35" r="2.5" fill="#18181b" />
          <circle cx="40" cy="35" r="2.5" fill="#18181b" />
          <ellipse cx="32" cy="41" rx="3" ry="2" fill="#18181b" />
          <path d="M28 46 Q32 50 36 46" stroke="#18181b" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'cat':
      return (
        <g>
          <path d="M15 27 L11 8 L28 19 Z" fill={color} />
          <path d="M49 27 L53 8 L36 19 Z" fill={color} />
          <path d="M17 24 L14 13 L25 19 Z" fill="#f472b6" />
          <path d="M47 24 L50 13 L39 19 Z" fill="#f472b6" />
          <ellipse cx="32" cy="39" rx="19" ry="16" fill={color} />
          <circle cx="24" cy="36" r="3" fill="#fde047" />
          <circle cx="40" cy="36" r="3" fill="#fde047" />
          <circle cx="24" cy="36" r="1.4" fill="#09090b" />
          <circle cx="40" cy="36" r="1.4" fill="#09090b" />
          <path d="M30 42 L34 42 L32 44 Z" fill="#f472b6" />
          <path d="M11 39 L20 40 M11 43 L20 42 M53 39 L44 40 M53 43 L44 42" stroke={light} strokeWidth="1.4" />
        </g>
      );
    case 'tiger':
      return (
        <g>
          <circle cx="17" cy="22" r="6" fill={color} />
          <circle cx="47" cy="22" r="6" fill={color} />
          <ellipse cx="32" cy="39" rx="20" ry="16" fill={color} />
          <ellipse cx="32" cy="44" rx="11" ry="8" fill={light} />
          <path d="M29 24 L32 29 L35 24 M14 36 L20 37 M14 41 L20 41 M50 36 L44 37 M50 41 L44 41" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="24" cy="35" r="2.5" fill="#18181b" />
          <circle cx="40" cy="35" r="2.5" fill="#18181b" />
          <path d="M30 41 L34 41 L32 43 Z" fill="#f472b6" />
        </g>
      );
    case 'monkey':
      return (
        <g>
          <circle cx="13" cy="36" r="6" fill={color} />
          <circle cx="51" cy="36" r="6" fill={color} />
          <circle cx="13" cy="36" r="3.5" fill="#fde68a" />
          <circle cx="51" cy="36" r="3.5" fill="#fde68a" />
          <ellipse cx="32" cy="39" rx="18" ry="16" fill={color} />
          <ellipse cx="32" cy="41" rx="14" ry="12" fill="#fde68a" />
          <circle cx="26" cy="36" r="2.5" fill="#18181b" />
          <circle cx="38" cy="36" r="2.5" fill="#18181b" />
          <path d="M27 45 Q32 49 37 45" stroke="#78350f" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'lion':
      return (
        <g>
          <circle cx="32" cy="38" r="23" fill={dark} />
          <ellipse cx="32" cy="39" rx="16" ry="14" fill={color} />
          <circle cx="25" cy="36" r="2.5" fill="#18181b" />
          <circle cx="39" cy="36" r="2.5" fill="#18181b" />
          <path d="M30 41 L34 41 L32 43 Z" fill="#78350f" />
          <path d="M28 46 Q32 49 36 46" stroke="#18181b" strokeWidth="1.8" fill="none" />
        </g>
      );
    case 'panda':
      return (
        <g>
          <circle cx="17" cy="22" r="6.5" fill="#18181b" />
          <circle cx="47" cy="22" r="6.5" fill="#18181b" />
          <ellipse cx="32" cy="39" rx="20" ry="16" fill={color} />
          <ellipse cx="24" cy="36" rx="5" ry="4" transform="rotate(-15 24 36)" fill="#18181b" />
          <ellipse cx="40" cy="36" rx="5" ry="4" transform="rotate(15 40 36)" fill="#18181b" />
          <circle cx="24" cy="36" r="1.6" fill="#ffffff" />
          <circle cx="40" cy="36" r="1.6" fill="#ffffff" />
          <ellipse cx="32" cy="42" rx="3" ry="2" fill="#18181b" />
        </g>
      );
    case 'bear':
    case 'polar_bear':
      return (
        <g>
          <circle cx="17" cy="22" r="6" fill={color} />
          <circle cx="47" cy="22" r="6" fill={color} />
          <circle cx="17" cy="22" r="3" fill={dark} />
          <circle cx="47" cy="22" r="3" fill={dark} />
          <ellipse cx="32" cy="39" rx="20" ry="16" fill={color} />
          <ellipse cx="32" cy="43" rx="9" ry="7" fill={light} />
          <circle cx="24" cy="35" r="2.4" fill="#18181b" />
          <circle cx="40" cy="35" r="2.4" fill="#18181b" />
          <ellipse cx="32" cy="41" rx="3" ry="2" fill="#18181b" />
        </g>
      );
    case 'rabbit':
      return (
        <g>
          <ellipse cx="23" cy="15" rx="4.5" ry="13" fill={color} />
          <ellipse cx="41" cy="15" rx="4.5" ry="13" fill={color} />
          <ellipse cx="23" cy="15" rx="2" ry="9" fill="#f472b6" />
          <ellipse cx="41" cy="15" rx="2" ry="9" fill="#f472b6" />
          <ellipse cx="32" cy="40" rx="19" ry="15" fill={color} />
          <circle cx="25" cy="38" r="2.5" fill="#e11d48" />
          <circle cx="39" cy="38" r="2.5" fill="#e11d48" />
          <path d="M30 43 L34 43 L32 45 Z" fill="#f472b6" />
        </g>
      );
    case 'fox':
      return (
        <g>
          <path d="M14 28 L10 9 L28 19 Z" fill={color} />
          <path d="M50 28 L54 9 L36 19 Z" fill={color} />
          <path d="M14 39 Q32 16 50 39 Q42 54 32 54 Q22 54 14 39 Z" fill={color} />
          <path d="M14 39 Q23 43 32 54 Q20 52 14 39 Z" fill="#fff7ed" />
          <path d="M50 39 Q41 43 32 54 Q44 52 50 39 Z" fill="#fff7ed" />
          <circle cx="24" cy="36" r="2.4" fill="#18181b" />
          <circle cx="40" cy="36" r="2.4" fill="#18181b" />
          <circle cx="32" cy="45" r="2.5" fill="#18181b" />
        </g>
      );
    case 'wolf':
      return (
        <g>
          <path d="M15 27 L12 8 L28 19 Z" fill={dark} />
          <path d="M49 27 L52 8 L36 19 Z" fill={dark} />
          <ellipse cx="32" cy="39" rx="19" ry="16" fill={color} />
          <path d="M16 40 Q32 34 48 40 Q42 54 32 54 Q22 54 16 40 Z" fill={light} />
          <circle cx="24" cy="35" r="2.5" fill="#fde047" />
          <circle cx="40" cy="35" r="2.5" fill="#fde047" />
          <circle cx="32" cy="44" r="2.8" fill="#18181b" />
        </g>
      );
    case 'raccoon':
      return (
        <g>
          <path d="M15 27 L12 10 L27 20 Z" fill={dark} />
          <path d="M49 27 L52 10 L37 20 Z" fill={dark} />
          <ellipse cx="32" cy="39" rx="20" ry="16" fill={color} />
          <ellipse cx="24" cy="36" rx="6" ry="4" fill="#18181b" />
          <ellipse cx="40" cy="36" rx="6" ry="4" fill="#18181b" />
          <circle cx="24" cy="36" r="2" fill="#ffffff" />
          <circle cx="40" cy="36" r="2" fill="#ffffff" />
          <ellipse cx="32" cy="43" rx="6" ry="4" fill={light} />
          <circle cx="32" cy="42" r="2.2" fill="#18181b" />
        </g>
      );
    case 'koala':
      return (
        <g>
          <circle cx="13" cy="31" r="8" fill={color} />
          <circle cx="51" cy="31" r="8" fill={color} />
          <circle cx="13" cy="31" r="4.5" fill={light} />
          <circle cx="51" cy="31" r="4.5" fill={light} />
          <ellipse cx="32" cy="39" rx="18" ry="16" fill={color} />
          <circle cx="24" cy="36" r="2.2" fill="#18181b" />
          <circle cx="40" cy="36" r="2.2" fill="#18181b" />
          <ellipse cx="32" cy="41" rx="4" ry="5.5" fill="#18181b" />
        </g>
      );
    case 'sloth':
      return (
        <g>
          <ellipse cx="32" cy="39" rx="20" ry="16" fill={color} />
          <ellipse cx="32" cy="40" rx="15" ry="12" fill={light} />
          <ellipse cx="24" cy="37" rx="5" ry="3.2" transform="rotate(-18 24 37)" fill={dark} />
          <ellipse cx="40" cy="37" rx="5" ry="3.2" transform="rotate(18 40 37)" fill={dark} />
          <circle cx="24" cy="37" r="1.8" fill="#18181b" />
          <circle cx="40" cy="37" r="1.8" fill="#18181b" />
          <path d="M27 45 Q32 49 37 45" stroke="#18181b" strokeWidth="1.8" fill="none" />
        </g>
      );
    case 'squirrel':
    case 'hamster':
      return (
        <g>
          <circle cx="18" cy="23" r="5" fill={color} />
          <circle cx="46" cy="23" r="5" fill={color} />
          <ellipse cx="32" cy="40" rx="20" ry="15" fill={color} />
          <circle cx="19" cy="42" r="4.5" fill="#fda4af" opacity="0.65" />
          <circle cx="45" cy="42" r="4.5" fill="#fda4af" opacity="0.65" />
          <circle cx="25" cy="36" r="2.5" fill="#18181b" />
          <circle cx="39" cy="36" r="2.5" fill="#18181b" />
          <rect x="30" y="43" width="4" height="3.5" rx="1" fill="#ffffff" />
        </g>
      );
    case 'hedgehog':
      return (
        <g>
          <path d="M12 36 L14 22 L22 25 L26 16 L32 23 L38 16 L42 25 L50 22 L52 36 Z" fill={dark} />
          <ellipse cx="32" cy="41" rx="18" ry="14" fill={light} />
          <circle cx="25" cy="38" r="2.3" fill="#18181b" />
          <circle cx="39" cy="38" r="2.3" fill="#18181b" />
          <circle cx="32" cy="43" r="2.5" fill="#18181b" />
        </g>
      );
    case 'pig':
      return (
        <g>
          <path d="M15 26 L12 15 L25 21 Z" fill={dark} />
          <path d="M49 26 L52 15 L39 21 Z" fill={dark} />
          <ellipse cx="32" cy="39" rx="20" ry="16" fill={color} />
          <circle cx="24" cy="35" r="2.3" fill="#18181b" />
          <circle cx="40" cy="35" r="2.3" fill="#18181b" />
          <ellipse cx="32" cy="42" rx="6.5" ry="4.5" fill={light} stroke={dark} strokeWidth="1.2" />
          <circle cx="29.5" cy="42" r="1.3" fill={dark} />
          <circle cx="34.5" cy="42" r="1.3" fill={dark} />
        </g>
      );
    case 'cow':
      return (
        <g>
          <path d="M18 22 Q14 14 21 15" stroke="#fde047" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M46 22 Q50 14 43 15" stroke="#fde047" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <ellipse cx="32" cy="39" rx="20" ry="16" fill={color} />
          <circle cx="21" cy="31" r="4.5" fill="#18181b" />
          <circle cx="25" cy="36" r="2.3" fill="#18181b" />
          <circle cx="39" cy="36" r="2.3" fill="#18181b" />
          <ellipse cx="32" cy="44" rx="9" ry="5.5" fill="#fbcfe8" />
          <circle cx="29" cy="44" r="1.3" fill="#be185d" />
          <circle cx="35" cy="44" r="1.3" fill="#be185d" />
        </g>
      );
    case 'sheep':
      return (
        <g>
          <circle cx="20" cy="24" r="7" fill={color} />
          <circle cx="32" cy="22" r="8" fill={color} />
          <circle cx="44" cy="24" r="7" fill={color} />
          <circle cx="15" cy="35" r="7" fill={color} />
          <circle cx="49" cy="35" r="7" fill={color} />
          <ellipse cx="32" cy="40" rx="16" ry="14" fill="#fde68a" />
          <circle cx="26" cy="38" r="2.3" fill="#18181b" />
          <circle cx="38" cy="38" r="2.3" fill="#18181b" />
          <path d="M29 44 Q32 47 35 44" stroke="#18181b" strokeWidth="1.8" fill="none" />
        </g>
      );
    case 'deer':
    case 'unicorn':
      return (
        <g>
          {animal === 'unicorn' ? (
            <path d="M32 7 L28 24 L36 24 Z" fill="#fde047" />
          ) : (
            <path d="M22 22 L19 10 M19 15 L15 13 M42 22 L45 10 M45 15 L49 13" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
          )}
          <ellipse cx="32" cy="39" rx="19" ry="16" fill={color} />
          <circle cx="24" cy="36" r="2.4" fill="#18181b" />
          <circle cx="40" cy="36" r="2.4" fill="#18181b" />
          <circle cx="32" cy="43" r="2.5" fill={animal === 'unicorn' ? '#f472b6' : '#18181b'} />
        </g>
      );
    case 'dragon':
    case 'dino':
      return (
        <g>
          <path d="M21 22 L18 10 L27 19 Z" fill="#fbbf24" />
          <path d="M43 22 L46 10 L37 19 Z" fill="#fbbf24" />
          <ellipse cx="32" cy="39" rx="19" ry="16" fill={color} />
          <ellipse cx="32" cy="45" rx="12" ry="8" fill={light} />
          <circle cx="24" cy="35" r="2.6" fill="#fef08a" />
          <circle cx="40" cy="35" r="2.6" fill="#fef08a" />
          <circle cx="24" cy="35" r="1.3" fill="#09090b" />
          <circle cx="40" cy="35" r="1.3" fill="#09090b" />
        </g>
      );
    case 'penguin':
      return (
        <g>
          <ellipse cx="32" cy="38" rx="18" ry="18" fill={color} />
          <ellipse cx="32" cy="41" rx="13" ry="13" fill="#ffffff" />
          <circle cx="25" cy="34" r="2.3" fill="#18181b" />
          <circle cx="39" cy="34" r="2.3" fill="#18181b" />
          <path d="M28 39 L36 39 L32 44 Z" fill="#f97316" />
        </g>
      );
    case 'owl':
      return (
        <g>
          <path d="M16 24 L14 14 L25 21 Z" fill={dark} />
          <path d="M48 24 L50 14 L39 21 Z" fill={dark} />
          <ellipse cx="32" cy="39" rx="19" ry="16" fill={color} />
          <circle cx="24" cy="36" r="6" fill="#fef9c3" />
          <circle cx="40" cy="36" r="6" fill="#fef9c3" />
          <circle cx="24" cy="36" r="2.6" fill="#18181b" />
          <circle cx="40" cy="36" r="2.6" fill="#18181b" />
          <path d="M30 40 L34 40 L32 45 Z" fill="#f59e0b" />
        </g>
      );
    case 'chick':
    case 'duck':
      return (
        <g>
          <path d="M30 22 Q32 14 35 22" stroke={dark} strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="32" cy="39" rx="19" ry="16" fill={color} />
          <circle cx="24" cy="35" r="2.4" fill="#18181b" />
          <circle cx="40" cy="35" r="2.4" fill="#18181b" />
          <ellipse cx="32" cy="41" rx="5.5" ry="3.2" fill="#f97316" />
        </g>
      );
    case 'frog':
      return (
        <g>
          <circle cx="22" cy="23" r="6.5" fill={color} />
          <circle cx="42" cy="23" r="6.5" fill={color} />
          <circle cx="22" cy="23" r="3.5" fill="#ffffff" />
          <circle cx="42" cy="23" r="3.5" fill="#ffffff" />
          <circle cx="22" cy="23" r="1.8" fill="#18181b" />
          <circle cx="42" cy="23" r="1.8" fill="#18181b" />
          <ellipse cx="32" cy="40" rx="20" ry="15" fill={color} />
          <path d="M23 42 Q32 49 41 42" stroke="#14532d" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'turtle':
      return (
        <g>
          <ellipse cx="32" cy="39" rx="20" ry="16" fill={color} />
          <path d="M16 38 Q32 24 48 38" stroke={dark} strokeWidth="2.5" fill="none" />
          <circle cx="24" cy="37" r="2.4" fill="#18181b" />
          <circle cx="40" cy="37" r="2.4" fill="#18181b" />
          <path d="M28 44 Q32 47 36 44" stroke="#18181b" strokeWidth="1.8" fill="none" />
        </g>
      );
    case 'octopus':
      return (
        <g>
          <ellipse cx="32" cy="35" rx="18" ry="15" fill={color} />
          <circle cx="18" cy="50" r="4" fill={dark} />
          <circle cx="27" cy="52" r="4" fill={dark} />
          <circle cx="37" cy="52" r="4" fill={dark} />
          <circle cx="46" cy="50" r="4" fill={dark} />
          <circle cx="25" cy="35" r="2.5" fill="#18181b" />
          <circle cx="39" cy="35" r="2.5" fill="#18181b" />
        </g>
      );
    case 'shark':
      return (
        <g>
          <path d="M32 10 L26 24 L38 24 Z" fill={dark} />
          <ellipse cx="32" cy="39" rx="20" ry="16" fill={color} />
          <ellipse cx="32" cy="45" rx="14" ry="8" fill="#ffffff" />
          <circle cx="24" cy="35" r="2.4" fill="#18181b" />
          <circle cx="40" cy="35" r="2.4" fill="#18181b" />
          <path d="M24 43 L27 46 L30 43 L33 46 L36 43 L39 46" stroke="#18181b" strokeWidth="1.5" fill="none" />
        </g>
      );
    case 'bee':
    case 'butterfly':
      return (
        <g>
          <ellipse cx="14" cy="32" rx="8" ry="6" fill={light} opacity="0.85" />
          <ellipse cx="50" cy="32" rx="8" ry="6" fill={light} opacity="0.85" />
          <ellipse cx="32" cy="39" rx="18" ry="15" fill={color} />
          {animal === 'bee' && (
            <path d="M16 36 L48 36 M17 43 L47 43" stroke="#18181b" strokeWidth="3" />
          )}
          <circle cx="25" cy="34" r="2.4" fill="#18181b" />
          <circle cx="39" cy="34" r="2.4" fill="#18181b" />
        </g>
      );
    case 'alien':
      return (
        <g>
          <path d="M32 12 L32 23" stroke={color} strokeWidth="3" />
          <circle cx="32" cy="11" r="3.5" fill="#fde047" />
          <ellipse cx="32" cy="39" rx="19" ry="16" fill={color} />
          <ellipse cx="24" cy="36" rx="4.5" ry="6" transform="rotate(-15 24 36)" fill="#09090b" />
          <ellipse cx="40" cy="36" rx="4.5" ry="6" transform="rotate(15 40 36)" fill="#09090b" />
          <circle cx="23" cy="34" r="1.4" fill="#ffffff" />
          <circle cx="39" cy="34" r="1.4" fill="#ffffff" />
        </g>
      );
    case 'ghost':
    default:
      return (
        <g>
          <path
            d="M15 51 L15 32 A17 17 0 0 1 49 32 L49 51 L43 46 L38 51 L32 46 L26 51 L21 46 Z"
            fill={color}
          />
          <circle cx="25" cy="33" r="2.6" fill="#09090b" />
          <circle cx="39" cy="33" r="2.6" fill="#09090b" />
          <ellipse cx="32" cy="39" rx="2.8" ry="3.8" fill="#09090b" />
        </g>
      );
  }
}

function renderOutfitLayer(outfit: PetOutfitId) {
  switch (outfit) {
    case 'none':
      return null;
    // === 1. หมวก & ศีรษะ ===
    case 'crown_gold':
      return <path d="M21 22 L21 11 L27 17 L32 9 L37 17 L43 11 L43 22 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />;
    case 'tiara_princess':
      return (
        <g>
          <path d="M22 22 L25 14 L32 10 L39 14 L42 22 Z" fill="#f472b6" stroke="#db2777" strokeWidth="1.2" />
          <circle cx="32" cy="15" r="2.2" fill="#38bdf8" />
        </g>
      );
    case 'witch_hat':
      return (
        <g>
          <ellipse cx="32" cy="22" rx="18" ry="3.5" fill="#581c87" />
          <path d="M22 22 L33 4 L42 22 Z" fill="#6b21a8" />
          <rect x="23" y="19" width="18" height="3" fill="#f59e0b" />
        </g>
      );
    case 'wizard_hat':
      return (
        <g>
          <ellipse cx="32" cy="22" rx="18" ry="3.5" fill="#1d4ed8" />
          <path d="M22 22 L31 4 L42 22 Z" fill="#2563eb" />
          <circle cx="31" cy="14" r="2" fill="#fde047" />
        </g>
      );
    case 'cowboy_hat':
      return (
        <g>
          <ellipse cx="32" cy="21" rx="19" ry="4" fill="#92400e" />
          <path d="M22 21 Q24 10 32 12 Q40 10 42 21 Z" fill="#b45309" />
        </g>
      );
    case 'pirate_hat':
      return (
        <g>
          <path d="M14 22 Q32 7 50 22 L45 24 L19 24 Z" fill="#18181b" />
          <circle cx="32" cy="17" r="2.5" fill="#ffffff" />
        </g>
      );
    case 'chef_hat':
      return (
        <g>
          <rect x="23" y="17" width="18" height="6" fill="#ffffff" stroke="#d4d4d8" />
          <circle cx="24" cy="13" r="5" fill="#ffffff" />
          <circle cx="32" cy="11" r="6" fill="#ffffff" />
          <circle cx="40" cy="13" r="5" fill="#ffffff" />
        </g>
      );
    case 'santa_hat':
      return (
        <g>
          <path d="M21 21 Q32 6 46 16 L41 21 Z" fill="#dc2626" />
          <rect x="20" y="19" width="24" height="4.5" rx="2" fill="#ffffff" />
          <circle cx="47" cy="16" r="3.5" fill="#ffffff" />
        </g>
      );
    case 'party_hat':
      return (
        <g>
          <path d="M24 22 L32 6 L40 22 Z" fill="#ec4899" />
          <circle cx="32" cy="6" r="2.5" fill="#fde047" />
        </g>
      );
    case 'baseball_cap':
      return (
        <g>
          <path d="M21 22 A11 10 0 0 1 43 22 Z" fill="#ef4444" />
          <rect x="30" y="19" width="16" height="3.5" rx="1.5" fill="#b91c1c" />
        </g>
      );
    case 'beanie_knit':
      return (
        <g>
          <path d="M20 22 A12 11 0 0 1 44 22 Z" fill="#0d9488" />
          <circle cx="32" cy="10" r="3" fill="#5eead4" />
        </g>
      );
    case 'astronaut_helmet':
      return <circle cx="32" cy="36" r="23" fill="rgba(186, 230, 253, 0.25)" stroke="#e2e8f0" strokeWidth="2.5" />;
    case 'viking_helmet':
      return (
        <g>
          <path d="M21 22 A11 10 0 0 1 43 22 Z" fill="#64748b" />
          <path d="M21 18 Q13 13 15 7" stroke="#fef3c7" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M43 18 Q51 13 49 7" stroke="#fef3c7" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'frog_hood':
      return (
        <g>
          <circle cx="24" cy="16" r="4.5" fill="#22c55e" />
          <circle cx="40" cy="16" r="4.5" fill="#22c55e" />
          <circle cx="24" cy="16" r="2" fill="#ffffff" />
          <circle cx="40" cy="16" r="2" fill="#ffffff" />
        </g>
      );
    case 'bunny_ears_band':
      return (
        <g>
          <ellipse cx="24" cy="11" rx="3.5" ry="10" fill="#ffffff" stroke="#e4e4e7" />
          <ellipse cx="40" cy="11" rx="3.5" ry="10" fill="#ffffff" stroke="#e4e4e7" />
          <ellipse cx="24" cy="11" rx="1.6" ry="7" fill="#f472b6" />
          <ellipse cx="40" cy="11" rx="1.6" ry="7" fill="#f472b6" />
        </g>
      );
    case 'cat_ears_band':
      return (
        <g>
          <path d="M18 22 L16 11 L26 19 Z" fill="#18181b" />
          <path d="M46 22 L48 11 L38 19 Z" fill="#18181b" />
          <path d="M19 20 L18 14 L24 19 Z" fill="#ec4899" />
          <path d="M45 20 L46 14 L40 19 Z" fill="#ec4899" />
        </g>
      );
    case 'gaming_headset':
      return (
        <g>
          <path d="M13 35 A19 20 0 0 1 51 35" stroke="#18181b" strokeWidth="3.5" fill="none" />
          <rect x="10" y="30" width="5" height="11" rx="2" fill="#a855f7" />
          <rect x="49" y="30" width="5" height="11" rx="2" fill="#22d3ee" />
        </g>
      );
    case 'giant_bow':
      return (
        <g>
          <path d="M32 18 L21 11 L21 25 Z" fill="#ef4444" />
          <path d="M32 18 L43 11 L43 25 Z" fill="#ef4444" />
          <circle cx="32" cy="18" r="3" fill="#b91c1c" />
        </g>
      );
    case 'flower_clip':
      return (
        <g transform="translate(43, 21)">
          <circle cx="0" cy="0" r="5" fill="#fb7185" />
          <circle cx="0" cy="0" r="2" fill="#fde047" />
        </g>
      );
    case 'angel_halo':
      return <ellipse cx="32" cy="11" rx="11" ry="3" fill="none" stroke="#fde047" strokeWidth="2.5" />;
    case 'devil_horns':
      return (
        <g>
          <path d="M21 21 L17 11 L26 18 Z" fill="#dc2626" />
          <path d="M43 21 L47 11 L38 18 Z" fill="#dc2626" />
        </g>
      );
    case 'sprout_leaf':
      return (
        <g>
          <path d="M32 22 L32 13" stroke="#16a34a" strokeWidth="2" />
          <ellipse cx="28" cy="13" rx="4" ry="2.2" transform="rotate(-20 28 13)" fill="#4ade80" />
          <ellipse cx="36" cy="13" rx="4" ry="2.2" transform="rotate(20 36 13)" fill="#4ade80" />
        </g>
      );

    // === 2. เสื้อผ้า & คอสเพลย์ ===
    case 'tuxedo':
      return (
        <g>
          <path d="M16 49 Q32 45 48 49 L46 56 L18 56 Z" fill="#18181b" />
          <path d="M27 48 L32 55 L37 48 Z" fill="#ffffff" />
          <path d="M29 48 L35 50 L35 46 L29 50 Z" fill="#ef4444" />
        </g>
      );
    case 'maid_dress':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L47 56 L17 56 Z" fill="#18181b" />
          <rect x="24" y="47" width="16" height="9" fill="#ffffff" />
        </g>
      );
    case 'seifuku':
    case 'sailor_suit':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill={outfit === 'seifuku' ? '#1e3a8a' : '#f8fafc'} />
          <path d="M24 47 L32 54 L40 47" stroke="#38bdf8" strokeWidth="2" fill="none" />
          <path d="M30 50 L34 50 L32 55 Z" fill="#ef4444" />
        </g>
      );
    case 'kimono':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#f43f5e" />
          <path d="M25 47 L35 56 M39 47 L29 56" stroke="#fde047" strokeWidth="2.5" />
        </g>
      );
    case 'yukata_blue':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#0284c7" />
          <path d="M25 47 L35 56 M39 47 L29 56" stroke="#ffffff" strokeWidth="2.5" />
        </g>
      );
    case 'ninja_suit':
      return (
        <g>
          <rect x="15" y="38" width="34" height="17" rx="6" fill="#18181b" />
          <rect x="16" y="27" width="32" height="4" fill="#dc2626" />
        </g>
      );
    case 'samurai_armor':
      return (
        <g>
          <path d="M15 48 L49 48 L47 56 L17 56 Z" fill="#991b1b" />
          <path d="M20 51 L44 51" stroke="#fbbf24" strokeWidth="2" />
        </g>
      );
    case 'knight_armor':
      return (
        <g>
          <path d="M15 48 L49 48 L47 56 L17 56 Z" fill="#94a3b8" />
          <path d="M32 48 L32 56" stroke="#475569" strokeWidth="2" />
        </g>
      );
    case 'superhero_cape':
      return (
        <g>
          <path d="M14 46 L9 57 L55 57 L50 46 Z" fill="#dc2626" />
          <rect x="17" y="33" width="30" height="5" rx="2" fill="#dc2626" />
        </g>
      );
    case 'vampire_cape':
      return <path d="M13 42 L10 56 L54 56 L51 42 L44 48 L20 48 Z" fill="#31102f" stroke="#dc2626" strokeWidth="1.2" />;
    case 'street_hoodie':
      return (
        <g>
          <path d="M15 48 Q32 45 49 48 L47 56 L17 56 Z" fill="#7c3aed" />
          <path d="M28 48 L28 54 M36 48 L36 54" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      );
    case 'varsity_jacket':
      return (
        <g>
          <path d="M15 48 Q32 45 49 48 L47 56 L17 56 Z" fill="#dc2626" />
          <rect x="28" y="47" width="8" height="9" fill="#ffffff" />
        </g>
      );
    case 'cozy_sweater':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#f59e0b" />
          <path d="M18 52 L46 52" stroke="#fef3c7" strokeWidth="2" />
        </g>
      );
    case 'denim_overalls':
      return (
        <g>
          <rect x="20" y="48" width="24" height="8" fill="#2563eb" />
          <rect x="21" y="45" width="3" height="5" fill="#1d4ed8" />
          <rect x="40" y="45" width="3" height="5" fill="#1d4ed8" />
        </g>
      );
    case 'hawaiian_shirt':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#06b6d4" />
          <circle cx="24" cy="51" r="2" fill="#fde047" />
          <circle cx="38" cy="52" r="2" fill="#fb7185" />
        </g>
      );
    case 'doctor_coat':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#ffffff" stroke="#cbd5e1" />
          <path d="M25 47 Q32 54 39 47" stroke="#0284c7" strokeWidth="1.8" fill="none" />
        </g>
      );
    case 'police_uniform':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#1e3a8a" />
          <circle cx="25" cy="51" r="2" fill="#fbbf24" />
        </g>
      );
    case 'firefighter':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#b91c1c" />
          <rect x="17" y="51" width="30" height="2.5" fill="#fde047" />
        </g>
      );
    case 'chef_apron':
      return (
        <g>
          <rect x="21" y="47" width="22" height="9" rx="2" fill="#ffffff" stroke="#cbd5e1" />
          <path d="M26 51 L38 51" stroke="#94a3b8" strokeWidth="1.5" />
        </g>
      );
    case 'prison_stripes':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#ffffff" />
          <path d="M17 50 L47 50 M18 54 L46 54" stroke="#18181b" strokeWidth="2.2" />
        </g>
      );
    case 'cheerleader':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#ec4899" />
          <circle cx="14" cy="51" r="4.5" fill="#fde047" />
          <circle cx="50" cy="51" r="4.5" fill="#fde047" />
        </g>
      );
    case 'bee_costume':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#facc15" />
          <path d="M17 51 L47 51" stroke="#18181b" strokeWidth="2.5" />
        </g>
      );
    case 'strawberry_suit':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#e11d48" />
          <circle cx="24" cy="51" r="1" fill="#fef08a" />
          <circle cx="32" cy="53" r="1" fill="#fef08a" />
          <circle cx="40" cy="51" r="1" fill="#fef08a" />
        </g>
      );
    case 'dino_onesie':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#16a34a" />
          <path d="M29 19 L32 13 L35 19 Z" fill="#fbbf24" />
        </g>
      );
    case 'shark_onesie':
      return (
        <g>
          <path d="M16 48 Q32 45 48 48 L46 56 L18 56 Z" fill="#0284c7" />
          <path d="M28 21 L32 12 L36 21 Z" fill="#0284c7" />
        </g>
      );

    // === 3. แว่นตา & หน้ากาก ===
    case 'thug_glasses':
      return (
        <g>
          <rect x="17" y="33" width="13" height="5" fill="#09090b" />
          <rect x="34" y="33" width="13" height="5" fill="#09090b" />
          <rect x="30" y="34" width="4" height="2" fill="#09090b" />
          <rect x="19" y="34" width="3" height="1.5" fill="#ffffff" />
          <rect x="36" y="34" width="3" height="1.5" fill="#ffffff" />
        </g>
      );
    case 'round_glasses':
      return (
        <g>
          <circle cx="24" cy="36" r="5.5" fill="none" stroke="#18181b" strokeWidth="1.8" />
          <circle cx="40" cy="36" r="5.5" fill="none" stroke="#18181b" strokeWidth="1.8" />
          <line x1="29.5" y1="36" x2="34.5" y2="36" stroke="#18181b" strokeWidth="1.8" />
        </g>
      );
    case 'heart_glasses':
      return (
        <g>
          <circle cx="24" cy="36" r="5.5" fill="#ec4899" opacity="0.85" />
          <circle cx="40" cy="36" r="5.5" fill="#ec4899" opacity="0.85" />
          <line x1="29" y1="36" x2="35" y2="36" stroke="#db2777" strokeWidth="2" />
        </g>
      );
    case 'star_glasses':
      return (
        <g>
          <polygon points="24,30 26,34 30,34 27,37 28,41 24,39 20,41 21,37 18,34 22,34" fill="#facc15" />
          <polygon points="40,30 42,34 46,34 43,37 44,41 40,39 36,41 37,37 34,34 38,34" fill="#facc15" />
        </g>
      );
    case 'cyber_visor':
      return <rect x="16" y="32" width="32" height="7" rx="3" fill="rgba(34, 211, 238, 0.75)" stroke="#06b6d4" strokeWidth="1.5" />;
    case 'vr_headset':
      return (
        <g>
          <rect x="15" y="30" width="34" height="11" rx="4" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
          <rect x="18" y="33" width="28" height="5" rx="2" fill="#0f172a" />
        </g>
      );
    case 'pirate_eyepatch':
      return (
        <g>
          <line x1="15" y1="30" x2="49" y2="38" stroke="#18181b" strokeWidth="1.8" />
          <circle cx="24" cy="35" r="5" fill="#18181b" />
        </g>
      );
    case 'monocle':
      return (
        <g>
          <circle cx="40" cy="36" r="5.5" fill="rgba(255,255,255,0.2)" stroke="#fbbf24" strokeWidth="1.8" />
          <path d="M45.5 36 Q48 44 45 50" stroke="#fbbf24" strokeWidth="1.2" fill="none" />
        </g>
      );
    case 'face_mask':
      return <rect x="22" y="39" width="20" height="10" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />;
    case 'kitsune_mask':
      return (
        <g transform="translate(41, 18) scale(0.45)">
          <path d="M14 28 L10 9 L28 19 Z" fill="#ffffff" />
          <path d="M50 28 L54 9 L36 19 Z" fill="#ffffff" />
          <ellipse cx="32" cy="36" rx="18" ry="15" fill="#ffffff" stroke="#dc2626" strokeWidth="3" />
        </g>
      );
    case 'clown_nose':
      return <circle cx="32" cy="41" r="4.5" fill="#ef4444" />;
    case 'blush_stickers':
      return (
        <g>
          <ellipse cx="19" cy="41" rx="4" ry="2.2" fill="#fb7185" opacity="0.8" />
          <ellipse cx="45" cy="41" rx="4" ry="2.2" fill="#fb7185" opacity="0.8" />
        </g>
      );

    // === 4. ปลอกคอ & ผ้าพันคอ ===
    case 'red_scarf':
      return (
        <g>
          <rect x="17" y="46" width="30" height="5" rx="2.5" fill="#dc2626" />
          <rect x="37" y="49" width="6" height="9" rx="1.5" fill="#b91c1c" />
        </g>
      );
    case 'striped_scarf':
      return (
        <g>
          <rect x="17" y="46" width="30" height="5" rx="2.5" fill="#16a34a" />
          <rect x="23" y="46" width="4" height="5" fill="#ef4444" />
          <rect x="35" y="46" width="4" height="5" fill="#ef4444" />
        </g>
      );
    case 'bell_collar':
      return (
        <g>
          <rect x="18" y="47" width="28" height="4" rx="2" fill="#ef4444" />
          <circle cx="32" cy="50" r="3.2" fill="#fbbf24" stroke="#b45309" strokeWidth="1" />
        </g>
      );
    case 'punk_collar':
      return (
        <g>
          <rect x="18" y="47" width="28" height="4" rx="2" fill="#18181b" />
          <path d="M23 47 L24 44 L25 47 M31 47 L32 44 L33 47 M39 47 L40 44 L41 47" stroke="#e2e8f0" strokeWidth="1.5" />
        </g>
      );
    case 'heart_collar':
      return (
        <g>
          <rect x="18" y="47" width="28" height="4" rx="2" fill="#ec4899" />
          <circle cx="32" cy="50" r="3" fill="#fbcfe8" />
        </g>
      );
    case 'business_tie':
      return <path d="M30 47 L34 47 L35 55 L32 58 L29 55 Z" fill="#1d4ed8" />;
    case 'bowtie_red':
      return (
        <g>
          <path d="M32 49 L25 46 L25 52 Z" fill="#ef4444" />
          <path d="M32 49 L39 46 L39 52 Z" fill="#ef4444" />
          <circle cx="32" cy="49" r="2" fill="#991b1b" />
        </g>
      );
    case 'gold_chain':
      return <path d="M20 47 Q32 55 44 47" stroke="#fbbf24" strokeWidth="3" fill="none" strokeDasharray="3 1" />;
    case 'pearl_necklace':
      return <path d="M20 47 Q32 54 44 47" stroke="#ffffff" strokeWidth="3.5" fill="none" strokeDasharray="1 3" strokeLinecap="round" />;
    case 'lei_flowers':
      return (
        <g>
          <circle cx="22" cy="49" r="3" fill="#f472b6" />
          <circle cx="28" cy="51" r="3" fill="#fde047" />
          <circle cx="36" cy="51" r="3" fill="#38bdf8" />
          <circle cx="42" cy="49" r="3" fill="#fb7185" />
        </g>
      );

    // === 5. ปีก อาวุธ & ของถือ ===
    case 'angel_wings':
      return (
        <g>
          <path d="M14 38 Q3 28 8 44 Q11 46 15 43 Z" fill="#ffffff" stroke="#e2e8f0" />
          <path d="M50 38 Q61 28 56 44 Q53 46 49 43 Z" fill="#ffffff" stroke="#e2e8f0" />
        </g>
      );
    case 'bat_wings':
      return (
        <g>
          <path d="M14 38 Q3 26 6 43 L11 41 L14 44 Z" fill="#31102f" />
          <path d="M50 38 Q61 26 58 43 L53 41 L50 44 Z" fill="#31102f" />
        </g>
      );
    case 'fairy_wings':
      return (
        <g>
          <ellipse cx="10" cy="36" rx="6" ry="9" transform="rotate(-20 10 36)" fill="rgba(192, 132, 252, 0.65)" stroke="#e879f9" />
          <ellipse cx="54" cy="36" rx="6" ry="9" transform="rotate(20 54 36)" fill="rgba(192, 132, 252, 0.65)" stroke="#e879f9" />
        </g>
      );
    case 'jetpack':
      return (
        <g>
          <rect x="9" y="34" width="5" height="14" rx="2" fill="#64748b" />
          <rect x="50" y="34" width="5" height="14" rx="2" fill="#64748b" />
          <path d="M10 48 L11.5 54 L13 48 Z" fill="#f97316" />
          <path d="M51 48 L52.5 54 L54 48 Z" fill="#f97316" />
        </g>
      );
    case 'katana_back':
      return (
        <g>
          <line x1="14" y1="50" x2="50" y2="18" stroke="#cbd5e1" strokeWidth="3" />
          <line x1="44" y1="23" x2="51" y2="17" stroke="#dc2626" strokeWidth="4" />
        </g>
      );
    case 'magic_wand':
      return (
        <g>
          <line x1="47" y1="52" x2="55" y2="34" stroke="#78350f" strokeWidth="2.5" />
          <circle cx="55" cy="33" r="4" fill="#fde047" />
        </g>
      );
    case 'trident_gold':
      return (
        <g>
          <line x1="52" y1="54" x2="52" y2="24" stroke="#fbbf24" strokeWidth="2.5" />
          <path d="M48 24 L48 18 M52 24 L52 16 M56 24 L56 18 M48 24 L56 24" stroke="#fbbf24" strokeWidth="2" fill="none" />
        </g>
      );
    case 'boba_tea':
      return (
        <g transform="translate(47, 38)">
          <rect x="0" y="3" width="8" height="11" rx="1.5" fill="#d97706" stroke="#ffffff" strokeWidth="1" />
          <line x1="4" y1="0" x2="4" y2="6" stroke="#18181b" strokeWidth="1.5" />
        </g>
      );
    case 'gamepad_item':
      return (
        <g transform="translate(22, 46)">
          <rect x="0" y="0" width="20" height="9" rx="4" fill="#18181b" stroke="#64748b" />
          <circle cx="5" cy="4.5" r="1.5" fill="#38bdf8" />
          <circle cx="15" cy="4.5" r="1.5" fill="#f43f5e" />
        </g>
      );
    case 'balloon_red':
      return (
        <g>
          <path d="M51 39 Q54 30 53 22" stroke="#cbd5e1" strokeWidth="1.2" fill="none" />
          <ellipse cx="53" cy="16" rx="5.5" ry="7" fill="#ef4444" />
        </g>
      );
    default:
      return null;
  }
}

export default function PetVisual({
  animal,
  color,
  outfit,
  size = 44,
}: {
  animal: AnimalType;
  color: string;
  outfit: PetOutfitId;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      style={{
        filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.45))',
        userSelect: 'none',
        pointerEvents: 'none',
        overflow: 'visible',
        display: 'block',
      }}
    >
      {renderAnimalBody(animal, color)}
      {renderOutfitLayer(outfit)}
    </svg>
  );
}
