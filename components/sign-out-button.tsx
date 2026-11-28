"use client";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { LogOut } from "lucide-react";

export function SignOutButton() {
  const router = useRouter();
  const supabase = createClient();

  async function signOut() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <button
      onClick={signOut}
      aria-label="Sign out"
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-card-border text-muted transition hover:border-accent hover:text-foreground"
    >
      <LogOut size={16} />
    </button>
  );
}
