import { createClient } from "@/lib/supabase/server";
import { TrackCard } from "@/components/track-card";
import { CircleCheck, Flame, BookOpen } from "lucide-react";
import type { Track, Ref } from "@/lib/types";
import { topicRefs } from "@/lib/resources";

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const [{ data: tracks }, { data: topics }, { data: progress }] = await Promise.all([
    supabase.from("tracks").select("*").order("sort"),
    supabase.from("topics").select("id, title, refs, modules!inner(track_id, title)"),
    supabase.from("topic_progress").select("topic_id, status, updated_at, refs").eq("user_id", user!.id),
  ]);

  const progressByTopic = new Map((progress ?? []).map((p) => [p.topic_id, p]));
  const topicsByTrack = new Map<string, typeof topics>();
  for (const t of topics ?? []) {
    const trackId = (t.modules as unknown as { track_id: string }).track_id;
    const arr = topicsByTrack.get(trackId) ?? [];
    arr.push(t);
    topicsByTrack.set(trackId, arr);
  }

  const studying = (topics ?? []).filter((t) => progressByTopic.get(t.id)?.status === "studying");

  const days = new Set(
    (progress ?? []).map((p) => new Date(p.updated_at).toDateString())
  );
  let streak = 0;
  const d = new Date();
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1);
  while (days.has(d.toDateString())) {
    streak++;
    d.setDate(d.getDate() - 1);
  }

  const totalDone = (progress ?? []).filter((p) => p.status === "done").length;

  const stats = [
    { label: "Topics completed", value: totalDone, icon: CircleCheck, tile: "from-emerald-400 to-teal-500", glow: "shadow-emerald-500/30" },
    { label: "In progress", value: studying.length, icon: BookOpen, tile: "from-sky-400 to-blue-500", glow: "shadow-sky-500/30" },
    { label: "Study streak", value: `${streak} ${streak === 1 ? "day" : "days"}`, icon: Flame, tile: "from-amber-400 to-orange-500", glow: "shadow-orange-500/30" },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Welcome back, <span className="gradient-text">keep learning.</span>
        </h1>
        <p className="mt-2 text-sm text-muted">Your study progress at a glance.</p>
      </header>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, tile, glow }) => (
          <div key={label} className="card card-hover flex items-center gap-4 p-5">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${tile} ${glow}`}>
              <Icon size={22} />
            </div>
            <div>
              <p className="text-2xl font-semibold tracking-tight">{value}</p>
              <p className="text-xs text-muted">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {studying.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">Currently studying</h2>
          <div className="card divide-y divide-card-border">
            {studying.map((t) => (
              <div key={t.id} className="px-5 py-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2.5">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500" />
                    {t.title}
                  </span>
                  <span className="shrink-0 text-xs text-muted">{(t.modules as unknown as { title: string }).title}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5 pl-4">
                  {[...topicRefs(t.title, t.refs as Ref[]), ...((progressByTopic.get(t.id)?.refs as Ref[] | undefined) ?? [])].map((r, i) => (
                    <a key={i} href={r.url} target="_blank" rel="noreferrer"
                      className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs text-accent hover:underline">{r.label}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">Your tracks</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {(tracks ?? []).map((track: Track) => {
            const list = topicsByTrack.get(track.id) ?? [];
            const done = list.filter((t) => progressByTopic.get(t.id)?.status === "done").length;
            const prog = list.filter((t) => progressByTopic.get(t.id)?.status === "studying").length;
            return <TrackCard key={track.id} track={track} total={list.length} done={done} studying={prog} />;
          })}
        </div>
      </section>
    </div>
  );
}
