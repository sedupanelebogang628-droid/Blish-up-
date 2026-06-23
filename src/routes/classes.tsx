import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/classes")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Free Classes — Blish-up" },
      { name: "description", content: "Free YouTube advice and marketing classes for creators of all ages. Family-friendly content from the Blish-up team." },
    ],
  }),
  component: ClassesPage,
});

const classes = [
  {
    tag: "YouTube",
    title: "YouTube Growth 101",
    desc: "Thumbnails, titles, and the first 30 seconds — what actually moves the algorithm in 2026.",
    duration: "12 min read",
  },
  {
    tag: "Consistency",
    title: "The 7-Day Upload Sprint",
    desc: "A repeatable framework to ship a week of content in one afternoon without burning out.",
    duration: "9 min read",
  },
  {
    tag: "Marketing",
    title: "Brand Voice for Creators",
    desc: "Stand out in a crowded niche by nailing tone, hooks, and a recognizable visual identity.",
    duration: "15 min read",
  },
  {
    tag: "Marketing",
    title: "Free Tools for Promoting Videos",
    desc: "Zero-budget distribution: cross-posting, communities, and turning one video into ten.",
    duration: "10 min read",
  },
  {
    tag: "Mindset",
    title: "Staying Motivated as a Small Creator",
    desc: "How to keep posting when the views aren't there yet — habits that compound.",
    duration: "7 min read",
  },
  {
    tag: "YouTube",
    title: "Reading Your Analytics",
    desc: "CTR, AVD, retention curves — what each chart is telling you and what to change.",
    duration: "11 min read",
  },
];

function ClassesPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [user, loading, navigate]);

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  }

  if (loading || !user) {
    return <div className="bg-background min-h-screen flex items-center justify-center text-zinc-400 text-sm">Loading…</div>;
  }

  return (
    <div className="bg-background text-foreground min-h-screen pb-16">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5 px-4 py-3 flex items-center justify-between gap-3">
        <a href="/" className="font-display text-lg uppercase italic text-primary">Blish-up</a>
        <div className="flex items-center gap-2">
          <Link to="/submit" className="text-xs font-bold bg-accent text-background px-3 py-2 rounded-lg">Submit Video</Link>
          <button onClick={signOut} className="text-xs text-zinc-400 hover:text-foreground">Sign out</button>
        </div>
      </nav>

      <main>
      <section className="px-6 pt-10 pb-6">
        <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-2">100% Free · All Ages</p>
        <h1 className="font-display text-4xl uppercase leading-[0.9] tracking-tighter">
          Free <span className="text-primary">Classes</span>
        </h1>
        <p className="mt-3 text-zinc-400 text-sm max-w-[36ch]">
          YouTube advice and marketing skills, taught by the Blish-up crew. New drops every week.
        </p>
      </section>

      <section className="px-6 grid gap-4">
        {classes.map((c, i) => (
          <article
            key={c.title}
            className="bg-zinc-900/50 border border-white/5 rounded-2xl p-5 animate-in"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="px-2 py-1 bg-primary/15 text-primary rounded text-[10px] font-mono uppercase">{c.tag}</span>
              <span className="font-mono text-[10px] text-zinc-500">{c.duration}</span>
            </div>
            <h3 className="font-bold text-lg mb-2">{c.title}</h3>
            <p className="text-zinc-400 text-xs leading-relaxed">{c.desc}</p>
          </article>
        ))}
      </section>
      </main>
    </div>
  );
}
