import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authentication Error",
};

const ERROR_MESSAGES: Record<string, { title: string; description: string }> = {
  account_not_linked: {
    title: "Google account not linked",
    description:
      "A BookNook account with this email already exists, but Google is not linked to it yet. For your security, sign in with your email and password first, then link Google from My Profile.",
  },
  access_denied: {
    title: "Access denied",
    description:
      "Google sign-in was cancelled or denied. Please try again if you want to continue.",
  },
  state_mismatch: {
    title: "Sign-in session expired",
    description:
      "The sign-in session expired or was invalid. Please try signing in again.",
  },
};

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const code = typeof params.error === "string" ? params.error : "unknown";
  const info = ERROR_MESSAGES[code] ?? {
    title: "Authentication error",
    description:
      "Something went wrong during sign-in. Please try again. If the problem continues, sign in with your email and password.",
  };

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
        <p className="text-sm font-medium text-destructive">Authentication Error</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">{info.title}</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{info.description}</p>

        {code === "account_not_linked" && (
          <div className="mt-4 rounded-lg bg-muted/50 p-3 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">How to link Google safely</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5">
              <li>Sign in with your BookNook email and password.</li>
              <li>Open My Profile.</li>
              <li>Click “Link Google account”.</li>
            </ol>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Go to Login
          </Link>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium hover:bg-accent"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
