import { Briefcase, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/portfolio/Reveal";
import Section from "@/components/portfolio/Section";
import SectionHeading from "@/components/portfolio/SectionHeading";
import { internship } from "@/lib/portfolioData";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="03 — Experience"
        title="Where the practice became real."
        description="Hands-on security work across assessment, testing and reporting."
      />

      <Reveal delay={80}>
        <div className="glass-card relative mt-14 overflow-hidden p-6 sm:p-9">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                <Briefcase size={18} />
              </span>

              <h3 className="mt-6 font-heading text-2xl font-semibold leading-snug tracking-tight text-foreground">
                {internship.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary">{internship.company}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {internship.duration}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {internship.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {internship.focus.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <ul className="space-y-3 border-white/8 lg:border-l lg:pl-10">
              {internship.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-primary/80" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}