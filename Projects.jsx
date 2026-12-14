import { ArrowUpRight } from "lucide-react";
import GithubRepos from "@/components/portfolio/GithubRepos";
import ProjectCard from "@/components/portfolio/ProjectCard";
import Section from "@/components/portfolio/Section";
import SectionHeading from "@/components/portfolio/SectionHeading";
import { profile, projects } from "@/lib/portfolioData";

export default function Projects({ repos = [] }) {
  return (
    <Section id="projects">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="04 — Projects"
          title="Built to find what others miss."
          description="Selected work across vulnerability discovery, phishing detection and structured penetration testing."
        />
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          All repositories
          <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="mt-10 overflow-hidden">
  <div className="flex w-max gap-10 animate-project-scroll hover:[animation-play-state:paused]">
    {[...projects, ...projects].map((project, i) => (
      <div
        key={`${project.title}-${i}`}
        className="w-[450px] shrink-0"
      >
        <ProjectCard
          project={project}
          index={i % projects.length}
        />
      </div>
    ))}
  </div>
</div>
      <GithubRepos repos={repos} />
    </Section>
  );
}