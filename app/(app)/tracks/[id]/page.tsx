import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ModuleSection, type TopicWithProgress } from "@/components/module-section";
import type { Module, Progress, Topic } from "@/lib/types";

export default async function TrackPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: track } = await supabase.from("tracks").select("*").eq("slug", id).single();
  if (!track) notFound();

  const [{ data: modules }, { data: topics }, { data: progress }] = await Promise.all([
    supabase.from("modules").select("*").eq("track_id", track.id).order("sort"),
    supabase.from("topics").select("*").order("sort"),
    supabase.from("topic_progress").select("*").eq("user_id", user!.id),
  ]);

  const progressByTopic = new Map((progress ?? []).map((p: Progress) => [p.topic_id, p]));
  const moduleIds = new Set((modules ?? []).map((m: Module) => m.id));

  const total = (topics ?? []).filter((t: Topic) => moduleIds.has(t.module_id));
  const doneCount = total.filter((t: Topic) => progressByTopic.get(t.id)?.status === "done").length;
  const pct = total.length ? Math.round((doneCount / total.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-6">
        {track.image_url && (
          <div className="card mb-5 h-40 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={track.image_url} alt="" className="h-40 w-full object-cover" />
          </div>
        )}
        <h1 className="text-2xl font-semibold tracking-tight">{track.title}</h1>
        {track.subtitle && <p className="mt-1 text-sm text-muted">{track.subtitle}</p>}
        <div className="mt-4 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-accent-soft">
            <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-sm font-medium text-accent">{pct}%</span>
        </div>
      </header>

      <div className="space-y-6">
        {(modules ?? []).map((m: Module) => {
          const list: TopicWithProgress[] = (topics ?? [])
            .filter((t: Topic) => t.module_id === m.id)
            .map((t: Topic) => ({ ...t, progress: progressByTopic.get(t.id) ?? null }));
          return <ModuleSection key={m.id} title={m.title} topics={list} userId={user!.id} />;
        })}
      </div>
    </div>
  );
}
