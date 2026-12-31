"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

type GoogleButtonProps = {
  /** Where to send the user after signing in (private route they came from). */
  callbackURL?: string;
  /** Where to send a brand-new user after Google signs them up. */
  newUserCallbackURL?: string;
  label?: string;
};

/**
 * "Continue with Google" social login button (Better Auth `signIn.social`).
 */
export function GoogleButton({
  callbackURL = "/",
  newUserCallbackURL = "/",
  label = "Continue with Google",
}: GoogleButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL,
        newUserCallbackURL,
        errorCallbackURL: "/auth/error",
      });

      if (error) {
        toast.add({
          title: "Google login failed",
          description: error.message || "Could not sign in with Google.",
          type: "error",
        });
        // The request failed, so no redirect is coming — re-enable the button.
        setLoading(false);
      }
      // On success Better Auth redirects the browser — no further handling.
    } catch {
      toast.add({
        title: "Google login failed",
        description: "Something went wrong. Please try again.",
        type: "error",
      });
      setLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      className="w-full cursor-pointer"
      onClick={handleGoogleLogin}
      disabled={loading}
    >
      {loading ? (
        <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" />
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="mr-2 size-4"
          aria-hidden="true"
        >
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18A10.97 10.97 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.84z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
      )}
      {loading ? "Redirecting to Google..." : label}
    </Button>
  );
}

export default GoogleButton;
