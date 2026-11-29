import { GraduationCap } from "lucide-react";

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className="gradient-brand flex items-center justify-center rounded-xl text-white shadow-md shadow-emerald-500/30"
        style={{ width: size, height: size }}
      >
        <GraduationCap size={size * 0.5} />
      </span>
      <span className="text-lg font-semibold tracking-tight">StudyDesk</span>
    </span>
  );
}
