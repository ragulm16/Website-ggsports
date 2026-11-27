import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function isAdmin() {
  const client = await createClient();
  if (!client) return false;
  const { data: { user } } = await client.auth.getUser();
  if (!user) return false;
  try {
    const admin = createAdminClient();
    const { data } = await admin.from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
    return Boolean(data);
  } catch { return false; }
}
