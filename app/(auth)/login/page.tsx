"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "@/components/logo";
import { friendlyAuthError } from "@/lib/auth-errors";

const googleEnabled = process.env.NEXT_PUBLIC_GOOGLE_AUTH !== "0";
type Mode = "signin" | "signup" | "forgot";

const inputCls =
  "w-full rounded-xl border border-card-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15";

function LoginForm() {
  const supabase = createClient();
  const params = useSearchParams();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(
    params.get("error") === "link" ? "That link is invalid or has expired. Request a new one." : null
  );
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);

  // Ask the browser to offer saving the credentials, then do a full page load so the
  // login form unloads like a normal form submit (this is what triggers Chrome's prompt).
  async function finishLogin() {
    try {
      const w = window as unknown as { PasswordCredential?: new (c: { id: string; password: string; name?: string }) => Credential };
      if (w.PasswordCredential && navigator.credentials) {
        await navigator.credentials.store(new w.PasswordCredential({ id: email, password, name: email }));
      }
    } catch {
      // Not supported or blocked: ignore.
    }
    window.location.assign("/dashboard");
  }

  function switchMode(m: Mode) { setMode(m); setMessage(null); setOk(false); }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMessage(null); setOk(false);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMessage(friendlyAuthError(error.message, "signin"));
      else await finishLogin();
    } else if (mode === "signup") {
      if (password.length < 8) {
        setMessage("Password must be at least 8 characters.");
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) setMessage(friendlyAuthError(error.message, "signup"));
        else if (data.user && data.user.identities && data.user.identities.length === 0)
          setMessage("An account with this email already exists. Sign in instead, or reset your password.");
        else if (data.session) await finishLogin();
        else { setOk(true); setMessage("Account created. Check your inbox to confirm your email, then sign in."); }
      }
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });
      if (error) setMessage(friendlyAuthError(error.message, "reset"));
      else { setOk(true); setMessage("If an account exists for this email, a reset link is on its way. Check your inbox and spam."); }
    }
    setBusy(false);
  }

  async function google() {
    setMessage(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback?next=/dashboard` },
    });
    if (error) setMessage(friendlyAuthError(error.message, "signin"));
  }

  const title = mode === "signin" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset your password";
  const sub = mode === "signin" ? "Sign in to pick up where you left off."
    : mode === "signup" ? "Start tracking your learning roadmaps."
    : "Enter your email and we will send you a reset link.";

  return (
    <main className="hero-mint relative flex min-h-screen items-center justify-center overflow-hidden p-6">
      <Link href="/" className="absolute left-6 top-6"><Logo /></Link>
      <div className="card relative w-full max-w-md p-8 shadow-xl shadow-emerald-500/10 sm:p-10">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mb-7 mt-1.5 text-sm text-muted">{sub}</p>
        {googleEnabled && mode !== "forgot" && (
          <>
            <button type="button" onClick={google}
              className="flex w-full items-center justify-center gap-3 rounded-full border border-card-border bg-card px-3 py-3 text-sm font-medium transition hover:border-accent">
              <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>
              Continue with Google
            </button>
            <div className="my-5 flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-card-border" />or with email<span className="h-px flex-1 bg-card-border" /></div>
          </>
        )}
        <form onSubmit={submit} className="space-y-4" method="post">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
            <input id="email" name="email" type="email" required autoComplete="username" inputMode="email"
              value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
          </div>
          {mode !== "forgot" && (
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium">Password</label>
                {mode === "signin" && (
                  <button type="button" onClick={() => switchMode("forgot")} className="text-xs text-accent hover:underline">Forgot password?</button>
                )}
              </div>
              <input id="password" name="password" type="password" required minLength={mode === "signup" ? 8 : 6}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
              {mode === "signup" && <p className="mt-1.5 text-xs text-muted">At least 8 characters.</p>}
            </div>
          )}
          {message && <p role="alert" className={`rounded-xl px-3.5 py-2.5 text-sm ${ok ? "bg-accent-soft text-done" : "bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300"}`}>{message}</p>}
          <button type="submit" disabled={busy}
            className="btn-dark w-full rounded-full px-3 py-3 text-sm font-medium transition hover:opacity-90 disabled:opacity-50">
            {busy ? "Please wait..." : mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
          </button>
        </form>
        <button onClick={() => switchMode(mode === "signup" ? "signin" : mode === "signin" ? "signup" : "signin")}
          className="mt-5 w-full text-center text-sm text-muted transition hover:text-accent">
          {mode === "signin" ? "First time? Create your account" : mode === "signup" ? "Already have an account? Sign in" : "Back to sign in"}
        </button>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return <Suspense><LoginForm /></Suspense>;
}
