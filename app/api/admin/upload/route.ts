import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await request.formData(); const file = form.get("file");
  if (!(file instanceof File) || file.size > 5 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) return NextResponse.json({ error: "Choose a JPG, PNG, WebP or AVIF image under 5 MB." }, { status: 400 });
  const ext = file.type.split("/")[1].replace("jpeg", "jpg"); const path = `${crypto.randomUUID()}.${ext}`;
  const { data, error } = await createAdminClient().storage.from("ggsports-media").upload(path, file, { contentType: file.type, upsert: false });
  if (error || !data) return NextResponse.json({ error: "Image upload failed. Check that the storage bucket exists." }, { status: 500 });
  const { data: url } = createAdminClient().storage.from("ggsports-media").getPublicUrl(data.path);
  return NextResponse.json({ url: url.publicUrl });
}
