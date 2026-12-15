'use client';

import React, { useState } from 'react';
import { ANIMALS_LIST, Member, PET_OUTFITS_LIST } from '../types/member';
import PerimeterPet from './PerimeterPet';

function MemberCard({
  member,
  gradColors,
}: {
  member: Member;
  gradColors?: [string, string];
}) {
  const [flipped, setFlipped] = useState(false);

  const finalAvatar =
    member.avatarUrl ||
    `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(member.name || member.id)}`;

  const g1 = gradColors?.[0] || member.themeColor || '#a855f7';
  const g2 = gradColors?.[1] || '#ec4899';

  const petAnimalLabel = ANIMALS_LIST.find((a) => a.id === member.pet?.animal)?.label;
  const petOutfitLabel = PET_OUTFITS_LIST.find((o) => o.id === member.pet?.outfit)?.label;

  return (
    <div
      onClick={() => setFlipped((prev) => !prev)}
      style={{ borderColor: `${member.themeColor || '#a855f7'}55` }}
      className="relative rounded-2xl bg-zinc-900/85 border backdrop-blur-md p-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-visible group"
    >
      {/* สัตว์เลี้ยงปีนป่ายรอบขอบการ์ดเจ้าของ */}
      <PerimeterPet pet={member.pet} accentColor={member.themeColor} />

      {/* แถบแสงด้านบนการ์ด */}
      <div
        style={{
          background: `linear-gradient(90deg, transparent, ${member.themeColor}, transparent)`,
        }}
        className="absolute top-0 left-6 right-6 h-[2px] opacity-75"
      />

      {!flipped ? (
        <div className="flex flex-col gap-3.5">
          {/* ส่วนหัวการ์ด */}
          <div className="flex items-center gap-3.5">
            <img
              src={finalAvatar}
              alt={member.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 shrink-0"
              style={{ borderColor: member.themeColor }}
            />

            <div className="min-w-0 flex-1">
              <h3
                style={
                  member.useGradientName
                    ? {
                        backgroundImage: `linear-gradient(90deg, ${g1}, ${g2})`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }
                    : { color: '#ffffff' }
                }
                className="text-lg font-bold truncate"
              >
                {member.name}
              </h3>

              <span
                style={{
                  backgroundColor: `${member.themeColor}22`,
                  color: member.themeColor,
                  borderColor: `${member.themeColor}44`,
                }}
                className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium border"
              >
                {member.role}
              </span>
            </div>
          </div>

          {/* คำแนะนำตัว */}
          <p className="text-sm text-zinc-300 line-clamp-2 min-h-[2.5rem]">
            {member.bio || 'ยังไม่มีคำแนะนำตัว'}
          </p>

          {/* ข้อมูลสัตว์เลี้ยงประจำการ์ด */}
          <div className="flex items-center justify-between pt-2 border-t border-zinc-800/80 text-[11px] text-zinc-400">
            {member.pet?.enabled ? (
              <span className="truncate">
                🐾 {member.pet.name || petAnimalLabel}
                {member.pet.outfit && member.pet.outfit !== 'none'
                  ? ` • ${petOutfitLabel}`
                  : ''}
              </span>
            ) : (
              <span>คลิกการ์ดเพื่อพลิกดูข้อมูล</span>
            )}
            <span className="text-zinc-500 shrink-0 ml-2">พลิกการ์ด ↻</span>
          </div>
        </div>
      ) : (
        /* ด้านหลังการ์ด */
        <div className="flex flex-col justify-between min-h-[156px] space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                รายละเอียดสมาชิก
              </span>
              <span className="text-xs text-purple-400">คลิกเพื่อพลิกกลับ</span>
            </div>

            <div className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-1.5 text-xs">
              {member.gameUid && (
                <div className="flex justify-between">
                  <span className="text-zinc-500">Game UID:</span>
                  <span className="text-zinc-200 font-mono">{member.gameUid}</span>
                </div>
              )}
              {member.joinedAt && (
                <div className="flex justify-between">
                  <span className="text-zinc-500">เข้าร่วมเมื่อ:</span>
                  <span className="text-zinc-200">{member.joinedAt}</span>
                </div>
              )}
              {member.pet?.enabled && (
                <div className="flex justify-between">
                  <span className="text-zinc-500">คู่หูประจำการ์ด:</span>
                  <span className="text-zinc-200">
                    {petAnimalLabel} ({member.pet.name || 'ไม่มีชื่อ'})
                  </span>
                </div>
              )}
            </div>
          </div>

          <p className="text-xs text-zinc-300 leading-relaxed">{member.bio}</p>
        </div>
      )}
    </div>
  );
}

export default function MemberDirectory({
  members,
  gradColors,
}: {
  members: Member[];
  gradColors?: [string, string];
}) {
  const [search, setSearch] = useState('');

  const filtered = members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">
            สมาชิกทั้งหมด ({filtered.length})
          </h2>
          <p className="text-xs text-zinc-400">
            คลิกลูบหัวสัตว์เลี้ยงที่กำลังปีนขอบการ์ดของแต่ละคนได้
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ค้นหาชื่อหรือตำแหน่ง..."
          className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-zinc-500 focus:border-purple-500 outline-none w-full sm:w-64"
        />
      </div>

      {/* เว้นช่องว่างรอบการ์ดให้สัตว์เลี้ยงปีนได้สะดวกไม่ชนกัน */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-9 pt-5 px-3">
        {filtered.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            gradColors={gradColors}
          />
        ))}
      </div>
    </div>
  );
}
