import { createClient } from "@/lib/supabase/server";
import { TrackCard } from "@/components/track-card";
import type { Track } from "@/lib/types";

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const [{ data: tracks }, { data: topics }, { data: progress }] = await Promise.all([
    supabase.from("tracks").select("*").order("sort"),
    supabase.from("topics").select("id, title, modules!inner(track_id, title)"),
    supabase.from("topic_progress").select("topic_id, status, updated_at").eq("user_id", user!.id),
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

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">Your learning at a glance.</p>
      </header>

      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <p className="text-sm text-muted">Topics completed</p>
          <p className="mt-1 text-3xl font-semibold">{totalDone}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-muted">In progress</p>
          <p className="mt-1 text-3xl font-semibold">{studying.length}</p>
        </div>
        <div className="card p-5 max-sm:col-span-2">
          <p className="text-sm text-muted">Study streak</p>
          <p className="mt-1 text-3xl font-semibold">{streak} {streak === 1 ? "day" : "days"}</p>
        </div>
      </div>

      {studying.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted">Currently studying</h2>
          <div className="card divide-y divide-card-border">
            {studying.map((t) => (
              <div key={t.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <span>{t.title}</span>
                <span className="text-xs text-muted">{(t.modules as unknown as { title: string }).title}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted">Tracks</h2>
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
