import { createClient } from "@/lib/supabase/server";

export default async function HistoryPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data } = await supabase
    .from("topic_progress")
    .select("topic_id, status, updated_at, topics(title, modules(title, tracks(title)))")
    .eq("user_id", user!.id)
    .order("updated_at", { ascending: false });

  const byDay = new Map<string, typeof data>();
  for (const r of data ?? []) {
    const day = new Date(r.updated_at).toLocaleDateString("en-IN", {
      weekday: "short", day: "numeric", month: "short", year: "numeric",
    });
    const arr = byDay.get(day) ?? [];
    arr.push(r);
    byDay.set(day, arr);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">History</h1>
        <p className="mt-1 text-sm text-muted">What you touched, day by day.</p>
      </header>
      {byDay.size === 0 && <p className="text-sm text-muted">No activity yet. Start checking off topics in a track.</p>}
      <div className="space-y-6">
        {[...byDay.entries()].map(([day, rows]) => (
          <section key={day}>
            <h2 className="mb-2 text-sm font-medium text-muted">{day}</h2>
            <div className="card divide-y divide-card-border">
              {(rows ?? []).map((r) => {
                const topic = r.topics as unknown as { title: string; modules: { title: string; tracks: { title: string } } };
                return (
                  <div key={r.topic_id + r.updated_at} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
                    <span>{topic.title}</span>
                    <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
                      <span>{topic.modules.tracks.title}</span>
                      <span className={
                        r.status === "done" ? "text-done" : r.status === "studying" ? "text-studying" : ""
                      }>
                        {r.status === "done" ? "Done" : r.status === "studying" ? "In progress" : "Not started"}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
