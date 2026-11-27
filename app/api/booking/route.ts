import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { groundId, ground, name, phone, date, time } = body;
    if (typeof groundId !== "string" || groundId.length > 80 || typeof ground !== "string" || ground.length > 120 || typeof name !== "string" || name.trim().length < 2 || name.length > 80 || typeof phone !== "string" || !/^[+0-9() -]{8,20}$/.test(phone) || typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < new Date().toISOString().slice(0,10) || typeof time !== "string" || !["6:00 AM","7:00 AM","8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM","8:00 PM"].includes(time)) return NextResponse.json({ error: "Please check the booking details and try again." }, { status: 400 });
    const supabase = createAdminClient();
    const { data: groundItem } = await supabase.from("content_items").select("id").eq("id", groundId).eq("type", "grounds").eq("status", "published").maybeSingle();
    if (!groundItem) return NextResponse.json({ error: "This ground is not available for booking." }, { status: 404 });
    const { data, error } = await supabase.rpc("reserve_ground_slot", { p_ground_id: groundId, p_date: date, p_time: time });
    if (error) throw error;
    if (!data?.available) return NextResponse.json({ error: "That time was just requested by another player. Please choose another slot." }, { status: 409 });
    return NextResponse.json({ ok: true, reservationId: data.reservation_id });
  } catch (error) {
    console.error("booking request error", error);
    return NextResponse.json({ error: "Booking availability is temporarily unavailable. Please message us on WhatsApp." }, { status: 503 });
  }
}
