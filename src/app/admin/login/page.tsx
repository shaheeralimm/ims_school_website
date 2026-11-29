import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { getSiteOrigin } from "@/lib/urls";
import { emailSignIn, googleSignIn } from "./actions";

export const metadata: Metadata = { title: "Staff sign-in", robots: { index: false, follow: false } };

const errorMessages: Record<string, string> = {
  email: "Enter a valid email address.",
  access: "This account does not have staff access. Contact the school’s site administrator.",
  link: "This sign-in link could not be verified. Request a fresh link and try again.",
  unavailable: "Sign-in is temporarily unavailable. Try again later or contact the site administrator.",
};

async function SignInStatus({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  const { error, sent } = await searchParams;
  if (sent === "1") {
    return <p role="status" className="rounded-lg bg-brand-soft p-3">If the address has a staff account, a sign-in link will arrive by email.</p>;
  }
  if (typeof error === "string" && Object.hasOwn(errorMessages, error)) {
    return <p role="alert" className="rounded-lg bg-amber-soft p-3 text-amber-hover">{errorMessages[error]}</p>;
  }
  return null;
}

export default function StaffLoginPage({ searchParams }: PageProps<"/admin/login">) {
  const configured = Boolean(getSupabaseConfig() && getSiteOrigin());

  return (
    <main className="wrap flex flex-1 items-start justify-center py-12 md:py-20">
      <div className="card w-full max-w-md space-y-5 p-6 sm:p-8">
        <div>
          <p className="eyebrow text-brand">IMS School</p>
          <h1 className="mt-2 text-3xl font-semibold text-navy">Staff sign-in</h1>
          <p className="mt-3 text-muted">Use your school-approved account to manage notices.</p>
        </div>

        {configured ? (
          <>
            <Suspense>
              <SignInStatus searchParams={searchParams} />
            </Suspense>
            <form action={emailSignIn} className="space-y-3">
              <label htmlFor="staff-email" className="block text-sm font-semibold">Email address</label>
              <input
                id="staff-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                className="min-h-12 w-full rounded-lg border border-line bg-white px-3"
              />
              <button type="submit" className="btn btn-primary w-full">Send sign-in link</button>
            </form>
            <form action={googleSignIn}>
              <button type="submit" className="btn btn-outline w-full">Continue with Google</button>
            </form>
          </>
        ) : (
          <p role="status" className="rounded-lg bg-amber-soft p-3 text-amber-hover">Staff sign-in is temporarily unavailable.</p>
        )}

        <Link href="/" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand underline underline-offset-4">Back to the school website</Link>
      </div>
    </main>
  );
}
