import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseConfig } from "@/lib/supabase/config";

export async function proxy(request: NextRequest) {
  const responseHeaders = { "Cache-Control": "private, no-store" };
  const protectedPage = !["/admin/login", "/admin/callback"].includes(request.nextUrl.pathname);
  let response = NextResponse.next({ request, headers: responseHeaders });

  // Sign-in and callbacks establish the session themselves.
  if (!protectedPage) return response;

  const config = getSupabaseConfig();
  if (config) {
    const client = createServerClient(config.url, config.key, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet, headers) {
          for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
          response = NextResponse.next({ request, headers: { ...headers, ...responseHeaders } });
          for (const { name, value, options } of cookiesToSet) response.cookies.set(name, value, options);
        },
      },
    });
    const { data } = await client.auth.getClaims();
    if (data?.claims.sub) return response;
  }

  const login = NextResponse.redirect(new URL("/admin/login", request.url), { headers: responseHeaders });
  for (const cookie of response.cookies.getAll()) login.cookies.set(cookie);
  return login;
}

export const config = { matcher: "/admin/:path*" };
