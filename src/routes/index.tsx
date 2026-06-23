import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Blish-up — Level Up Your Content" },
      { name: "description", content: "Motivation, consistency hacks, and marketing skills to dominate the creator economy. Book live R10/hr strategy sessions with the Blish-up team." },
      { property: "og:title", content: "Blish-up — Level Up Your Content" },
      { property: "og:description", content: "Motivation, consistency hacks, and marketing skills for creators. Book 1-hour live strategy sessions for R10." },
    ],
  }),
  component: Index,
});

function Index() {
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>("14:00");
  const { user } = useAuth();

  const slots = [
    { time: "10:00", available: true },
    { time: "11:00", available: false },
    { time: "13:00", available: true },
    { time: "14:00", available: true },
    { time: "15:00", available: false },
    { time: "16:00", available: true },
  ];

  return (
    <div className="bg-background text-foreground font-sans min-h-screen pb-24">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5 px-4 py-3 flex justify-between items-center">
        <div className="font-display text-xl tracking-tighter uppercase text-primary italic">Blish-up</div>
        <div className="flex items-center gap-2">
          <Link to="/classes" className="text-[11px] font-bold uppercase tracking-wide text-zinc-300 hover:text-foreground px-2 py-1">Classes</Link>
          {user ? (
            <Link to="/submit" className="text-[10px] font-bold uppercase bg-accent text-background px-3 py-1.5 rounded-md">Submit</Link>
          ) : (
            <Link to="/auth" className="text-[10px] font-bold uppercase bg-accent text-background px-3 py-1.5 rounded-md">Log in</Link>
          )}
        </div>
      </nav>

      <main>
      {/* Hero */}
      <section className="px-6 pt-12 pb-8">
        <h1 className="font-display text-5xl uppercase leading-[0.9] tracking-tighter text-balance animate-in">
          Level Up Your <span className="text-primary">Content</span> with Blish-up
        </h1>
        <p className="mt-4 text-zinc-400 text-sm leading-relaxed max-w-[32ch] animate-in" style={{ animationDelay: "100ms" }}>
          Get the motivation, consistency hacks, and marketing skills you need to dominate the creator economy.
        </p>
        <div className="mt-8 flex flex-col gap-3 animate-in" style={{ animationDelay: "200ms" }}>
          <a
            href="#resources"
            className="w-full text-center bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all active:scale-[0.98]"
          >
            Explore Tips
          </a>
          <a
            href="#premium"
            className="w-full text-center bg-white/5 border border-white/10 text-white font-bold py-4 rounded-xl transition-all hover:bg-white/10"
          >
            Go Premium
          </a>
        </div>
      </section>

      {/* Free Access CTA */}
      <section className="px-6 py-6 grid gap-3">
        <Link
          to="/classes"
          className="block bg-zinc-900/60 border border-accent/30 rounded-2xl p-5 hover:border-accent transition-colors"
        >
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-1">Free · All Ages</p>
          <h3 className="font-bold text-lg mb-1">YouTube Advice & Marketing Classes</h3>
          <p className="text-zinc-400 text-xs">Log in with Google to unlock the full library →</p>
        </Link>
        <Link
          to={user ? "/submit" : "/auth"}
          className="block bg-zinc-900/60 border border-primary/30 rounded-2xl p-5 hover:border-primary transition-colors"
        >
          <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-1">Get Rated</p>
          <h3 className="font-bold text-lg mb-1">Submit Your Video for Honest Staff Feedback</h3>
          <p className="text-zinc-400 text-xs">Drop a link, get a real 1–5 rating and strong notes →</p>
        </Link>
      </section>


      {/* Resource Hub */}
      <section id="resources" className="px-6 py-10 scroll-mt-20">
        <div className="flex justify-between items-end mb-6">
          <h2 className="font-display text-2xl uppercase tracking-tight">Resource Hub</h2>
          <span className="font-mono text-[10px] text-zinc-500 mb-1">(01/02)</span>
        </div>

        <div className="grid gap-4">
          <article className="group bg-zinc-900/50 border border-white/5 rounded-2xl p-5 animate-in" style={{ animationDelay: "300ms" }}>
            <div className="size-10 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
              <div className="size-4 rounded-full bg-accent animate-pulse" />
            </div>
            <h3 className="font-bold text-lg mb-2">Daily Consistency</h3>
            <p className="text-zinc-400 text-xs leading-relaxed mb-4">
              Unlock the "Daily Content Challenge" tracker — daily motivational quotes, video tips, and a habit streak built for creators.
            </p>
            <div className="flex gap-2">
              <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-zinc-300">#consistency</span>
              <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-zinc-300">#growth</span>
            </div>
          </article>

          <article className="bg-zinc-900/50 border border-white/5 rounded-2xl p-5 animate-in" style={{ animationDelay: "400ms" }}>
            <div className="size-10 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
              <div className="size-4 bg-primary rotate-45" />
            </div>
            <h3 className="font-bold text-lg mb-2">Brand & Marketing</h3>
            <p className="text-zinc-400 text-xs leading-relaxed mb-4">
              Master creator branding, audience growth analytics, and sponsorship management built for long-term scale.
            </p>
            <div className="flex gap-2">
              <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-zinc-300">#analytics</span>
              <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-zinc-300">#revenue</span>
            </div>
          </article>
        </div>
      </section>

      {/* Live Booking */}
      <section id="booking" className="mx-6 p-6 bg-accent rounded-[2rem] text-background animate-in scroll-mt-20" style={{ animationDelay: "500ms" }}>
        <div className="flex justify-between items-start mb-6 gap-3">
          <div className="min-w-0">
            <h2 className="font-display text-3xl uppercase leading-none mb-1">Live Strategy</h2>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">1-Hour Intensive Session</p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-display text-4xl leading-none">R10</p>
            <p className="text-[10px] font-bold uppercase opacity-70">Per Hour</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-background/10 p-4 rounded-xl border border-background/20">
            <p className="text-[10px] font-mono font-bold uppercase mb-3 opacity-80">Available Today</p>
            <div className="grid grid-cols-3 gap-2">
              {slots.map((slot) => {
                const isSelected = selectedSlot === slot.time;
                return (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => slot.available && setSelectedSlot(slot.time)}
                    className={
                      "text-xs py-2 rounded-md font-bold transition-all " +
                      (!slot.available
                        ? "bg-background/40 text-background/50 cursor-not-allowed"
                        : isSelected
                          ? "bg-primary text-white ring-2 ring-background"
                          : "bg-background text-foreground hover:bg-background/80")
                    }
                  >
                    {slot.time}
                  </button>
                );
              })}
            </div>
          </div>
          <button
            type="button"
            onClick={() => alert(`Booking ${selectedSlot} — R10 checkout coming soon.`)}
            className="w-full bg-background text-foreground font-bold py-4 rounded-xl hover:bg-background/90 transition-all active:scale-[0.98]"
          >
            Book Now · R10
          </button>
          <p className="text-[10px] font-mono uppercase tracking-widest opacity-70 text-center">
            Secure checkout via PayFast / Stripe
          </p>
        </div>
      </section>

      {/* Premium */}
      <section id="premium" className="px-6 py-12 scroll-mt-20">
        <div className="bg-gradient-to-br from-primary to-purple-900 p-px rounded-3xl">
          <div className="bg-background rounded-[calc(1.5rem-1px)] p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="size-2 bg-primary rounded-full animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary">Premium Tier</span>
            </div>
            <h2 className="font-display text-2xl uppercase mb-6">Exclusive Perks</h2>
            <ul className="space-y-4 mb-8">
              {[
                { text: "Higher chance for YouTube collaborations", italic: true },
                { text: "Early access to future live events", italic: false },
                { text: "Exclusive Resource Drops", italic: false, bold: true },
              ].map((perk) => (
                <li key={perk.text} className="flex items-start gap-3">
                  <div className="mt-1 size-4 rounded-full border border-primary flex items-center justify-center shrink-0">
                    <div className="size-1.5 bg-primary rounded-full" />
                  </div>
                  <span className={"text-sm text-zinc-300 " + (perk.italic ? "italic " : "") + (perk.bold ? "uppercase font-bold tracking-tighter" : "")}>
                    {perk.text}
                  </span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => alert("Premium upgrade coming soon.")}
              className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-white/90 transition-all active:scale-[0.98]"
            >
              Upgrade Membership
            </button>
          </div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-white/5">
        <div className="mb-10">
          <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest mb-4">Founders</p>
          <div className="grid grid-cols-1 gap-2">
            <span className="font-display text-xl uppercase">Eccoblish</span>
            <span className="font-display text-xl uppercase">Boity</span>
            <span className="font-display text-xl uppercase">Short King</span>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <p className="font-mono text-[10px] text-zinc-500 uppercase mb-2">WhatsApp / Call</p>
            <a href="tel:0789837003" className="text-lg font-bold hover:text-accent transition-colors">078 983 7003</a>
          </div>
          <div>
            <p className="font-mono text-[10px] text-zinc-500 uppercase mb-2">Email</p>
            <a
              href="mailto:sedupanelebogang628@gmail.com"
              className="text-sm text-zinc-400 underline decoration-primary underline-offset-4 break-all"
            >
              sedupanelebogang628@gmail.com
            </a>
          </div>
        </div>

        <p className="mt-12 font-mono text-[10px] text-zinc-400 uppercase">© 2026 Blish-up System</p>
      </footer>

      {/* Chat Widget */}
      <div className="fixed bottom-6 right-6 z-[100]">
        {chatOpen && (
          <div className="absolute bottom-16 right-0 w-72 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl p-4 animate-in">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-bold text-sm">Staff & Mods</p>
                <p className="text-[10px] text-accent font-mono">● Online · 100% Free</p>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close chat"
                className="text-zinc-400 hover:text-foreground text-lg leading-none"
              >
                ×
              </button>
            </div>
            <div className="bg-background/50 rounded-lg p-3 mb-3 text-xs text-zinc-300">
              Hey creator 👋 What can the Blish-up crew help you with today?
            </div>
            <input
              type="text"
              placeholder="Type a message…"
              className="w-full bg-background border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-accent"
            />
          </div>
        )}
        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          aria-label="Chat with Staff & Mods"
          className="relative size-14 bg-accent rounded-full shadow-2xl shadow-accent/30 flex items-center justify-center ring-4 ring-background hover:scale-105 transition-transform"
        >
          <svg viewBox="0 0 24 24" fill="none" className="size-6 text-background" aria-hidden="true">
            <path d="M21 12a8 8 0 0 1-11.6 7.15L4 20l1-4.5A8 8 0 1 1 21 12Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          </svg>
          <span className="absolute -top-1 -right-1 size-3 bg-green-500 rounded-full border-2 border-background" />
        </button>
      </div>
    </div>
  );
}
