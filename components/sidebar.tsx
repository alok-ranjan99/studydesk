"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Layers, NotebookPen, CalendarDays } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { SignOutButton } from "@/components/sign-out-button";
import { Logo } from "@/components/logo";

export const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tracks", label: "Tracks", icon: Layers },
  { href: "/notes", label: "Notes", icon: NotebookPen },
  { href: "/history", label: "History", icon: CalendarDays },
];

// Desktop top bar (named Sidebar for import compatibility)
export function Sidebar({ email }: { email: string }) {
  const pathname = usePathname();
  return (
    <div className="fixed inset-x-0 top-0 z-20 hidden px-6 pt-4 lg:block">
      <div className="card mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 backdrop-blur">
        <Link href="/dashboard" className="pl-2"><Logo size={34} /></Link>
        <nav className="flex items-center gap-1">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href} href={href}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                  active ? "btn-dark font-medium" : "text-muted hover:bg-accent-soft hover:text-foreground"
                }`}
              >
                <Icon size={16} /> {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden max-w-[150px] truncate text-xs text-muted xl:block" title={email}>{email}</span>
          <ThemeToggle />
          <SignOutButton />
        </div>
      </div>
    </div>
  );
}
