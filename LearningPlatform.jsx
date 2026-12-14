
import { ArrowUpRight, ShieldCheck } from "lucide-react";

const platforms = [
  {
    name: "TryHackMe",
    category: "Cybersecurity Training",
    description:
      "Practicing cybersecurity through hands-on rooms, networking exercises, Linux and penetration testing labs.",
    skills: ["Networking", "Linux", "Nmap", "Penetration Testing"],
    url: "https://tryhackme.com/p/vilasbamanavat05?utm_campaign=social_share&utm_medium=social&utm_content=profile&cardVersion=5f89f8945130&utm_source=copy&share_date=2026-12-14&sharerId=6947f18552155ddee9138d4a",
    button: "Visit Profile",
    image: "https://www.google.com/s2/favicons?domain=tryhackme.com&sz=256",
  },
  {
    name: "PortSwigger Web Security Academy",
    category: "Web Application Security",
    description:
      "Learning web application security through practical labs covering common vulnerabilities and exploitation techniques.",
    skills: ["SQL Injection", "XSS", "IDOR", "CSRF", "Burp Suite"],
    url: "https://portswigger.net/users/youraccount/personaldetails",
    button: "Explore Academy",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKD5iVwvzIM2ybH7ezCucdu20zf6Uso3sLCRJ7qD9D5g&s",
  },
];

function PlatformCards() {
  return platforms.map((platform) => (
    <article
      key={platform.name}
      className="learning-card glass-card p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 p-3">
          <img
            src={platform.image}
            alt={`${platform.name} logo`}
            className="h-full w-full object-contain"
          />
        </div>
        <span className="chip">Learning</span>
      </div>

      <p className="mt-5 text-xs text-primary">
        {platform.category}
      </p>

      <h3 className="mt-2 text-xl font-semibold">
        {platform.name}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {platform.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {platform.skills.map((skill) => (
          <span key={skill} className="chip">
            {skill}
          </span>
        ))}
      </div>

      <a
        href={platform.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
      >
        {platform.button}
        <ArrowUpRight size={15} />
      </a>
    </article>
  ));
}

export default function LearningPlatforms() {
  return (
    <section id="learning-platforms" className="py-20">
      <div className="mb-10 text-center">
  <p className="eyebrow">
    05 — Hands-on Learning
  </p>

  <h2 className="mt-3 text-3xl font-bold">
    Learning by doing.
  </h2>

  <p className="mt-3 text-sm text-muted-foreground">
    Practicing cybersecurity through industry learning
    platforms and practical security labs.
  </p>
</div>

      <div className="learning-marquee overflow-hidden">
        <div className="learning-marquee-track">
          <div className="learning-marquee-group">
            <PlatformCards />
          </div>

          <div className="learning-marquee-group" aria-hidden="true">
            <PlatformCards />
          </div>
        </div>
      </div>
    </section>
  );
}
