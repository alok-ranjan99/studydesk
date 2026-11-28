"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, LayoutDashboard, Layers, NotebookPen, CalendarDays } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { SignOutButton } from "@/components/sign-out-button";

export const navLinks = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tracks", label: "Tracks", icon: Layers },
  { href: "/notes", label: "Notes", icon: NotebookPen },
  { href: "/history", label: "History", icon: CalendarDays },
];

export function Sidebar({ email }: { email: string }) {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-card-border bg-card lg:flex">
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="gradient-brand flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-lg shadow-fuchsia-500/25">
          <GraduationCap size={19} />
        </div>
        <div>
          <span className="block text-base font-semibold tracking-tight">StudyDesk</span>
          <span className="block text-[11px] text-muted">Learn. Track. Master.</span>
        </div>
      </div>
      <nav className="flex-1 space-y-1.5 px-3">
        {navLinks.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href} href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                active
                  ? "gradient-brand font-medium text-white shadow-md shadow-fuchsia-500/25"
                  : "text-muted hover:bg-accent-soft hover:text-foreground"
              }`}
            >
              <Icon size={17} />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center justify-between gap-2 border-t border-card-border px-4 py-4">
        <span className="max-w-[120px] truncate text-xs text-muted" title={email}>{email}</span>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <SignOutButton />
        </div>
      </div>
    </aside>
  );
}
