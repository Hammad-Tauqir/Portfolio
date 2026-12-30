import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Lock, Play } from "lucide-react";
import { Github } from "./social-icons";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./visuals";

const hasVideo = (project: Project) => Boolean(project.video || project.videoEmbed);

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.slug === "ai-receptionist" && (
        <Link className="btn btn-primary" href="/contact">
          Request Demo Access <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
      {project.demo && (
        <a
          className={`btn ${project.slug === "ai-receptionist" ? "btn-outline" : "btn-primary"}`}
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={15} aria-hidden="true" /> Visit Live Site
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
      {hasVideo(project) && (
        <Link className="btn btn-outline" href={`/projects/${project.slug}#demo-video`}>
          <Play size={15} className="icon-accent" aria-hidden="true" /> Watch Demo
        </Link>
      )}
      {project.github && !project.privateRepo && (
        <a
          className="btn btn-outline"
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={15} /> GitHub Repository
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
      {project.demo && project.slug === "design-review-client-feedback" && (
        <span className="demo-access">
          <Lock size={12} aria-hidden="true" /> Sign-in required to view projects.
        </span>
      )}
    </>
  );
}

/** Grid card: the whole card links to the full project page. */
export function ProjectCard({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`;
  return (
    <article className="workcard">
      <Link className="workcard-link" href={href} aria-label={`View details for ${project.name}`}>
        <div className="workcard-media">
          <ProjectVisual
            project={project}
            sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 400px"
          />
        </div>
        <div className="workcard-body">
          <p className="card-meta">
            <span>{project.categories[0]}</span>
            <span>{project.context}</span>
          </p>
          <h3>{project.name}</h3>
          <p className="workcard-text">{project.teaser || project.summary}</p>
          <p className="workcard-stack">{project.stack.slice(0, 3).join(" · ")}</p>
          <span className="workcard-more">
            View project <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </Link>
      {hasVideo(project) && (
        <Link className="workcard-demo" href={`${href}#demo-video`}>
          <Play size={13} aria-hidden="true" /> Watch demo
        </Link>
      )}
    </article>
  );
}

/** Large featured row with problem and solution, as in the Studio Noir design. */
export function FeaturedProject({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`;
  return (
    <article className="featured">
      {project.howItWorks && !project.image ? (
        <div className="featured-steps">
          <h4>How it works</h4>
          <ol className="step-list">
            {project.howItWorks.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      ) : (
        <Link className="featured-media" href={href} tabIndex={-1} aria-hidden="true">
          <ProjectVisual project={project} sizes="(max-width: 960px) 100vw, 640px" />
        </Link>
      )}
      <div className="featured-body">
        <p className="eyebrow">Featured · {project.categories[0]}</p>
        <h3>
          <Link href={href}>{project.name}</Link>
        </h3>
        {project.subtitle && <p className="featured-subtitle">{project.subtitle}</p>}
        <p className="label">Problem</p>
        <p className="featured-text">{project.problem}</p>
        <p className="label">Solution</p>
        <p className="featured-text">{project.teaser || project.summary}</p>
        <div className="featured-actions">
          {hasVideo(project) ? (
            <Link className="btn btn-primary btn-sm" href={`${href}#demo-video`}>
              <Play size={14} aria-hidden="true" /> Watch demo
            </Link>
          ) : null}
          <Link
            className={`btn btn-sm ${hasVideo(project) ? "btn-outline" : "btn-primary"}`}
            href={href}
          >
            Case study <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <span className="featured-stack">{project.stack.slice(0, 3).join(" · ")}</span>
        </div>
      </div>
    </article>
  );
}
