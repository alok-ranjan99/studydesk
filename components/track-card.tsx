import Link from "next/link";
import type { Track } from "@/lib/types";

export function TrackCard({ track, total, done, studying }: {
  track: Track; total: number; done: number; studying: number;
}) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <Link href={`/tracks/${track.slug}`} className="card block overflow-hidden transition hover:border-accent">
      {track.image_url && (
        <div className="h-28 w-full bg-accent-soft">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={track.image_url} alt="" className="h-28 w-full object-cover" />
        </div>
      )}
      <div className="p-5">
        <h3 className="font-semibold tracking-tight">{track.title}</h3>
        {track.subtitle && <p className="mt-0.5 text-sm text-muted">{track.subtitle}</p>}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-accent-soft">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-muted">
          <span>{done}/{total} done{studying > 0 ? `, ${studying} in progress` : ""}</span>
          <span className="font-medium text-accent">{pct}%</span>
        </div>
      </div>
    </Link>
  );
}
