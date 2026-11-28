"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/components/sidebar";

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-card-border bg-card/90 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      {navLinks.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href} href={href}
            className={`flex flex-col items-center gap-1 py-2.5 text-[11px] transition ${
              active ? "font-medium text-accent" : "text-muted"
            }`}
          >
            <span
              className={`flex h-8 w-14 items-center justify-center rounded-full transition ${
                active ? "gradient-brand text-white shadow-md shadow-fuchsia-500/25" : ""
              }`}
            >
              <Icon size={18} />
            </span>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
