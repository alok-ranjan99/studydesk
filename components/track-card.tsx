import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Track } from "@/lib/types";

export function TrackCard({ track, total, done, studying }: {
  track: Track; total: number; done: number; studying: number;
}) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <Link href={`/tracks/${track.slug}`} className="card card-hover block overflow-hidden">
      <div className="relative h-32 w-full overflow-hidden bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-500">
        {track.image_url && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={track.image_url} alt="" className="h-32 w-full object-cover opacity-80 mix-blend-luminosity" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <h3 className="absolute bottom-3 left-4 right-4 font-semibold tracking-tight text-white drop-shadow">
          {track.title}
        </h3>
      </div>
      <div className="p-5">
        {track.subtitle && <p className="text-sm text-muted">{track.subtitle}</p>}
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-accent-soft">
          <div className="gradient-bar h-full rounded-full transition-all" style={{ width: `${Math.max(pct, 2)}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-muted">
          <span>{done}/{total} done{studying > 0 ? `, ${studying} in progress` : ""}</span>
          <span className="flex items-center gap-1 font-semibold text-accent">
            {pct}% <ChevronRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );
}
