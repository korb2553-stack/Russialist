
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";

const IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
];

const AUDIO_TYPES = [
  "audio/mpeg",
  "audio/mp3",
  "audio/mpeg3",
];

export async function POST(req: NextRequest) {
  if (!(await requireAdmin())) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const db = getSupabaseAdmin();

  if (!db) {
    return NextResponse.json(
      { error: "ยังไม่ได้ตั้งค่า Supabase service role key" },
      { status: 503 }
    );
  }

  try {
    const form = await req.formData();
    const file = form.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "ไม่พบไฟล์" },
        { status: 400 }
      );
    }

    const isImage = IMAGE_TYPES.includes(file.type);
    const isAudio =
      AUDIO_TYPES.includes(file.type) ||
      file.name.toLowerCase().endsWith(".mp3");

    if (!isImage && !isAudio) {
      return NextResponse.json(
        { error: "รองรับเฉพาะ PNG, JPG, WEBP, GIF และ MP3" },
        { status: 415 }
      );
    }

    const maxSize = isAudio
      ? 20 * 1024 * 1024
      : 8 * 1024 * 1024;

    if (file.size > maxSize) {
      return NextResponse.json(
        {
          error: isAudio
            ? "ไฟล์ MP3 ต้องมีขนาดไม่เกิน 20 MB"
            : "ไฟล์รูปต้องมีขนาดไม่เกิน 8 MB",
        },
        { status: 413 }
      );
    }

    const ext = isAudio
      ? "mp3"
      : file.type === "image/jpeg"
        ? "jpg"
        : file.type.split("/")[1];

    const folder = isAudio ? "music" : "images";

    const path =
      `${folder}/${new Date().toISOString().slice(0, 10)}/` +
      `${crypto.randomUUID()}.${ext}`;

    const contentType = isAudio ? "audio/mpeg" : file.type;

    const { error } = await db.storage
      .from("russia-assets")
      .upload(path, file, {
        contentType,
        cacheControl: "31536000",
        upsert: false,
      });

    if (error) {
      return NextResponse.json(
        {
          error: error.message.includes("Bucket not found")
            ? "ไม่พบ Storage bucket ชื่อ russia-assets กรุณาตั้งค่า SQL ก่อน"
            : error.message,
        },
        { status: 500 }
      );
    }

    const { data } = db.storage
      .from("russia-assets")
      .getPublicUrl(path);

    return NextResponse.json({
      ok: true,
      url: data.publicUrl,
      path,
      type: isAudio ? "audio" : "image",
    });
  } catch {
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาดระหว่างอัปโหลดไฟล์" },
      { status: 500 }
    );
  }
}
