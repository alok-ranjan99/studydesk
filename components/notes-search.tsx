"use client";
import { useState } from "react";
import { Search, ExternalLink } from "lucide-react";
import type { Status } from "@/lib/types";

export type NoteEntry = {
  topic_id: string;
  topic: string;
  track: string;
  status: Status;
  notes: string;
  source_name: string | null;
  source_url: string | null;
  updated_at: string;
};

export function NotesSearch({ entries }: { entries: NoteEntry[] }) {
  const [q, setQ] = useState("");
  const filtered = entries.filter((e) =>
    (e.topic + " " + e.track + " " + e.notes).toLowerCase().includes(q.toLowerCase())
  );
  return (
    <div>
      <div className="relative mb-5">
        <Search size={16} className="absolute left-3 top-2.5 text-muted" />
        <input
          value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notes, topics, tracks..."
          className="w-full rounded-xl border border-card-border bg-card py-2 pl-9 pr-3 text-sm outline-none focus:border-accent"
        />
      </div>
      {filtered.length === 0 && (
        <p className="text-sm text-muted">
          {entries.length === 0 ? "No notes yet. Open any topic in a track and start writing." : "Nothing matches your search."}
        </p>
      )}
      <div className="space-y-4">
        {filtered.map((e) => (
          <article key={e.topic_id} className="card p-5">
            <div className="mb-2 flex items-center justify-between gap-3">
              <h3 className="font-medium tracking-tight">{e.topic}</h3>
              <span className="shrink-0 text-xs text-muted">{e.track}</span>
            </div>
            <p className="whitespace-pre-wrap text-sm text-muted">{e.notes}</p>
            <div className="mt-3 flex items-center justify-between text-xs text-muted">
              {e.source_url ? (
                <a href={e.source_url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-accent hover:underline">
                  {e.source_name ?? "Source"} <ExternalLink size={11} />
                </a>
              ) : <span>{e.source_name ?? ""}</span>}
              <span>Updated {new Date(e.updated_at).toLocaleDateString()}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
