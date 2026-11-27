import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  if (typeof body.email !== "string" || typeof body.password !== "string" || body.email.length > 254 || body.password.length > 200) return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
  const client = await createClient();
  if (!client) return NextResponse.json({ error: "Supabase is not configured. Add the environment variables to sign in." }, { status: 503 });
  const { data, error } = await client.auth.signInWithPassword({ email: body.email.trim(), password: body.password });
  if (error || !data.user) return NextResponse.json({ error: "Those sign-in details don’t match." }, { status: 401 });
  try {
    const admin = createAdminClient();
    const { data: row } = await admin.from("admin_users").select("user_id").eq("user_id", data.user.id).maybeSingle();
    if (!row) { await client.auth.signOut(); return NextResponse.json({ error: "This account does not have admin access." }, { status: 403 }); }
  } catch { await client.auth.signOut(); return NextResponse.json({ error: "Admin access could not be verified." }, { status: 503 }); }
  return NextResponse.json({ ok: true });
}
