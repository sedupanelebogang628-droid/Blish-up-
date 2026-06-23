import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { lovable } from "@/integrations/lovable";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — Blish-up" },
      { name: "description", content: "Sign in with Google to access free YouTube advice, marketing classes, and submit your videos for honest staff feedback." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user) navigate({ to: "/classes" });
  }, [user, loading, navigate]);

  async function signIn() {
    setBusy(true);
    setErr(null);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin + "/classes",
    });
    if (result.error) {
      setErr("Sign in failed. Please try again.");
      setBusy(false);
      return;
    }
    if (result.redirected) return;
    navigate({ to: "/classes" });
  }

  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <nav className="px-4 py-3 border-b border-white/5">
        <a href="/" className="font-display text-xl uppercase italic text-primary">Blish-up</a>
      </nav>
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-3">Creator Access · Free</p>
          <h1 className="font-display text-4xl uppercase leading-[0.9] tracking-tighter mb-3">
            Sign in to <span className="text-primary">Blish-up</span>
          </h1>
          <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
            Unlock free YouTube advice, marketing classes, and submit your videos for honest staff feedback. Family-friendly · all ages welcome.
          </p>

          <button
            type="button"
            onClick={signIn}
            disabled={busy}
            className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-white/90 transition-all active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-3"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              <path fill="#4285F4" d="M21.6 12.227c0-.709-.064-1.39-.182-2.045H12v3.868h5.382a4.6 4.6 0 0 1-1.995 3.018v2.51h3.227c1.886-1.736 2.986-4.295 2.986-7.35Z"/>
              <path fill="#34A853" d="M12 22c2.7 0 4.964-.895 6.618-2.422l-3.227-2.51c-.895.6-2.04.955-3.391.955-2.609 0-4.818-1.763-5.605-4.13H3.064v2.59A9.996 9.996 0 0 0 12 22Z"/>
              <path fill="#FBBC05" d="M6.395 13.892a6 6 0 0 1 0-3.785V7.518H3.064a10.001 10.001 0 0 0 0 8.964l3.331-2.59Z"/>
              <path fill="#EA4335" d="M12 5.977c1.468 0 2.786.505 3.823 1.495l2.868-2.868C16.96 2.99 14.696 2 12 2 8.118 2 4.768 4.236 3.064 7.518l3.331 2.59C7.182 7.74 9.391 5.977 12 5.977Z"/>
            </svg>
            {busy ? "Opening Google…" : "Continue with Google"}
          </button>
          {err && <p className="mt-4 text-xs text-red-400">{err}</p>}
          <p className="mt-6 text-[10px] font-mono uppercase tracking-widest text-zinc-500 text-center">
            Google sign-in only · No passwords
          </p>
        </div>
      </main>
    </div>
  );
}
