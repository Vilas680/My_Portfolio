
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/portfolio/Reveal";
import Terminal from "@/components/portfolio/Terminal";
import TypingText from "@/components/portfolio/TypingText";
import { profile, typingRoles } from "@/lib/portfolioData";

export default function Hero() {
  const [scrolled, setScrolled] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const parallax = Math.min(scrolled, 720);

  return (
    <section id="top" className="relative px-5 pt-28 sm:px-8 sm:pt-32">
      <div className="mx-auto grid min-h-[calc(100vh-9rem)] w-full max-w-6xl items-center gap-14 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

        {/* Left Content */}
        <div>
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>

              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
                Available for opportunities
              </span>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="font-heading text-[2.6rem] font-semibold leading-[0.95] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.3rem]">
              {profile.displayName}
            </h1>
          </Reveal>

          <Reveal delay={110}>
            <div className="mt-5 flex min-h-[26px] items-center font-mono text-sm uppercase tracking-[0.12em] text-primary sm:text-base">
              <span className="mr-2 text-muted-foreground">&gt;</span>
              <TypingText words={typingRoles} />
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {profile.specialization.map((item, i) => (
                <span key={item} className="flex items-center gap-3">
                  {i > 0 && (
                    <span className="h-1 w-1 rounded-full bg-primary/60" />
                  )}
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-8 max-w-xl font-heading text-lg font-medium leading-snug text-foreground/90 sm:text-xl">
              {profile.headline}
            </p>
          </Reveal>

          {/* Buttons */}
          <Reveal delay={250}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="/Vilas Bamanavat Resume.1.pdf"
                download="Vilas Bamanavat Resume.1.pdf"
                className="btn-neon"
              >
                <Download size={16} />
                Download Resume
              </a>

              <a href="#projects" className="btn-ghost">
                Explore Projects
                <ArrowRight size={16} />
              </a>

              <a href="#contact" className="btn-ghost">
                <Mail size={16} />
                Contact Me
              </a>
            </div>
          </Reveal>

          {/* Location and Achievement */}
          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin size={13} className="text-primary" />
                {profile.location}
              </span>

              <span className="flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-primary" />
                CERT-In Hall of Fame
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right Profile Image */}
        <Reveal delay={120} className="relative">
          <div
            className="relative mx-auto max-w-sm lg:max-w-none"
            style={{ transform: `translateY(${parallax * 0.045}px)` }}
          >
            <div className="absolute -inset-6 rounded-[2.4rem] bg-gradient-to-tr from-primary/25 via-accent/20 to-transparent blur-3xl animate-glow" />

            <div className="relative overflow-hidden rounded-[1.9rem] border border-white/12 bg-white/[0.04] p-2.5 backdrop-blur-xl">
              <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

              <Image
                src={profile.photo}
                alt="Vilas Bamanavat"
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top"
                fittingType="fill"
                focalPointY={0.28}
              />

              <div className="pointer-events-none absolute inset-2.5 rounded-[1.5rem] ring-1 ring-inset ring-white/10" />
            </div>

            {/* Focus Badge */}
            <div className="absolute -bottom-6 -left-4 flex items-center gap-2 rounded-xl border border-white/12 bg-background/85 px-3.5 py-2.5 backdrop-blur-xl animate-float sm:-left-8">
              <Sparkles size={14} className="text-primary" />

              <div className="leading-tight">
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Focus
                </p>

                <p className="text-xs font-medium text-foreground">
                  VAPT & Web Security
                </p>
              </div>
            </div>

          </div>
        </Reveal>
      </div>

      {/* Terminal Section */}
      <div className="mx-auto mt-4 w-full max-w-6xl pb-16 lg:pb-24">
        <Reveal delay={80} className="mx-auto max-w-2xl">
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
