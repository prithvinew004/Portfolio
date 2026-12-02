import { Nav } from "@/components/nav";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { GitHubActivity } from "@/components/sections/github-activity";
import { Contact } from "@/components/sections/contact";
import { About } from "@/components/sections/about";
import { LiquidCardEffects } from "@/components/gpu/liquid-card-effects";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <About />
        <GitHubActivity />
        <LiquidCardEffects />
      </main>
      <Contact />
    </>
  );
}
