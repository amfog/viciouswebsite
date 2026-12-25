import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Every form of this site lands in Vicious OS > Inbox. */
export async function POST(req: Request) {
  if (!supabase) return NextResponse.json({ ok: false }, { status: 503 });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (text(b.website, 200)) return NextResponse.json({ ok: true }); // hidden field: only robots fill it

  const details = b.details && typeof b.details === "object" ? b.details : {};
  const { error } = await supabase.rpc("submit_web_form", {
    p_site: "vicious",
    p_kind: text(b.kind, 40),
    p_name: text(b.name, 120),
    p_email: text(b.email, 200),
    p_phone: text(b.phone, 40),
    p_message: text(b.message, 3000),
    p_details: Object.fromEntries(Object.entries(details).slice(0, 12).map(([k, v]) => [k.slice(0, 40), text(String(v), 200)])),
  });
  return NextResponse.json({ ok: !error }, { status: error ? 502 : 200 });
}
