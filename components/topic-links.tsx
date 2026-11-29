"use client";
import { useState } from "react";
import { ChevronDown, ExternalLink, Link2, PlayCircle } from "lucide-react";
import { isVideo } from "@/lib/resources";
import type { Ref } from "@/lib/types";

function RefLink({ r }: { r: Ref }) {
  return (
    <a href={r.url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-accent hover:underline">
      {isVideo(r.url) ? <PlayCircle size={14} className="shrink-0" /> : <ExternalLink size={12} className="shrink-0" />}
      <span>{r.label}</span>
    </a>
  );
}

/** Collapsed by default. Click to show videos, resources and your own references. */
export function TopicLinks({ resources, mine = [], className = "" }: {
  resources: Ref[]; mine?: Ref[]; className?: string;
}) {
  const [open, setOpen] = useState(false);
  const total = resources.length + mine.length;
  if (total === 0) return null;
  const videos = resources.filter((r) => isVideo(r.url));
  const links = resources.filter((r) => !isVideo(r.url));
  return (
    <div className={className}>
      <button
        onClick={() => setOpen(!open)} aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent transition hover:opacity-80"
      >
        <Link2 size={12} /> {total} {total === 1 ? "link" : "links"}
        <ChevronDown size={12} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="mt-3 space-y-3">
          {videos.length > 0 && (
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Videos</p>
              <div className="space-y-1">{videos.map((r, i) => <RefLink key={i} r={r} />)}</div>
            </div>
          )}
          {links.length > 0 && (
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Resources</p>
              <div className="space-y-1">{links.map((r, i) => <RefLink key={i} r={r} />)}</div>
            </div>
          )}
          {mine.length > 0 && (
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">My references</p>
              <div className="space-y-1">{mine.map((r, i) => <RefLink key={i} r={r} />)}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
