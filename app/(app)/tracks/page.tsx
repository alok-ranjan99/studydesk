import { createClient } from "@/lib/supabase/server";
import { TrackCard } from "@/components/track-card";
import type { Track } from "@/lib/types";

export default async function TracksPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const [{ data: tracks }, { data: topics }, { data: progress }] = await Promise.all([
    supabase.from("tracks").select("*").order("sort"),
    supabase.from("topics").select("id, modules!inner(track_id)"),
    supabase.from("topic_progress").select("topic_id, status").eq("user_id", user!.id),
  ]);

  const progressByTopic = new Map((progress ?? []).map((p) => [p.topic_id, p.status]));

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Tracks</h1>
        <p className="mt-1 text-sm text-muted">Each roadmap you are working through.</p>
      </header>
      <div className="grid gap-5 sm:grid-cols-2">
        {(tracks ?? []).map((track: Track) => {
          const list = (topics ?? []).filter(
            (t) => (t.modules as unknown as { track_id: string }).track_id === track.id
          );
          const done = list.filter((t) => progressByTopic.get(t.id) === "done").length;
          const prog = list.filter((t) => progressByTopic.get(t.id) === "studying").length;
          return <TrackCard key={track.id} track={track} total={list.length} done={done} studying={prog} />;
        })}
      </div>
    </div>
  );
}
