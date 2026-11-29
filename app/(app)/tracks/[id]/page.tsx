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
        <div className="card relative mb-5 h-36 overflow-hidden sm:h-44">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-300 via-teal-400 to-emerald-600" />
          {track.image_url && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={track.image_url} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-multiply" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-emerald-950/10 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5">
            <h1 className="text-xl font-semibold tracking-tight text-white drop-shadow sm:text-2xl">{track.title}</h1>
            {track.subtitle && <p className="mt-0.5 text-sm text-white/80">{track.subtitle}</p>}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-accent-soft">
            <div className="gradient-bar h-full rounded-full transition-all" style={{ width: `${Math.max(pct, 1)}%` }} />
          </div>
          <span className="text-sm font-semibold text-accent">{pct}%</span>
        </div>
        <p className="mt-1.5 text-xs text-muted">{doneCount}/{total.length} topics completed</p>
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
