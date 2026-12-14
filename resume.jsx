import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Printer } from "lucide-react";
import {
  aboutText,
  achievement,
  certifications,
  education,
  internship,
  profile,
  projects,
  skillGroups,
} from "@/lib/portfolioData";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Vilas Bamanavat" },
      {
        name: "description",
        content:
          "Resume of Vilas Bamanavat — cybersecurity enthusiast focused on VAPT, penetration testing and network security.",
      },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <div className="animate-page-in min-h-screen bg-white text-neutral-900">
      <div className="no-print sticky top-0 z-10 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-900"
          >
            <ArrowLeft size={14} />
            Back to portfolio
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-neutral-700"
          >
            <Printer size={14} />
          </button>
        </div>
      </div>

      <main className="mx-auto w-full max-w-3xl px-6 py-10 print:py-0">
        <header className="border-b border-neutral-200 pb-6">
          <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="mt-1 text-sm font-medium text-neutral-600">
            {profile.title} — {profile.specialization.join(" · ")}
          </p>
          <p className="mt-3 text-xs text-neutral-600">
            {profile.email} · {profile.location}
          </p>
          <p className="mt-1 text-xs text-neutral-600">
            {profile.github} · {profile.linkedin}
          </p>
        </header>

        <Block title="Profile">
          <p className="text-sm leading-relaxed text-neutral-700">{aboutText}</p>
        </Block>

        <Block title="Technical Skills">
          <div className="space-y-2">
            {skillGroups.map((group) => (
              <p key={group.title} className="text-sm leading-relaxed text-neutral-700">
                <span className="font-semibold text-neutral-900">{group.title}: </span>
                {group.items.map((s) => s.name).join(", ")}
              </p>
            ))}
          </div>
        </Block>

        <Block title="Experience">
          <div>
            <p className="text-sm font-semibold text-neutral-900">{internship.role}</p>
            <p className="text-xs text-neutral-600">
              {internship.company} · {internship.duration}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-700">
              {internship.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </Block>

        <Block title="Projects">
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.title}>
                <p className="text-sm font-semibold text-neutral-900">{project.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-neutral-700">{project.description}</p>
                <p className="mt-1 text-xs text-neutral-600">{project.tags.join(" · ")}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Achievement">
          <p className="text-sm font-semibold text-neutral-900">
            {achievement.title} — {achievement.organisation}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-neutral-700">{achievement.description}</p>
        </Block>

        <Block title="Certifications & Education">
          <div className="space-y-3">
            {certifications.map((item) => (
              <div key={item.title}>
                <p className="text-sm font-semibold text-neutral-900">
                  {item.title}
                  <span className="font-normal text-neutral-600"> · {item.state}</span>
                </p>
                <p className="text-xs text-neutral-600">{item.org}</p>
              </div>
            ))}
            {education.map((item) => (
              <div key={item.degree}>
                <p className="text-sm font-semibold text-neutral-900">{item.degree}</p>
                <p className="text-xs text-neutral-600">{item.state}</p>
              </div>
            ))}
          </div>
        </Block>
      </main>
    </div>
  );
}

function Block({ title, children }) {
  return (
    <section className="mt-6 border-t border-neutral-200 pt-5 first:border-t-0">
      <h2 className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
        {title}
      </h2>
      {children}
    </section>
  );
}