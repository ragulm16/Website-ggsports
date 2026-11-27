import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { collections } from "@/lib/types";

const valid = (value: unknown) => {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  const validImage = row.image_url === null || (typeof row.image_url === "string" && row.image_url.length <= 2048 && /^https:\/\//i.test(row.image_url));
  const validData = row.data !== null && typeof row.data === "object" && !Array.isArray(row.data) && JSON.stringify(row.data).length <= 20_000;
  return typeof row.title === "string" && row.title.trim().length >= 2 && row.title.length <= 120 && typeof row.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.slug) && typeof row.description === "string" && row.description.length <= 1500 && validImage && validData && (row.status === "draft" || row.status === "published");
};

export async function GET(_request: Request, { params }: { params: Promise<{ collection: string }> }) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { collection } = await params;
  if (!collections.includes(collection as never)) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  const { data, error } = await createAdminClient().from("content_items").select("*").eq("type", collection).order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: "Could not load content." }, { status: 500 });
  return NextResponse.json({ items: data });
}

export async function POST(request: Request, { params }: { params: Promise<{ collection: string }> }) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { collection } = await params; const body = await request.json().catch(() => null);
  if (!collections.includes(collection as never) || !valid(body)) return NextResponse.json({ error: "Please check the content fields." }, { status: 400 });
  const { data, error } = await createAdminClient().from("content_items").insert({ ...body, type: collection }).select().single();
  if (error) return NextResponse.json({ error: error.code === "23505" ? "That slug is already in use." : "Could not save this item." }, { status: error.code === "23505" ? 409 : 500 });
  return NextResponse.json({ item: data }, { status: 201 });
}

export async function PUT(request: Request, { params }: { params: Promise<{ collection: string }> }) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { collection } = await params; const body = await request.json().catch(() => null);
  if (!collections.includes(collection as never) || !body || typeof body.id !== "string" || !valid(body)) return NextResponse.json({ error: "Please check the content fields." }, { status: 400 });
  const { id, ...values } = body;
  const { data, error } = await createAdminClient().from("content_items").update(values).eq("id", id).eq("type", collection).select().maybeSingle();
  if (error) return NextResponse.json({ error: error.code === "23505" ? "That slug is already in use." : "Could not update this item." }, { status: error.code === "23505" ? 409 : 500 });
  if (!data) return NextResponse.json({ error: "Content not found." }, { status: 404 });
  return NextResponse.json({ item: data });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ collection: string }> }) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { collection } = await params; const id = new URL(request.url).searchParams.get("id");
  if (!collections.includes(collection as never) || !id) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { error } = await createAdminClient().from("content_items").delete().eq("id", id).eq("type", collection);
  if (error) return NextResponse.json({ error: "Could not delete this item." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
