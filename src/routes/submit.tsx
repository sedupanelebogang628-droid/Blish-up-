import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/submit")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Submit a Video — Blish-up" },
      { name: "description", content: "Submit your video and get strong, honest feedback from the Blish-up staff. Free for all creators." },
    ],
  }),
  component: SubmitPage,
});

const schema = z.object({
  title: z.string().trim().min(2, "Add a title").max(120),
  video_url: z.string().trim().url("Enter a valid video URL"),
  description: z.string().trim().max(800).optional(),
});

type Submission = {
  id: string;
  title: string;
  video_url: string;
  status: string;
  created_at: string;
  video_feedback: { rating: number; feedback: string; created_at: string }[];
};

function SubmitPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [desc, setDesc] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [items, setItems] = useState<Submission[]>([]);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [user, loading, navigate]);

  async function load() {
    if (!user) return;
    const { data, error } = await supabase
      .from("video_submissions")
      .select("id,title,video_url,status,created_at,video_feedback(rating,feedback,created_at)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    if (!error && data) setItems(data as Submission[]);
  }
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [user]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    const parsed = schema.safeParse({ title, video_url: url, description: desc });
    if (!parsed.success) {
      setMsg({ type: "err", text: parsed.error.issues[0].message });
      return;
    }
    if (!user) return;
    setBusy(true);
    const { error } = await supabase.from("video_submissions").insert({
      user_id: user.id,
      title: parsed.data.title,
      video_url: parsed.data.video_url,
      description: parsed.data.description ?? null,
    });
    setBusy(false);
    if (error) {
      setMsg({ type: "err", text: "Couldn't submit. Try again." });
      return;
    }
    setTitle(""); setUrl(""); setDesc("");
    setMsg({ type: "ok", text: "Submitted! Staff will review and leave honest feedback." });
    load();
  }

  if (loading || !user) {
    return <div className="bg-background min-h-screen flex items-center justify-center text-zinc-400 text-sm">Loading…</div>;
  }

  return (
    <div className="bg-background text-foreground min-h-screen pb-20">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5 px-4 py-3 flex items-center justify-between">
        <a href="/" className="font-display text-lg uppercase italic text-primary">Blish-up</a>
        <Link to="/classes" className="text-xs text-zinc-400 hover:text-foreground">Classes</Link>
      </nav>

      <main>
      <section className="px-6 pt-10 pb-6">
        <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-2">Strong · Honest · Free</p>
        <h1 className="font-display text-4xl uppercase leading-[0.9] tracking-tighter">
          Submit a <span className="text-primary">Video</span>
        </h1>
        <p className="mt-3 text-zinc-400 text-sm max-w-[36ch]">
          Drop a link — YouTube, TikTok, Instagram. The staff will rate it 1–5 and leave real, useful feedback.
        </p>
      </section>

      <form onSubmit={submit} className="px-6 grid gap-3">
        <label className="grid gap-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Title</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={120}
            placeholder="My new vlog"
            className="bg-zinc-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent"
          />
        </label>
        <label className="grid gap-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Video URL</span>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://youtube.com/watch?v=…"
            inputMode="url"
            className="bg-zinc-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent"
          />
        </label>
        <label className="grid gap-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">What to focus on (optional)</span>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            maxLength={800}
            rows={3}
            placeholder="Hook, pacing, thumbnail…"
            className="bg-zinc-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent resize-none"
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary/90 transition-all active:scale-[0.98] disabled:opacity-60"
        >
          {busy ? "Submitting…" : "Submit for Review"}
        </button>
        {msg && (
          <p className={"text-xs " + (msg.type === "ok" ? "text-accent" : "text-red-400")}>{msg.text}</p>
        )}
      </form>

      <section className="px-6 mt-10">
        <h2 className="font-display text-xl uppercase tracking-tight mb-4">Your Submissions</h2>
        {items.length === 0 ? (
          <p className="text-zinc-500 text-sm">No submissions yet — drop your first video above.</p>
        ) : (
          <div className="grid gap-3">
            {items.map((s) => (
              <article key={s.id} className="bg-zinc-900/50 border border-white/5 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2 gap-2">
                  <h3 className="font-bold text-sm truncate">{s.title}</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-white/5 text-zinc-300">{s.status}</span>
                </div>
                <a href={s.video_url} target="_blank" rel="noreferrer" className="text-[11px] font-mono text-accent break-all underline underline-offset-2">
                  {s.video_url}
                </a>
                {s.video_feedback?.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {s.video_feedback.map((f, i) => (
                      <div key={i} className="bg-background/60 border border-white/5 rounded-lg p-3">
                        <div className="text-[10px] font-mono text-primary mb-1">
                          {"★".repeat(f.rating)}{"☆".repeat(5 - f.rating)} · Staff
                        </div>
                        <p className="text-xs text-zinc-300 leading-relaxed">{f.feedback}</p>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
      </main>
    </div>
  );
}
