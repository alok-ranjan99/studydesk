"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Circle, LoaderCircle, CircleCheck, ChevronDown, Plus, Trash2, ExternalLink } from "lucide-react";
import type { Progress, Ref, Status, Topic } from "@/lib/types";
import { topicRefs } from "@/lib/resources";

export type TopicWithProgress = Topic & { progress: Progress | null };

const nextStatus: Record<Status, Status> = {
  not_started: "studying",
  studying: "done",
  done: "not_started",
};

function StatusIcon({ status }: { status: Status }) {
  if (status === "done") return <CircleCheck size={18} className="text-done" />;
  if (status === "studying") return <LoaderCircle size={18} className="text-studying" />;
  return <Circle size={18} className="text-muted" />;
}

export function ModuleSection({ title, topics, userId }: {
  title: string; topics: TopicWithProgress[]; userId: string;
}) {
  const done = topics.filter((t) => (t.progress?.status ?? "not_started") === "done").length;
  return (
    <section className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-card-border px-5 py-4">
        <h2 className="font-medium tracking-tight">{title}</h2>
        <span className="text-xs text-muted">{done}/{topics.length} done</span>
      </div>
      <div className="divide-y divide-card-border">
        {topics.map((t) => <TopicRow key={t.id} topic={t} userId={userId} />)}
      </div>
    </section>
  );
}

function TopicRow({ topic, userId }: { topic: TopicWithProgress; userId: string }) {
  const supabase = createClient();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>(topic.progress?.status ?? "not_started");
  const [sourceName, setSourceName] = useState(topic.progress?.source_name ?? "");
  const [sourceUrl, setSourceUrl] = useState(topic.progress?.source_url ?? "");
  const [refs, setRefs] = useState<Ref[]>(topic.progress?.refs ?? []);
  const [notes, setNotes] = useState(topic.progress?.notes ?? "");
  const [newLabel, setNewLabel] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  async function save(patch?: Partial<Progress>) {
    setSaving(true);
    const row = {
      user_id: userId,
      topic_id: topic.id,
      status,
      source_name: sourceName || null,
      source_url: sourceUrl || null,
      refs,
      notes,
      updated_at: new Date().toISOString(),
      ...patch,
    };
    await supabase.from("topic_progress").upsert(row);
    setSaving(false);
    setDirty(false);
  }

  async function cycleStatus() {
    const s = nextStatus[status];
    setStatus(s);
    await save({ status: s });
  }

  function normalizeUrl(u: string) {
    const t = u.trim();
    return /^https?:\/\//i.test(t) ? t : `https://${t}`;
  }

  async function addRef() {
    if (!newUrl.trim()) return;
    const url = normalizeUrl(newUrl);
    let label = newLabel.trim();
    if (!label) {
      try { label = new URL(url).hostname.replace(/^www\./, ""); } catch { return; }
    }
    const next = [...refs, { label, url }];
    setRefs(next);
    setNewLabel("");
    setNewUrl("");
    await save({ refs: next });
  }

  async function removeRef(index: number) {
    const next = refs.filter((_, j) => j !== index);
    setRefs(next);
    await save({ refs: next });
  }

  const curated = topicRefs(topic.title, topic.refs);
  const curatedUrls = new Set(curated.map((r) => r.url));
  const myRefs = refs.filter((r) => !curatedUrls.has(r.url));
  const chips = [...curated, ...myRefs];

  return (
    <div>
      <div className="flex items-center gap-3 px-5 py-3">
        <button onClick={cycleStatus} aria-label="Change status" className="shrink-0 transition hover:opacity-70">
          <StatusIcon status={status} />
        </button>
        <button onClick={() => setOpen(!open)} className="flex flex-1 items-center justify-between gap-3 text-left">
          <span className={`text-sm ${status === "done" ? "text-muted line-through" : ""}`}>{topic.title}</span>
          <ChevronDown size={14} className={`shrink-0 text-muted transition ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      {!open && chips.length > 0 && (
        <div className="flex flex-wrap gap-1.5 px-5 pb-3 pl-[3.25rem]">
          {chips.map((r, i) => (
            <a key={i} href={r.url} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs text-accent hover:underline">
              {r.label} <ExternalLink size={10} />
            </a>
          ))}
        </div>
      )}

      {open && (
        <div className="space-y-4 border-t border-card-border bg-background/50 px-5 py-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-muted">Studying from</label>
              <input
                value={sourceName} onChange={(e) => { setSourceName(e.target.value); setDirty(true); }}
                placeholder="e.g. Kaggle Learn, YouTube, docs"
                className="w-full rounded-xl border border-card-border bg-card px-3 py-1.5 text-sm outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-muted">Source link</label>
              <input
                value={sourceUrl} onChange={(e) => { setSourceUrl(e.target.value); setDirty(true); }}
                placeholder="https://..."
                className="w-full rounded-xl border border-card-border bg-card px-3 py-1.5 text-sm outline-none focus:border-accent"
              />
            </div>
          </div>

          <div>
            <p className="mb-1 text-xs text-muted">References</p>
            <ul className="space-y-1">
              {curated.map((r, i) => (
                <li key={`c${i}`} className="flex items-center gap-2 text-sm">
                  <a href={r.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-accent hover:underline">
                    {r.label} <ExternalLink size={12} />
                  </a>
                </li>
              ))}
              {refs.map((r, i) => (
                <li key={`m${i}`} className="flex items-center gap-2 text-sm">
                  <a href={r.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-accent hover:underline">
                    {r.label} <ExternalLink size={12} />
                  </a>
                  <button onClick={() => removeRef(i)} aria-label="Remove reference" className="text-muted hover:text-foreground">
                    <Trash2 size={12} />
                  </button>
                </li>
              ))}
              {curated.length + refs.length === 0 && <li className="text-xs text-muted">No references yet. Add as many as you like below.</li>}
            </ul>
            <div className="mt-2 flex gap-2">
              <input
                value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="Label (optional)"
                className="w-32 rounded-xl border border-card-border bg-card px-2 py-1 text-xs outline-none focus:border-accent"
              />
              <input
                value={newUrl} onChange={(e) => setNewUrl(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addRef(); }} placeholder="Paste link, press Enter to add"
                className="flex-1 rounded-xl border border-card-border bg-card px-2 py-1 text-xs outline-none focus:border-accent"
              />
              <button onClick={addRef} aria-label="Add reference" className="rounded-xl border border-card-border px-2 text-muted hover:text-foreground">
                <Plus size={14} />
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-muted">Notes</label>
            <textarea
              value={notes} onChange={(e) => { setNotes(e.target.value); setDirty(true); }}
              rows={3} placeholder="Key takeaways, doubts, things to revise..."
              className="w-full rounded-xl border border-card-border bg-card px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>

          {dirty && (
            <button
              onClick={() => save()} disabled={saving}
              className="gradient-brand rounded-full px-4 py-1.5 text-sm font-medium text-white shadow-md shadow-emerald-500/25 hover:opacity-90 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
