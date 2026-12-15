'use client';

import React, { useState } from 'react';
import {
  ANIMALS_LIST,
  AnimalType,
  Member,
  MemberPet,
  OutfitCategory,
  PET_COLORS_LIST,
  PET_OUTFITS_LIST,
  PatrolMode,
  PetOutfitId,
} from '../types/member';
import PetVisual from './PetVisual';

const createEmptyMember = (): Member => ({
  id: 'member_' + Date.now(),
  name: '',
  role: 'Member',
  bio: '',
  avatarUrl: '',
  themeColor: '#a855f7',
  useGradientName: false,
  gameUid: '',
  joinedAt: new Date().toISOString().slice(0, 10),
  pet: {
    enabled: true,
    animal: 'cat',
    color: '#f97316',
    outfit: 'crown_gold',
    name: '',
    quote: '',
    patrolMode: 'around',
    speed: 38,
  },
});

export default function AdminPanel({
  members,
  onSaveMembers,
  onClose,
}: {
  members: Member[];
  onSaveMembers: (updated: Member[]) => void;
  onClose: () => void;
}) {
  const [selectedId, setSelectedId] = useState<string>(members[0]?.id || '');
  const [formData, setFormData] = useState<Member>(
    members[0] || createEmptyMember()
  );
  const [animalSearch, setAnimalSearch] = useState('');
  const [outfitSearch, setOutfitSearch] = useState('');
  const [outfitCat, setOutfitCat] = useState<OutfitCategory>('all');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSelectMember = (m: Member) => {
    setSelectedId(m.id);
    setFormData(JSON.parse(JSON.stringify(m)));
  };

  const handleAddNew = () => {
    const fresh = createEmptyMember();
    setSelectedId(fresh.id);
    setFormData(fresh);
  };

  const updatePet = <K extends keyof MemberPet>(key: K, value: MemberPet[K]) => {
    setFormData((prev) => ({
      ...prev,
      pet: {
        ...prev.pet,
        [key]: value,
      },
    }));
  };

  const handleSaveCurrent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const exists = members.some((m) => m.id === formData.id);
    const updated = exists
      ? members.map((m) => (m.id === formData.id ? formData : m))
      : [...members, formData];

    onSaveMembers(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleDeleteMember = (id: string) => {
    const updated = members.filter((m) => m.id !== id);
    onSaveMembers(updated);
    if (updated.length > 0) {
      handleSelectMember(updated[0]);
    } else {
      handleAddNew();
    }
  };

  const filteredAnimals = ANIMALS_LIST.filter((a) =>
    a.label.toLowerCase().includes(animalSearch.toLowerCase())
  );

  const filteredOutfits = PET_OUTFITS_LIST.filter((o) => {
    const matchCat = outfitCat === 'all' || o.category === outfitCat;
    const matchText = o.label.toLowerCase().includes(outfitSearch.toLowerCase());
    return matchCat && matchText;
  });

  return (
    <div className="rounded-3xl bg-zinc-900/95 border border-zinc-800 p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">
            ⚙️ จัดการสมาชิก & สัตว์เลี้ยงประจำการ์ด
          </h2>
          <p className="text-xs text-zinc-400">
            เลือกสัตว์ 36 ชนิด ปรับสี และแต่งตัว 80 ชุดแยกให้สมาชิกแต่ละคน
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm text-white transition"
        >
          ปิดหน้าแอดมิน
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* แถบซ้าย: รายชื่อสมาชิก */}
        <div className="lg:col-span-4 space-y-3">
          <button
            type="button"
            onClick={handleAddNew}
            className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-semibold text-white transition"
          >
            + เพิ่มสมาชิกใหม่
          </button>

          <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1">
            {members.map((m) => (
              <div
                key={m.id}
                onClick={() => handleSelectMember(m)}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                  selectedId === m.id
                    ? 'bg-purple-600/20 border-purple-500 text-white'
                    : 'bg-zinc-950/70 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {m.pet?.enabled && (
                    <PetVisual
                      animal={m.pet.animal}
                      color={m.pet.color}
                      outfit={m.pet.outfit}
                      size={34}
                    />
                  )}
                  <div className="truncate">
                    <div className="text-sm font-semibold truncate">{m.name}</div>
                    <div className="text-[11px] text-zinc-400 truncate">
                      {m.role}
                      {m.pet?.enabled ? ` • ${m.pet.name || 'มีสัตว์เลี้ยง'}` : ''}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteMember(m.id);
                  }}
                  className="text-xs text-rose-400 hover:text-rose-300 px-2 py-1"
                >
                  ลบ
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* แถบขวา: ฟอร์มตั้งค่าสมาชิก + สัตว์เลี้ยง */}
        <form onSubmit={handleSaveCurrent} className="lg:col-span-8 space-y-5">
          {/* 1. ข้อมูลการ์ดสมาชิก */}
          <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800 space-y-4">
            <h3 className="text-sm font-bold text-white">1. ข้อมูลการ์ดสมาชิก</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">ชื่อสมาชิก *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">ตำแหน่ง / ยศ</label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">สีประจำการ์ด</label>
                <input
                  type="color"
                  value={formData.themeColor}
                  onChange={(e) => setFormData({ ...formData, themeColor: e.target.value })}
                  className="w-full h-9 rounded-xl bg-zinc-900 border border-zinc-800 cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Game UID</label>
                <input
                  type="text"
                  value={formData.gameUid || ''}
                  onChange={(e) => setFormData({ ...formData, gameUid: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">ลิงก์รูปโปรไฟล์</label>
                <input
                  type="text"
                  value={formData.avatarUrl}
                  onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">คำแนะนำตัว (Bio)</label>
              <textarea
                rows={2}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white"
              />
            </div>
          </div>

          {/* 2. ระบบสัตว์เลี้ยงปีนขอบการ์ด (36 ชนิด + สี + ชุด 80 แบบ) */}
          <div className="p-4 rounded-2xl bg-zinc-950/80 border border-purple-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-2xl bg-zinc-900 border border-zinc-800">
                  <PetVisual
                    animal={formData.pet.animal}
                    color={formData.pet.color}
                    outfit={formData.pet.outfit}
                    size={58}
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    🐾 สัตว์เลี้ยงปีนรอบขอบการ์ด ({formData.name || 'สมาชิก'})
                  </h3>
                  <p className="text-xs text-zinc-400">
                    เลือกสัตว์ 36 ชนิด ปรับสี และแต่งตัว {PET_OUTFITS_LIST.length - 1} ชุด
                  </p>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.pet.enabled}
                  onChange={(e) => updatePet('enabled', e.target.checked)}
                  className="w-4 h-4 accent-purple-500"
                />
                เปิดใช้งานสัตว์เลี้ยง
              </label>
            </div>

            {formData.pet.enabled && (
              <div className="space-y-4 pt-3 border-t border-zinc-800">
                {/* เลือกชนิดสัตว์ (36 อย่าง) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-zinc-300">
                      เลือกชนิดสัตว์ ({ANIMALS_LIST.length} ชนิด)
                    </label>
                    <input
                      type="text"
                      placeholder="ค้นหาสัตว์ เช่น เสือ, ลิง, มังกร..."
                      value={animalSearch}
                      onChange={(e) => setAnimalSearch(e.target.value)}
                      className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-white w-48"
                    />
                  </div>

                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-48 overflow-y-auto p-1">
                    {filteredAnimals.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => updatePet('animal', item.id as AnimalType)}
                        className={`flex flex-col items-center p-2 rounded-xl border text-xs transition ${
                          formData.pet.animal === item.id
                            ? 'bg-purple-600/25 border-purple-500 text-white'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        <PetVisual
                          animal={item.id}
                          color={formData.pet.color}
                          outfit="none"
                          size={34}
                        />
                        <span className="mt-1 text-[11px] truncate w-full text-center">
                          {item.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* เลือกสีตัวสัตว์ */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-zinc-300">
                      เลือกสีสัตว์เลี้ยง
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-zinc-400">ผสมสีอิสระ:</span>
                      <input
                        type="color"
                        value={formData.pet.color}
                        onChange={(e) => updatePet('color', e.target.value)}
                        className="w-7 h-7 rounded cursor-pointer bg-transparent"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {PET_COLORS_LIST.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        title={c.name}
                        onClick={() => updatePet('color', c.hex)}
                        style={{ backgroundColor: c.hex }}
                        className={`w-6 h-6 rounded-full border-2 transition ${
                          formData.pet.color.toLowerCase() === c.hex.toLowerCase()
                            ? 'border-white scale-110 shadow'
                            : 'border-zinc-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* เลือกชุดแต่งกาย (80 ชุด) */}
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <label className="text-xs font-semibold text-zinc-300">
                      เลือกชุด & เครื่องแต่งกาย ({PET_OUTFITS_LIST.length - 1} ชุด)
                    </label>

                    <div className="flex flex-wrap items-center gap-1">
                      {(
                        [
                          { id: 'all', label: 'ทั้งหมด' },
                          { id: 'hat', label: 'หมวก/หัว' },
                          { id: 'clothing', label: 'เสื้อผ้า/ชุด' },
                          { id: 'eyewear', label: 'แว่น/หน้ากาก' },
                          { id: 'neck', label: 'ปลอกคอ/ผ้าพันคอ' },
                          { id: 'back_item', label: 'ปีก/อาวุธ/ของถือ' },
                        ] as Array<{ id: OutfitCategory; label: string }>
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setOutfitCat(tab.id)}
                          className={`px-2 py-1 rounded-lg text-[10px] transition ${
                            outfitCat === tab.id
                              ? 'bg-purple-600 text-white'
                              : 'bg-zinc-900 text-zinc-400 hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder="ค้นหาชื่อชุด เช่น มงกุฎ, เมด, ซามูไร, แว่น, ปีก, ชานม, ดาบ..."
                    value={outfitSearch}
                    onChange={(e) => setOutfitSearch(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-white"
                  />

                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-60 overflow-y-auto p-1">
                    {filteredOutfits.map((outfitItem) => (
                      <button
                        key={outfitItem.id}
                        type="button"
                        onClick={() => updatePet('outfit', outfitItem.id as PetOutfitId)}
                        className={`flex flex-col items-center p-2 rounded-xl border text-xs transition ${
                          formData.pet.outfit === outfitItem.id
                            ? 'bg-purple-600/25 border-purple-500 text-white'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        <PetVisual
                          animal={formData.pet.animal}
                          color={formData.pet.color}
                          outfit={outfitItem.id}
                          size={38}
                        />
                        <span className="mt-1 text-[10px] leading-tight text-center line-clamp-2">
                          {outfitItem.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* ตั้งค่าการปีนขอบการ์ด ชื่อ และคำพูด */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">
                      รูปแบบการปีนขอบการ์ดเจ้าของ
                    </label>
                    <select
                      value={formData.pet.patrolMode}
                      onChange={(e) =>
                        updatePet('patrolMode', e.target.value as PatrolMode)
                      }
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white"
                    >
                      <option value="around">ปีนรอบกรอบการ์ดทั้ง 4 ด้าน (แนะนำ)</option>
                      <option value="sides">ปีนขึ้น-ลงขอบซ้ายและขวา</option>
                      <option value="top-bottom">เดินไปมาบนขอบด้านบน</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">
                      ความเร็วในการปีน ({formData.pet.speed} px/s)
                    </label>
                    <input
                      type="range"
                      min={15}
                      max={80}
                      value={formData.pet.speed}
                      onChange={(e) => updatePet('speed', Number(e.target.value))}
                      className="w-full accent-purple-500 mt-2"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">ชื่อสัตว์เลี้ยง</label>
                    <input
                      type="text"
                      placeholder="เช่น ถุงเงิน, โมจิ"
                      value={formData.pet.name}
                      onChange={(e) => updatePet('name', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">
                      คำพูดเวลาเอาเมาส์ชี้
                    </label>
                    <input
                      type="text"
                      placeholder="เว้นว่างไว้เพื่อใช้คำพูดเริ่มต้น"
                      value={formData.pet.quote}
                      onChange={(e) => updatePet('quote', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-3">
            {savedNotice && (
              <span className="text-xs text-emerald-400 font-medium">
                ✓ บันทึกข้อมูลเรียบร้อยแล้ว
              </span>
            )}
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-95 text-sm font-bold text-white shadow-lg"
            >
              บันทึกการเปลี่ยนแปลง
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
