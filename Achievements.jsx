import { ShieldCheck, Trophy } from "lucide-react";
import Reveal from "@/components/portfolio/Reveal";
import Section from "@/components/portfolio/Section";
import SectionHeading from "@/components/portfolio/SectionHeading";
import { achievement } from "@/lib/portfolioData";

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading
        eyebrow="05 — Achievements"
        title="Recognised where it counts."
        description="A responsible disclosure that was acknowledged at the national level."
      />

      <Reveal delay={80}>
        <div className="relative mt-14 overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/[0.1] via-white/[0.03] to-transparent p-7 backdrop-blur-xl sm:p-10">
          <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-primary/15 blur-[90px]" />
          <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-accent/12 blur-[100px]" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <Trophy size={18} />
                </span>
                <span className="chip border-primary/25 text-primary">{achievement.tag}</span>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                {achievement.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-foreground/80">
                {achievement.organisation}
              </p>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
                {achievement.description}
              </p>
            </div>

            <div className="space-y-2.5">
              {achievement.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-background/40 px-4 py-3"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {fact.label}
                  </span>
                  <span className="flex items-center gap-2 text-right text-[13px] font-medium text-foreground">
                    <ShieldCheck size={13} className="shrink-0 text-primary" />
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}