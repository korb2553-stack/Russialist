import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { defaultContent } from "@/lib/default-content";
export const dynamic = "force-dynamic";
export async function GET() {
  const db = getSupabaseAdmin();
  if (!db) return NextResponse.json(defaultContent);
  const { data, error } = await db.from("site_content").select("content").eq("id", "main").maybeSingle();
  if (error || !data?.content) return NextResponse.json(defaultContent);
  return NextResponse.json(data.content, { headers: { "Cache-Control": "no-store" } });
}
