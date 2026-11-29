import { createClient } from "@/lib/supabase/server";
import { NotesSearch, type NoteEntry } from "@/components/notes-search";

export default async function NotesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data } = await supabase
    .from("topic_progress")
    .select("topic_id, status, notes, source_name, source_url, updated_at, topics(title, modules(title, tracks(title)))")
    .eq("user_id", user!.id)
    .neq("notes", "")
    .order("updated_at", { ascending: false });

  const entries: NoteEntry[] = (data ?? []).map((r) => {
    const topic = r.topics as unknown as { title: string; modules: { title: string; tracks: { title: string } } };
    return {
      topic_id: r.topic_id,
      topic: topic.title,
      track: topic.modules.tracks.title,
      status: r.status,
      notes: r.notes,
      source_name: r.source_name,
      source_url: r.source_url,
      updated_at: r.updated_at,
    };
  });

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Notes</h1>
        <p className="mt-1 text-sm text-muted">Everything you have written, searchable.</p>
      </header>
      <NotesSearch entries={entries} />
    </div>
  );
}
