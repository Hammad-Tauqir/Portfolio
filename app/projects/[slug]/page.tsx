import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { site } from "@/config/site";
import { ProjectVisual } from "@/components/visuals";
import { ProjectLinks } from "@/components/project-card";
import { AiReceptionistCaseStudy } from "@/components/ai-receptionist-case-study";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.subtitle ? `${project.name} — ${project.subtitle}` : project.name,
    description: project.summary,
    ...(site.url ? { alternates: { canonical: `${site.url}/projects/${slug}` } } : {}),
  };
}

function facts(project: Project) {
  if (project.slug === "ai-receptionist") {
    return [
      { label: "Project type", value: "Personal portfolio demo" },
      { label: "My role", value: "Full-Stack Development & Automation" },
      { label: "Core technologies", value: project.stack.join(" · ") },
      { label: "Demo access", value: "Invite-only" },
    ];
  }
  return [
    {
      label: "Project type",
      value:
        (project.projectType ?? project.categories.join(" / ")) +
        (project.professional && !project.projectType ? " · Professional project" : ""),
    },
    {
      label: "Status / context",
      value: project.statusLabel ?? `${project.status} · ${project.context}`,
    },
    { label: "Stack", value: project.stack.join(" · ") },
  ];
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const inProgress = project.status === "In Progress";

  return (
    <main id="main-content">
      <section className="wrap case-hero">
        <div className="case-hero-copy">
          <Link className="back-link" href="/projects">
            <ArrowLeft size={15} aria-hidden="true" /> All projects
          </Link>
          <p className="eyebrow">
            {project.categories.join(" + ")} · {inProgress ? "In progress" : project.context}
          </p>
          <h1>{project.name}</h1>
          {project.subtitle && <p className="case-subtitle">{project.subtitle}</p>}
          <p className="case-summary">{project.summary}</p>
          <div className="project-links">
            <ProjectLinks project={project} />
          </div>
          {project.slug === "ai-receptionist" && (
            <p className="access-note">
              <strong>Approved access required.</strong> This is a website
              assistant with voice input and reply read-aloud—not a telephone
              calling service.
            </p>
          )}
        </div>
        <div className="case-visual">
          <ProjectVisual project={project} priority sizes="(max-width: 960px) 100vw, 560px" />
        </div>
      </section>

      <dl className={`wrap case-facts cols-${facts(project).length}`}>
        {facts(project).map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      {(project.video || project.videoEmbed) && (
        <section className="wrap case-demo" id="demo-video" aria-labelledby="demo-video-title">
          <p className="eyebrow">Demo</p>
          <h2 id="demo-video-title">Watch the demo</h2>
          {project.video ? (
            <video
              aria-label={`${project.name} demo video`}
              controls
              playsInline
              preload="metadata"
              poster={project.videoPoster || project.image}
              width={1920}
              height={1080}
            >
              <source src={project.video} type="video/mp4" />
              Your browser does not support video playback.
            </video>
          ) : (
            <>
              <iframe
                src={project.videoEmbed}
                title={`${project.name} demo video`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
              {project.videoPage && (
                <p className="case-demo-link">
                  <a href={project.videoPage} target="_blank" rel="noopener noreferrer">
                    Open the video on Kommodo
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              )}
            </>
          )}
        </section>
      )}

      <section className="wrap case-body">
        <aside className="case-aside">
          <p className="eyebrow">Project breakdown</p>
          <h2>The thinking behind the build</h2>
          <p>
            {project.categories.join(" · ")} · {inProgress ? "In progress" : project.context}
          </p>
        </aside>
        <div className="case-content">
          {project.slug === "ai-receptionist" ? (
            <AiReceptionistCaseStudy />
          ) : (
            <>
              <h3>The problem</h3>
              <p>{project.problem}</p>
              {project.role && (
                <>
                  <h3>My role</h3>
                  <p>{project.role}</p>
                </>
              )}
              <h3>
                {project.professional
                  ? "My contribution"
                  : inProgress
                    ? "Proposed approach"
                    : "What I built"}
              </h3>
              <p>{project.solution}</p>
              <h3>
                {project.role ? "Main contributions" : inProgress ? "Planned features" : "Key features"}
              </h3>
              <ul className="feature-list">
                {project.features.map((feature) => (
                  <li key={typeof feature === "string" ? feature : feature.title}>
                    {typeof feature === "string" ? (
                      feature
                    ) : (
                      <>
                        <strong>{feature.title}.</strong> {feature.description}
                      </>
                    )}
                  </li>
                ))}
              </ul>
              {project.howItWorks && (
                <>
                  <h3>How it works</h3>
                  <ol className="step-list">
                    {project.howItWorks.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </>
              )}
              {project.technicalHighlights && (
                <>
                  <h3>Technical highlights</h3>
                  <ul className="feature-list">
                    {project.technicalHighlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </>
              )}
              {project.existingIntegrations && (
                <>
                  <h3>Existing site integrations</h3>
                  <p>{project.existingIntegrations}</p>
                </>
              )}
              {project.outcome && (
                <>
                  <h3>Outcome</h3>
                  <p>{project.outcome}</p>
                </>
              )}
              {project.attribution && <p className="case-attribution">{project.attribution}</p>}
            </>
          )}
        </div>
      </section>

      <section className="wrap case-gallery" aria-labelledby="gallery-title">
        <p className="eyebrow">Gallery</p>
        <h2 id="gallery-title">
          {project.screenshots.length
            ? "Screenshots"
            : project.slug === "concept-science-academy"
              ? "Academy branding"
              : "Interface preview"}
        </h2>
        {project.screenshots.length ? (
          <div className="screenshots">
            {project.screenshots.map((screenshot) => (
              <Image
                key={screenshot.src}
                src={screenshot.src}
                alt={screenshot.alt}
                width={screenshot.width || 1200}
                height={screenshot.height || 750}
                sizes="(max-width: 960px) 92vw, 1136px"
              />
            ))}
          </div>
        ) : (
          <div className="gallery-visual">
            <ProjectVisual project={project} />
          </div>
        )}
        {(!project.image || project.privateRepo || project.slug === "ai-receptionist") && (
          <p className="placeholder-note">
            {!project.image &&
              "The interface shown is an illustrative preview based on confirmed project features, not a real product screenshot. "}
            {project.privateRepo && "The professional project repository is private. "}
            {project.slug === "ai-receptionist" &&
              "Existing local QA screenshot of the actual interface with the backend disconnected and example greeting only. It does not demonstrate a live booking."}
          </p>
        )}
      </section>

      <nav className="wrap project-pagination" aria-label="Project navigation">
        <Link href={`/projects/${previous.slug}`}>
          <small>
            <ArrowLeft size={14} aria-hidden="true" /> Previous
          </small>
          <span>{previous.name}</span>
        </Link>
        <Link href={`/projects/${next.slug}`}>
          <small>
            Next <ArrowRight size={14} aria-hidden="true" />
          </small>
          <span>{next.name}</span>
        </Link>
      </nav>
    </main>
  );
}
