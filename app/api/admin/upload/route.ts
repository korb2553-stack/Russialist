import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  if (!await requireAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = getSupabaseAdmin();
  if (!db) return NextResponse.json({ error: "ยังไม่ได้ตั้งค่า Supabase service role key" }, { status: 503 });
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "ไม่พบไฟล์" }, { status: 400 });
  const allowed = ["image/png", "image/jpeg", "image/webp", "image/gif"];
  if (!allowed.includes(file.type)) return NextResponse.json({ error: "รองรับเฉพาะ PNG, JPG, WEBP และ GIF" }, { status: 415 });
  if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "ไฟล์ต้องมีขนาดไม่เกิน 8 MB" }, { status: 413 });
  const ext = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
  const path = `${new Date().toISOString().slice(0,10)}/${crypto.randomUUID()}.${ext}`;
  const { error } = await db.storage.from("russia-assets").upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false });
  if (error) return NextResponse.json({ error: error.message.includes("Bucket not found") ? "ยังไม่มี Storage bucket ชื่อ russia-assets กรุณารัน SQL ใน README" : error.message }, { status: 500 });
  const { data } = db.storage.from("russia-assets").getPublicUrl(path);
  return NextResponse.json({ ok: true, url: data.publicUrl, path });
}
