"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { GraduationCap, LayoutDashboard, Layers, NotebookPen, CalendarDays, LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tracks", label: "Tracks", icon: Layers },
  { href: "/notes", label: "Notes", icon: NotebookPen },
  { href: "/history", label: "History", icon: CalendarDays },
];

export function Sidebar({ email }: { email: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  async function signOut() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex w-60 flex-col border-r border-card-border bg-card">
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white">
          <GraduationCap size={18} />
        </div>
        <span className="text-base font-semibold tracking-tight">StudyDesk</span>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {links.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href} href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                active ? "bg-accent-soft font-medium text-accent" : "text-muted hover:text-foreground"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center justify-between gap-2 border-t border-card-border px-4 py-4">
        <span className="max-w-[110px] truncate text-xs text-muted" title={email}>{email}</span>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={signOut} aria-label="Sign out"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-card-border text-muted transition hover:text-foreground"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
