import { BadgeCheck, GraduationCap } from "lucide-react";
import Reveal from "@/components/portfolio/Reveal";
import Section from "@/components/portfolio/Section";
import SectionHeading from "@/components/portfolio/SectionHeading";
import { certifications, education } from "@/lib/portfolioData";

export default function Credentials() {
  return (
    <Section id="credentials">
      <SectionHeading
        eyebrow="06 — Certifications & Education"
        title="Training, networking and the degree behind it."
        description="What I've completed, what I'm studying now, and the academic foundation underneath."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="glass-card h-full p-6 transition-colors duration-500 hover:border-primary/25 sm:p-7">
            <div className="flex items-center gap-2.5 border-b border-white/8 pb-4">
              <BadgeCheck size={16} className="text-primary" />
              <h3 className="font-heading text-sm font-semibold tracking-wide text-foreground">
                Certifications & Training
              </h3>
            </div>

            <ul className="mt-2 divide-y divide-white/8">
              {certifications.map((item) => (
                <li
                  key={item.title}
                  className="group flex items-start justify-between gap-4 py-4 transition-colors duration-300"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{item.org}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground/80">
                      {item.detail}
                    </p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    {item.state}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="glass-card h-full p-6 transition-colors duration-500 hover:border-primary/25 sm:p-7">
            <div className="flex items-center gap-2.5 border-b border-white/8 pb-4">
              <GraduationCap size={16} className="text-primary" />
              <h3 className="font-heading text-sm font-semibold tracking-wide text-foreground">
                Education
              </h3>
            </div>

            <ul className="mt-2 divide-y divide-white/8">
              {education.map((item) => (
                <li key={item.degree} className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.degree}</p>
                    <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    {item.state}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 rounded-xl border border-white/10 bg-background/40 p-4 text-xs leading-relaxed text-muted-foreground">
              Currently deepening practical networking knowledge through CCNA study, alongside
              continued hands-on security testing.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}