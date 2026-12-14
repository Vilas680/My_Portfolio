
import { createFileRoute } from "@tanstack/react-router";
import Backdrop from "@/components/portfolio/Backdrop";
import LearningPlatforms from "@/components/portfolio/LearningPlatform";
import LoadingScreen from "@/components/portfolio/LoadingScreen";
import Nav from "@/components/portfolio/Nav";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Experience from "@/components/portfolio/Experience";
import Projects from "@/components/portfolio/Projects";
import Achievements from "@/components/portfolio/Achievements";
import Credentials from "@/components/portfolio/Credentials";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";
import { listGithubRepos } from "@/lib/server-fns";

export const Route = createFileRoute("/")({
  loader: () => listGithubRepos(),
  head: () => ({
    meta: [
      {
        title: "Vilas Bamanavat — Cybersecurity Enthusiast | VAPT & Penetration Testing",
      },
      {
        name: "description",
        content:
          "Portfolio of Vilas Bamanavat, a Computer Science graduate focused on vulnerability assessment, penetration testing and web application security. CERT-In Hall of Fame recognised for responsible disclosure.",
      },
      {
        property: "og:title",
        content: "Vilas Bamanavat — Cybersecurity Enthusiast",
      },
      {
        property: "og:description",
        content:
          "Securing the digital world, one vulnerability at a time. VAPT, penetration testing and web application security.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const repos = Route.useLoaderData();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <LoadingScreen />
      <Backdrop />

      <div className="animate-page-in relative z-10">
        <Nav />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects repos={repos} />
          <LearningPlatforms />
          <Achievements />
          <Credentials />
        </main>
        <Footer />
      </div>
    </div>
  );
}