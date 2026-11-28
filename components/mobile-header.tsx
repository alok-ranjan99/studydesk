"use client";
import { GraduationCap } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { SignOutButton } from "@/components/sign-out-button";

export function MobileHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between border-b border-card-border bg-card/85 px-4 py-3 backdrop-blur lg:hidden">
      <div className="flex items-center gap-2.5">
        <div className="gradient-brand flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-md shadow-fuchsia-500/25">
          <GraduationCap size={17} />
        </div>
        <span className="text-base font-semibold tracking-tight">StudyDesk</span>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <SignOutButton />
      </div>
    </header>
  );
}
