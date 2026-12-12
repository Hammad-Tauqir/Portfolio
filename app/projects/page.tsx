import type { Metadata } from "next";
import { site } from "@/config/site";
import { ProjectGrid } from "@/components/project-grid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore full-stack applications, business websites, and automation work by Hammad Tauqir.",
  ...(site.url ? { alternates: { canonical: `${site.url}/projects` } } : {}),
};

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <section className="wrap page-head">
        <span className="eyebrow">Portfolio</span>
        <h1>
          Explore the
          <br />
          <span className="accent">projects.</span>
        </h1>
        <p>
          Web apps, business websites, and automations, with notes on what I
          built and demos you can explore.
        </p>
      </section>
      <section className="wrap all-projects" aria-label="Projects">
        <ProjectGrid />
      </section>
    </main>
  );
}
