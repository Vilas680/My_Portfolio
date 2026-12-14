import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/portfolio/Reveal";
import Section from "@/components/portfolio/Section";
import { aboutHighlights, aboutText, profile } from "@/lib/portfolioData";

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto max-w-[19rem] animate-float-slow lg:mx-0 lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/25 via-primary/15 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/12 bg-white/[0.04] p-2 backdrop-blur-xl">
              <Image
                src={profile.aboutPhoto}
                alt="Vilas Bamanavat"
                className="aspect-[4/5] w-full rounded-[1.25rem] object-cover object-top"
                fittingType="fill"
                focalPointY={0.28}
              />
              <div className="pointer-events-none absolute inset-2 rounded-[1.25rem] ring-1 ring-inset ring-white/10" />
            </div>
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/12 bg-background/90 px-4 py-2 backdrop-blur-xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
              </span>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">01 — About</span>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
              Hello, I&apos;m Vilas Bamanavat.
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {aboutText}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {aboutHighlights.map((item, i) => (
              <Reveal key={item.label} delay={120 + i * 70}>
                <div className="group h-full rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-white/[0.055]">
                  <ArrowUpRight
                    size={15}
                    className="mb-6 text-muted-foreground transition-colors duration-300 group-hover:text-primary"
                  />
                  <p className="text-sm font-semibold leading-snug text-foreground">{item.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}