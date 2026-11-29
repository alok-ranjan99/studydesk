"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "@/components/logo";
import { friendlyAuthError } from "@/lib/auth-errors";

export default function ResetPasswordPage() {
  const supabase = createClient();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    if (password.length < 8) return setMessage("Use at least 8 characters.");
    if (password !== confirm) return setMessage("The two passwords do not match.");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setMessage(friendlyAuthError(error.message, "reset"));
    router.push("/dashboard");
  }

  return (
    <main className="hero-mint relative flex min-h-screen items-center justify-center p-6">
      <Link href="/" className="absolute left-6 top-6"><Logo /></Link>
      <div className="card w-full max-w-md p-8 sm:p-10">
        <h1 className="text-3xl font-semibold tracking-tight">Set a new password</h1>
        <p className="mb-7 mt-1.5 text-sm text-muted">Choose a password you have not used elsewhere.</p>
        <form onSubmit={submit} className="space-y-4">
          <input type="password" name="new-password" autoComplete="new-password" required minLength={8}
            placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-card-border bg-background px-4 py-3 text-sm outline-none focus:border-accent focus:ring-4 focus:ring-accent/15" />
          <input type="password" name="confirm-password" autoComplete="new-password" required minLength={8}
            placeholder="Confirm new password" value={confirm} onChange={(e) => setConfirm(e.target.value)}
            className="w-full rounded-xl border border-card-border bg-background px-4 py-3 text-sm outline-none focus:border-accent focus:ring-4 focus:ring-accent/15" />
          {message && <p className="text-sm text-studying" role="alert">{message}</p>}
          <button type="submit" disabled={busy} className="btn-dark w-full rounded-full px-3 py-3 text-sm font-medium disabled:opacity-50">
            {busy ? "Saving..." : "Update password"}
          </button>
        </form>
      </div>
    </main>
  );
}
