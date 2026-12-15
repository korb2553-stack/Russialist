'use client';

import React, { useMemo, useState } from 'react';
import {
  ANIMALS_LIST,
  DEFAULT_MEMBER_PET,
  MemberPet,
  OutfitCategory,
  PET_COLORS_LIST,
  PET_OUTFITS_LIST,
  PatrolMode,
} from '../types/member';
import PetVisual from './PetVisual';

const OUTFIT_TABS: Array<{ id: OutfitCategory; label: string }> = [
  { id: 'all', label: 'ทั้งหมด (80)' },
  { id: 'hat', label: 'หมวก & ศีรษะ' },
  { id: 'clothing', label: 'เสื้อผ้า & คอสเพลย์' },
  { id: 'eyewear', label: 'แว่นตา & หน้ากาก' },
  { id: 'neck', label: 'ปลอกคอ & ผ้าพันคอ' },
  { id: 'back_item', label: 'ปีก & ของถือ' },
];

const PATROL_OPTIONS: Array<{ id: PatrolMode; label: string; desc: string }> = [
  { id: 'around', label: 'ปีนรอบกรอบ 4 ด้าน', desc: 'บน → ขวา → ล่าง → ซ้าย' },
  { id: 'sides', label: 'ปีนขอบซ้าย-ขวา', desc: 'ไต่ขึ้นลงเฉพาะด้านข้าง' },
  { id: 'top-bottom', label: 'เดินบนขอบการ์ด', desc: 'เดินไปกลับซ้าย-ขวาด้านบน' },
];

export default function PetEditorSection({
  value,
  onChange,
  accentColor = '#38bdf8',
}: {
  value?: Partial<MemberPet>;
  onChange: (nextPet: MemberPet) => void;
  accentColor?: string;
}) {
  const pet: MemberPet = {
    ...DEFAULT_MEMBER_PET,
    ...(value || {}),
  };

  const [outfitTab, setOutfitTab] = useState<OutfitCategory>('all');
  const [outfitQuery, setOutfitQuery] = useState('');

  const updatePet = (patch: Partial<MemberPet>) => {
    onChange({
      ...pet,
      ...patch,
    });
  };

  const filteredOutfits = useMemo(() => {
    const q = outfitQuery.trim().toLowerCase();
    return PET_OUTFITS_LIST.filter((item) => {
      const matchCat = outfitTab === 'all' || item.category === outfitTab;
      const matchSearch =
        !q ||
        item.label.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [outfitTab, outfitQuery]);

  const currentAnimalMeta = ANIMALS_LIST.find((a) => a.id === pet.animal);

  return (
    <div
      style={{
        marginTop: 18,
        padding: 16,
        borderRadius: 16,
        background: 'rgba(15, 17, 25, 0.85)',
        border: `1px solid ${pet.enabled ? `${accentColor}66` : 'rgba(255,255,255,0.1)'}`,
      }}
    >
      {/* หัวข้อ + สวิตช์เปิดปิด */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#ffffff' }}>
            🐾 ระบบสัตว์เลี้ยงปีนขอบการ์ด (36 ชนิด · 80 ชุดคอสตูม)
          </div>
          <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>
            เปิดใช้งานเพื่อให้สัตว์เลี้ยงเดินไต่รอบกรอบการ์ดสมาชิกและโต้ตอบเมื่อคลิกลูบหัว
          </div>
        </div>

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer',
            padding: '7px 14px',
            borderRadius: 999,
            background: pet.enabled ? `${accentColor}26` : 'rgba(255,255,255,0.06)',
            border: `1px solid ${pet.enabled ? accentColor : 'rgba(255,255,255,0.16)'}`,
            color: '#ffffff',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          <input
            type="checkbox"
            checked={!!pet.enabled}
            onChange={(e) => updatePet({ enabled: e.target.checked })}
            style={{ width: 16, height: 16, accentColor }}
          />
          <span>{pet.enabled ? 'เปิดใช้งานสัตว์เลี้ยง' : 'ปิดใช้งานอยู่'}</span>
        </label>
      </div>

      {pet.enabled && (
        <div style={{ marginTop: 16, display: 'grid', gap: 16 }}>
          {/* กล่องพรีวิวสด + ชื่อ + คำพูด */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '110px 1fr',
              gap: 14,
              alignItems: 'center',
              padding: 12,
              borderRadius: 14,
              background: 'rgba(9, 10, 15, 0.8)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 8,
                borderRadius: 12,
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <PetVisual
                animal={pet.animal}
                color={pet.color}
                outfit={pet.outfit}
                size={68}
              />
              <span
                style={{
                  marginTop: 6,
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#e4e4e7',
                }}
              >
                {pet.name || currentAnimalMeta?.label || 'สัตว์เลี้ยง'}
              </span>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              <label className="field" style={{ margin: 0 }}>
                <span>ชื่อสัตว์เลี้ยง (แสดงใต้ตัว)</span>
                <input
                  value={pet.name}
                  placeholder={`เช่น เจ้า${currentAnimalMeta?.label || 'เหมียว'}`}
                  onChange={(e) => updatePet({ name: e.target.value })}
                />
              </label>
              <label className="field" style={{ margin: 0 }}>
                <span>คำพูดเมื่อเอาเมาส์ชี้</span>
                <input
                  value={pet.quote}
                  placeholder={currentAnimalMeta?.defaultQuote || 'สวัสดี! 👋'}
                  onChange={(e) => updatePet({ quote: e.target.value })}
                />
              </label>
            </div>
          </div>

          {/* เลือกชนิดสัตว์เลี้ยง 36 ชนิด */}
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#d4d4d8',
                marginBottom: 8,
              }}
            >
              1. เลือกชนิดสัตว์เลี้ยง ({ANIMALS_LIST.length} ชนิด)
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(84px, 1fr))',
                gap: 6,
                maxHeight: 210,
                overflowY: 'auto',
                padding: 4,
              }}
            >
              {ANIMALS_LIST.map((item) => {
                const active = pet.animal === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      updatePet({
                        animal: item.id,
                        color: item.defaultColor,
                        quote: pet.quote?.trim() ? pet.quote : item.defaultQuote,
                      })
                    }
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                      padding: '8px 4px',
                      borderRadius: 10,
                      border: active
                        ? `1.5px solid ${accentColor}`
                        : '1px solid rgba(255,255,255,0.1)',
                      background: active
                        ? `${accentColor}22`
                        : 'rgba(24, 26, 36, 0.7)',
                      color: '#ffffff',
                      cursor: 'pointer',
                      fontSize: 11,
                    }}
                  >
                    <PetVisual
                      animal={item.id}
                      color={active ? pet.color : item.defaultColor}
                      outfit="none"
                      size={32}
                    />
                    <span
                      style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: '100%',
                      }}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* เลือกสีตัวสัตว์ 24 สี + Custom Color */}
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#d4d4d8',
                marginBottom: 8,
              }}
            >
              2. เลือกสีตัวสัตว์เลี้ยง
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 7,
                alignItems: 'center',
              }}
            >
              {PET_COLORS_LIST.map((c) => {
                const selected = pet.color.toLowerCase() === c.hex.toLowerCase();
                return (
                  <button
                    key={c.hex}
                    type="button"
                    title={c.name}
                    onClick={() => updatePet({ color: c.hex })}
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: '50%',
                      background: c.hex,
                      border: selected
                        ? '2.5px solid #ffffff'
                        : '1px solid rgba(255,255,255,0.28)',
                      boxShadow: selected ? `0 0 0 2px ${accentColor}` : 'none',
                      cursor: 'pointer',
                    }}
                  />
                );
              })}
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '3px 9px',
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  fontSize: 11,
                  color: '#e4e4e7',
                  cursor: 'pointer',
                }}
              >
                <span>สีกำหนดเอง</span>
                <input
                  type="color"
                  value={pet.color}
                  onChange={(e) => updatePet({ color: e.target.value })}
                  style={{
                    width: 22,
                    height: 22,
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                />
              </label>
            </div>
          </div>

          {/* เลือกชุดคอสตูม 80 ชุด */}
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
                flexWrap: 'wrap',
                marginBottom: 8,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 700, color: '#d4d4d8' }}>
                3. เลือกชุดแต่งตัว / เครื่องประดับ ({PET_OUTFITS_LIST.length} แบบ)
              </span>
              <input
                value={outfitQuery}
                onChange={(e) => setOutfitQuery(e.target.value)}
                placeholder="ค้นหาชื่อชุด เช่น มงกุฎ, สูท, แว่น..."
                style={{
                  padding: '5px 10px',
                  borderRadius: 8,
                  border: '1px solid rgba(255,255,255,0.14)',
                  background: 'rgba(9,10,15,0.85)',
                  color: '#fff',
                  fontSize: 12,
                  minWidth: 200,
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                gap: 6,
                flexWrap: 'wrap',
                marginBottom: 8,
              }}
            >
              {OUTFIT_TABS.map((tab) => {
                const active = outfitTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setOutfitTab(tab.id)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      border: active
                        ? `1px solid ${accentColor}`
                        : '1px solid rgba(255,255,255,0.12)',
                      background: active
                        ? `${accentColor}26`
                        : 'rgba(255,255,255,0.04)',
                      color: active ? '#ffffff' : '#a1a1aa',
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 1fr))',
                gap: 6,
                maxHeight: 210,
                overflowY: 'auto',
                padding: 4,
              }}
            >
              {filteredOutfits.map((item) => {
                const active = pet.outfit === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updatePet({ outfit: item.id })}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                      padding: '7px 6px',
                      borderRadius: 10,
                      border: active
                        ? `1.5px solid ${accentColor}`
                        : '1px solid rgba(255,255,255,0.1)',
                      background: active
                        ? `${accentColor}22`
                        : 'rgba(24, 26, 36, 0.7)',
                      color: '#ffffff',
                      cursor: 'pointer',
                      fontSize: 11,
                      textAlign: 'center',
                    }}
                  >
                    <PetVisual
                      animal={pet.animal}
                      color={pet.color}
                      outfit={item.id}
                      size={34}
                    />
                    <span style={{ lineHeight: 1.25 }}>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* โหมดการเดิน + สปีด */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#d4d4d8',
                  marginBottom: 6,
                }}
              >
                4. รูปแบบการปีนขอบการ์ด
              </div>
              <div style={{ display: 'grid', gap: 6 }}>
                {PATROL_OPTIONS.map((opt) => {
                  const active = pet.patrolMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updatePet({ patrolMode: opt.id })}
                      style={{
                        textAlign: 'left',
                        padding: '8px 10px',
                        borderRadius: 10,
                        border: active
                          ? `1.5px solid ${accentColor}`
                          : '1px solid rgba(255,255,255,0.1)',
                        background: active
                          ? `${accentColor}22`
                          : 'rgba(24, 26, 36, 0.7)',
                        color: '#ffffff',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ fontSize: 12, fontWeight: 600 }}>
                        {opt.label}
                      </div>
                      <div style={{ fontSize: 10, color: '#9ca3af' }}>
                        {opt.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#d4d4d8',
                  marginBottom: 6,
                }}
              >
                5. ความเร็วในการเดิน ({pet.speed} px/วินาที)
              </div>
              <div
                style={{
                  padding: 12,
                  borderRadius: 10,
                  background: 'rgba(24, 26, 36, 0.7)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <input
                  type="range"
                  min={15}
                  max={90}
                  value={pet.speed}
                  onChange={(e) =>
                    updatePet({ speed: Number(e.target.value) || 38 })
                  }
                  style={{ width: '100%', accentColor }}
                />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 11,
                    color: '#9ca3af',
                    marginTop: 4,
                  }}
                >
                  <span>ช้าชิลล์ๆ (15)</span>
                  <span>ปานกลาง (38)</span>
                  <span>วิ่งซิ่ง (90)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
