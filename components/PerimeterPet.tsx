'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ANIMALS_LIST, MemberPet } from '../types/member';
import PetVisual from './PetVisual';

export default function PerimeterPet({
  pet,
  accentColor = '#a855f7',
}: {
  pet?: MemberPet;
  accentColor?: string;
}) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({
    x: 40,
    y: 0,
    rotate: 0,
    flipX: false,
    wiggle: 0,
  });
  const [hovered, setHovered] = useState(false);
  const [reaction, setReaction] = useState<string | null>(null);
  const [hearts, setHearts] = useState<number[]>([]);

  useEffect(() => {
    if (!pet?.enabled) return;

    const parent = anchorRef.current?.parentElement;
    if (!parent) return;

    let width = parent.offsetWidth || 300;
    let height = parent.offsetHeight || 210;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = entry.contentRect.width || parent.offsetWidth;
        height = entry.contentRect.height || parent.offsetHeight;
      }
    });
    resizeObserver.observe(parent);

    let distance = Math.random() * 140;
    let direction = 1;
    let lastTime = performance.now();
    let frameId: number;

    const speed = Math.max(15, Math.min(90, pet.speed || 38));
    const mode = pet.patrolMode || 'around';

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!hovered) {
        distance += speed * dt * direction;
      }

      const wiggle = hovered ? 0 : Math.sin(now * 0.015) * 8;

      if (mode === 'top-bottom') {
        const minX = 24;
        const maxX = Math.max(minX + 10, width - 24);
        if (distance >= maxX) {
          distance = maxX;
          direction = -1;
        } else if (distance <= minX) {
          distance = minX;
          direction = 1;
        }
        setPos({
          x: distance,
          y: 0,
          rotate: 0,
          flipX: direction === -1,
          wiggle,
        });
      } else if (mode === 'sides') {
        const trackLen = Math.max(40, height - 36);
        const total = trackLen * 2;
        const d = ((distance % total) + total) % total;

        if (d < trackLen) {
          setPos({
            x: width,
            y: 18 + d,
            rotate: 90,
            flipX: false,
            wiggle,
          });
        } else {
          const leftY = trackLen - (d - trackLen);
          setPos({
            x: 0,
            y: 18 + leftY,
            rotate: -90,
            flipX: false,
            wiggle,
          });
        }
      } else {
        // ปีนรอบขอบกรอบการ์ดทั้ง 4 ด้าน (บน -> ขวา -> ล่าง -> ซ้าย)
        const w = Math.max(60, width);
        const h = Math.max(60, height);
        const perimeter = 2 * w + 2 * h;
        const d = ((distance % perimeter) + perimeter) % perimeter;

        if (d < w) {
          setPos({
            x: d,
            y: 0,
            rotate: 0,
            flipX: false,
            wiggle,
          });
        } else if (d < w + h) {
          setPos({
            x: w,
            y: d - w,
            rotate: 90,
            flipX: false,
            wiggle,
          });
        } else if (d < 2 * w + h) {
          setPos({
            x: w - (d - (w + h)),
            y: h,
            rotate: 180,
            flipX: false,
            wiggle,
          });
        } else {
          setPos({
            x: 0,
            y: h - (d - (2 * w + h)),
            rotate: -90,
            flipX: false,
            wiggle,
          });
        }
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
    };
  }, [pet?.enabled, pet?.speed, pet?.patrolMode, hovered]);

  if (!pet || !pet.enabled) return null;

  const animalMeta = ANIMALS_LIST.find((a) => a.id === pet.animal);
  const displayQuote =
    reaction || pet.quote?.trim() || animalMeta?.defaultQuote || 'สวัสดี! 👋';

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const id = Date.now() + Math.random();
    setHearts((prev) => [...prev, id]);
    setReaction('งื้ออ~ ชอบให้ลูบหัว ❤️');

    setTimeout(() => {
      setHearts((prev) => prev.filter((item) => item !== id));
    }, 950);

    setTimeout(() => {
      setReaction(null);
    }, 2200);
  };

  return (
    <div
      ref={anchorRef}
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        transform: 'translate(-50%, -50%)',
      }}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title="คลิกลูบหัวสัตว์เลี้ยง"
      className="absolute z-30 cursor-pointer select-none"
    >
      <style>{`
        @keyframes petHeartRise {
          0% { opacity: 1; transform: translateY(0) scale(0.8); }
          100% { opacity: 0; transform: translateY(-28px) scale(1.3); }
        }
      `}</style>

      {/* กล่องคำพูด */}
      {(hovered || reaction) && (
        <div
          style={{ borderColor: accentColor }}
          className="absolute -top-11 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-xl bg-zinc-950/95 border text-[11px] text-white whitespace-nowrap shadow-xl pointer-events-none z-40"
        >
          {displayQuote}
        </div>
      )}

      {/* หัวใจลอยตอนกดลูบหัว */}
      {hearts.map((id) => (
        <span
          key={id}
          style={{ animation: 'petHeartRise 0.9s ease-out forwards' }}
          className="absolute -top-6 left-1/2 -translate-x-1/2 text-sm pointer-events-none"
        >
          ❤️
        </span>
      ))}

      {/* ตัวสัตว์เลี้ยงที่ปีนหมุนตามขอบการ์ด */}
      <div
        style={{
          transform: `rotate(${pos.rotate + pos.wiggle}deg) scaleX(${
            pos.flipX ? -1 : 1
          })`,
        }}
        className="transition-transform duration-75"
      >
        <PetVisual
          animal={pet.animal}
          color={pet.color || '#f97316'}
          outfit={pet.outfit || 'none'}
          size={44}
        />
      </div>

      {/* ป้ายชื่อสัตว์เลี้ยง */}
      {pet.name && (
        <div
          style={{
            backgroundColor: 'rgba(9, 9, 11, 0.88)',
            borderColor: `${accentColor}88`,
          }}
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded-full border text-[9px] font-medium text-white whitespace-nowrap shadow pointer-events-none"
        >
          {pet.name}
        </div>
      )}
    </div>
  );
}
