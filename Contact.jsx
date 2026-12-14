import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from "lucide-react";
import Reveal from "@/components/portfolio/Reveal";
import Section from "@/components/portfolio/Section";
import { profile } from "@/lib/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const links = [
    { label: "GitHub", value: "@Vilas680", href: profile.github, icon: Github },
    { label: "LinkedIn", value: "in/vilas-bamanavat", href: profile.linkedin, icon: Linkedin },
    { label: "Location", value: profile.location, href: null, icon: MapPin },
  ];

  return (
    <Section id="contact">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-7 backdrop-blur-xl sm:p-12">
          <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-primary/12 blur-[100px]" />
          <div className="absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-accent/12 blur-[110px]" />

          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="eyebrow">07 — Contact</span>
              <h2 className="mt-4 font-heading text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
                Let&apos;s talk about securing something.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                Open to opportunities in cybersecurity, VAPT and network security. The fastest way
                to reach me is email.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn-neon">
                  <Mail size={16} />
                  Email me
                </a>
                <button type="button" onClick={copyEmail} className="btn-ghost">
                  {copied ? <Check size={16} className="text-primary" /> : <Copy size={16} />}
                  {copied ? "Copied" : "Copy email"}
                </button>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  <Github size={16} />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </div>

              <p className="mt-5 font-mono text-xs text-muted-foreground">{profile.email}</p>
            </div>

            <div className="space-y-2.5">
              {links.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-muted-foreground transition-colors duration-300 group-hover:border-primary/40 group-hover:text-primary">
                      <Icon size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block truncate text-[13px] font-medium text-foreground">
                        {item.value}
                      </span>
                    </span>
                    {item.href && (
                      <ArrowUpRight
                        size={15}
                        className="shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-primary"
                      />
                    )}
                  </>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-background/40 px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-white/[0.05]"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-background/40 px-3.5 py-3"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}