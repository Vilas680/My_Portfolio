import Reveal from "@/components/portfolio/Reveal";
import Section from "@/components/portfolio/Section";
import SectionHeading from "@/components/portfolio/SectionHeading";
import SkillIcon from "@/components/portfolio/SkillIcon";
import { skillGroups } from "@/lib/portfolioData";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="02 — Technical Skills"
        title="The toolkit behind the assessment."
        description="Tools and concepts I work with across web application security, testing and networking."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 90}>
            <div className="glass-card group/card h-full p-5 transition-colors duration-500 hover:border-primary/25 sm:p-6">
              <div className="mb-5 border-b border-white/8 pb-4">
                <h3 className="font-heading text-sm font-semibold tracking-wide text-foreground">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{group.note}</p>
              </div>

              <ul className="space-y-2">
                {group.items.map((skill, i) => (
                  <li
                    key={skill.name}
                    className="group relative flex items-center gap-3 overflow-hidden rounded-lg border border-transparent px-2.5 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/10 hover:bg-white/[0.05]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-muted-foreground transition-all duration-300 group-hover:border-primary/40 group-hover:text-primary">
                      <SkillIcon name={skill.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span className="block truncate text-[11px] text-muted-foreground">
                        {skill.note}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground/50">
                      0{i + 1}
                    </span>

                    <span className="absolute inset-x-2.5 bottom-0 h-[2px] overflow-hidden rounded-full bg-white/[0.06]">
                      <span className="block h-full w-1/3 animate-sweep bg-gradient-to-r from-transparent via-primary/80 to-transparent" />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}