"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/components/sidebar";

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="card fixed inset-x-4 bottom-4 z-20 grid grid-cols-4 rounded-full p-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      {navLinks.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href} href={href}
            className={`flex flex-col items-center gap-0.5 rounded-full py-2 text-[11px] transition ${
              active ? "btn-dark font-medium" : "text-muted"
            }`}
          >
            <Icon size={18} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
