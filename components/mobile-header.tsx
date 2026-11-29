"use client";
import { ThemeToggle } from "@/components/theme-toggle";
import { SignOutButton } from "@/components/sign-out-button";
import { Logo } from "@/components/logo";

export function MobileHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between bg-background/80 px-4 py-3 backdrop-blur lg:hidden">
      <Logo size={34} />
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <SignOutButton />
      </div>
    </header>
  );
}
