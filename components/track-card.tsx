import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Track } from "@/lib/types";

export function TrackCard({ track, total, done, studying }: {
  track: Track; total: number; done: number; studying: number;
}) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <Link href={`/tracks/${track.slug}`} className="card card-hover block overflow-hidden p-3">
      <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-300 via-teal-400 to-emerald-600">
        {track.image_url && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={track.image_url} alt="" className="h-40 w-full object-cover opacity-60 mix-blend-multiply" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent" />
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-emerald-700">
          <ArrowUpRight size={17} />
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-emerald-800">
          {total} topics
        </span>
      </div>
      <div className="px-3 pb-3 pt-4">
        <h3 className="font-semibold leading-snug tracking-tight">{track.title}</h3>
        {track.subtitle && <p className="mt-1 line-clamp-2 text-sm text-muted">{track.subtitle}</p>}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-accent-soft">
          <div className="gradient-bar h-full rounded-full transition-all" style={{ width: `${Math.max(pct, 2)}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-muted">
          <span>{done}/{total} done{studying > 0 ? `, ${studying} in progress` : ""}</span>
          <span className="font-semibold text-accent">{pct}%</span>
        </div>
      </div>
    </Link>
  );
}
