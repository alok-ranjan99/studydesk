"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { GraduationCap } from "lucide-react";

export default function LoginPage() {
  const supabase = createClient();
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    setOk(false);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMessage(error.message);
      else router.push("/");
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setMessage(error.message);
      } else if (data.session) {
        router.push("/");
      } else {
        setOk(true);
        setMessage("Account created. Check your inbox to confirm your email, then sign in.");
      }
    }
    setBusy(false);
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-violet-100 via-background to-fuchsia-100 p-6 dark:from-[#150e33] dark:via-background dark:to-[#2a0f35]">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet-400/30 blur-3xl dark:bg-violet-600/20" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-fuchsia-400/30 blur-3xl dark:bg-fuchsia-600/20" />
      <div className="card relative w-full max-w-sm p-8 shadow-xl shadow-violet-500/10">
        <div className="mb-6 flex items-center gap-3">
          <div className="gradient-brand flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg shadow-fuchsia-500/30">
            <GraduationCap size={21} />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">StudyDesk</h1>
            <p className="text-sm text-muted">Your private learning dashboard</p>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-muted">Email</label>
            <input
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-muted">Password</label>
            <input
              type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25"
            />
          </div>
          {message && <p className={`text-sm ${ok ? "text-done" : "text-studying"}`}>{message}</p>}
          <button
            type="submit" disabled={busy}
            className="gradient-brand w-full rounded-lg px-3 py-2.5 text-sm font-medium text-white shadow-lg shadow-fuchsia-500/30 transition hover:opacity-90 disabled:opacity-50"
          >
            {busy ? "Please wait..." : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>
        <button
          onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMessage(null); }}
          className="mt-4 w-full text-center text-sm text-muted transition hover:text-accent"
        >
          {mode === "signin" ? "First time? Create your account" : "Already have an account? Sign in"}
        </button>
      </div>
    </main>
  );
}
