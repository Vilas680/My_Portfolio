import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShieldCheck, X } from "lucide-react";
import { navLinks, profile } from "@/lib/portfolioData";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      setScrolled(top > 24);
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, top / height) : 0);

      let current = "";
      navLinks.forEach((link) => {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= 140) current = link.id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-all duration-500 ${
          scrolled
            ? "border-white/10 bg-background/80 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary/20">
              <ShieldCheck className="h-4.5 w-4.5" size={18} />
            </span>
            <span className="font-heading text-sm font-semibold tracking-[0.18em] text-foreground">
              VILAS<span className="text-primary">.</span>
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`text-[13px] font-medium transition-colors duration-300 ${
                  active === link.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/resume"
              className="rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary"
            >
              Resume
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground transition-all duration-300 hover:shadow-[0_0_28px_-6px_hsl(var(--primary)/0.8)]"
            >
              Get in touch
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-foreground lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {open && (
          <div className="border-t border-white/10 bg-background px-5 pb-6 pt-3 shadow-2xl lg:hidden">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/5 py-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-4 flex gap-3">
                <Link
                  to="/resume"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full border border-white/15 py-2.5 text-center text-sm font-medium text-foreground"
                >
                  Resume
                </Link>
                <a
                  href={`mailto:${profile.email}`}
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-primary py-2.5 text-center text-sm font-semibold text-primary-foreground"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
      <div
        className="h-px origin-left bg-primary/70 transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}