
import { ArrowUpRight, Github } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/portfolio/Reveal";
import TiltCard from "@/components/portfolio/TiltCard";
import { trackEvent, useProjectView } from "@/lib/analytics";

export default function ProjectCard({ project, index }) {
  const cardRef = useProjectView(project.title);

  const onOpen = () =>
    trackEvent("project_click", { project: project.title });

  return (
    <Reveal delay={index * 90}>
      <TiltCard className="h-full">
        <article
          ref={cardRef}
          className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:border-primary/35 hover:shadow-[0_30px_90px_-50px_hsl(var(--primary)/0.6)]"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
              fittingType="fill"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent" />

            <div
              className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
                project.accent === "accent"
                  ? "via-accent/70"
                  : "via-primary/70"
              } to-transparent`}
            />

            <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-background/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-muted-foreground backdrop-blur">
              0{index + 1}
            </span>

            {project.tagline && (
              <span
                className={`absolute right-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] ${
                  project.accent === "accent"
                    ? "text-accent"
                    : "text-primary"
                }`}
              >
                {project.tagline}
              </span>
            )}
          </div>

          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-heading text-lg font-semibold leading-snug tracking-tight text-foreground">
              {project.title}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-3 border-t border-white/8 pt-5">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onOpen}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary"
              >
                <Github size={14} />
                GitHub
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onOpen}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                View project
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}
