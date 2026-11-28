export type Ref = { label: string; url: string };

export type Track = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  image_url: string | null;
  sort: number;
};

export type Module = {
  id: string;
  track_id: string;
  title: string;
  sort: number;
};

export type Topic = {
  id: string;
  module_id: string;
  title: string;
  refs: Ref[];
  sort: number;
};

export type Status = "not_started" | "studying" | "done";

export type Progress = {
  user_id: string;
  topic_id: string;
  status: Status;
  source_name: string | null;
  source_url: string | null;
  refs: Ref[];
  notes: string;
  updated_at: string;
};
