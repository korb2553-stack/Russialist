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
        position: 'absolute',
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        transform: 'translate(-50%, -50%)',
        zIndex: 30,
        cursor: 'pointer',
        userSelect: 'none',
      }}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title="คลิกลูบหัวสัตว์เลี้ยง"
    >
      <style>{`
        @keyframes petHeartRise {
          0% { opacity: 1; transform: translate(-50%, 0) scale(0.8); }
          100% { opacity: 0; transform: translate(-50%, -28px) scale(1.3); }
        }
      `}</style>

      {/* กล่องคำพูด */}
      {(hovered || reaction) && (
        <div
          style={{
            position: 'absolute',
            top: -42,
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '4px 10px',
            borderRadius: 12,
            background: 'rgba(9, 9, 11, 0.95)',
            border: `1px solid ${accentColor}`,
            fontSize: 11,
            color: '#ffffff',
            whiteSpace: 'nowrap',
            boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
            pointerEvents: 'none',
            zIndex: 40,
          }}
        >
          {displayQuote}
        </div>
      )}

      {/* หัวใจลอยตอนกดลูบหัว */}
      {hearts.map((id) => (
        <span
          key={id}
          style={{
            position: 'absolute',
            top: -24,
            left: '50%',
            fontSize: 14,
            pointerEvents: 'none',
            animation: 'petHeartRise 0.9s ease-out forwards',
          }}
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
          transition: 'transform 75ms linear',
        }}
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
            position: 'absolute',
            bottom: -12,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(9, 9, 11, 0.88)',
            border: `1px solid ${accentColor}88`,
            padding: '1px 7px',
            borderRadius: 999,
            fontSize: 9,
            fontWeight: 600,
            color: '#ffffff',
            whiteSpace: 'nowrap',
            boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
            pointerEvents: 'none',
          }}
        >
          {pet.name}
        </div>
      )}
    </div>
  );
}
