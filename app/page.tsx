import { About } from "./components/about";
import { Hero } from "./components/hero";
import { Projects } from "./components/projects";
import { SiteFooter, SiteHeader } from "./components/site-chrome";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Projects />
        <About />
      </main>
      <SiteFooter />
    </>
  );
}
