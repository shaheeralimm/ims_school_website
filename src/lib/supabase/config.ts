import "server-only";

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return undefined;

  try {
    const project = new URL(url);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(project.hostname);
    if (
      (project.protocol === "https:" || (local && project.protocol === "http:")) &&
      !project.username && !project.password && project.pathname === "/" && !project.search && !project.hash
    ) {
      return { url: project.origin, key };
    }
  } catch {
    return undefined;
  }
}
