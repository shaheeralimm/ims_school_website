import { NextResponse, type NextRequest } from "next/server";
import { createStaffClient } from "@/lib/supabase/server";

function backTo(path: string) {
  return new NextResponse(null, {
    status: 303,
    headers: { Location: path, "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" },
  });
}

export async function GET(request: NextRequest) {
  const client = await createStaffClient();
  if (!client) return backTo("/admin/login?error=unavailable");

  const params = request.nextUrl.searchParams;
  const code = params.get("code");
  const tokenHash = params.get("token_hash");
  const type = params.get("type");

  if (code) {
    const { error } = await client.auth.exchangeCodeForSession(code);
    if (error) return backTo("/admin/login?error=link");
  } else if (tokenHash && (type === "email" || type === "invite")) {
    const { error } = await client.auth.verifyOtp({ token_hash: tokenHash, type });
    if (error) return backTo("/admin/login?error=link");
  } else {
    return backTo("/admin/login?error=link");
  }

  const { data: { user } } = await client.auth.getUser();
  if (user) {
    const { data: access } = await client.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
    if (access) return backTo("/admin");
  }

  await client.auth.signOut({ scope: "local" });
  return backTo("/admin/login?error=access");
}
