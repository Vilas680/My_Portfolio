import { useEffect, useState } from "react";
import { profile } from "@/lib/portfolioData";

export default function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const hide = setTimeout(() => setDone(true), 900);
    const remove = setTimeout(() => setHidden(true), 1600);
    return () => {
      clearTimeout(hide);
      clearTimeout(remove);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-background transition-opacity duration-700 ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute h-64 w-64 rounded-full bg-primary/10 blur-[100px]" />
      <div className="relative flex flex-col items-center gap-5">
        <span className="font-heading text-4xl font-semibold tracking-[0.35em] text-foreground text-glow">
          VB
        </span>
        <span className="h-px w-24 overflow-hidden bg-white/10">
          <span className="block h-px w-1/2 animate-loader-bar bg-primary" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          {profile.name}
        </span>
      </div>
    </div>
  );
}