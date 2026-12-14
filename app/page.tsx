import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { site } from "@/config/site";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { FeaturedProject, ProjectCard } from "@/components/project-card";
import { SkillIcon } from "@/components/icon";
import { SocialLinks } from "@/components/links";

export const metadata: Metadata = {
  ...(site.url ? { alternates: { canonical: site.url } } : {}),
};

const leadSlug = "ai-voice-receptionist";
const leadProject = projects.find((project) => project.slug === leadSlug);
const selectedWork = projects.filter(
  (project) => project.featured && project.slug !== leadSlug,
);

/** Shown in the hero until a profile photo is configured in config/site.ts. */
const heroShots = [
  {
    src: "/images/projects/ai-receptionist.webp",
    alt: "AI Receptionist landing page and chat interface",
  },
  {
    src: "/images/projects/academy-dashboard.png",
    alt: "Concept Science Academy dashboard with fee collection summaries",
  },
  {
    src: "/images/projects/design-review-dashboard.png",
    alt: "Design review platform dashboard with a grid of client projects",
  },
];

const stats = [
  { value: String(projects.length), label: "Detailed case studies" },
  { value: "Web + AI", label: "Full stack and automation" },
  { value: site.education.shortSchool, label: `${site.education.degree}, 2026` },
  { value: "GMT+5", label: site.location },
];

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="wrap hero" aria-label="Introduction">
        <div className="hero-copy">
          <p className="eyebrow">Full-stack developer · AI automation</p>
          <h1>I turn business problems into web apps and AI agents that work.</h1>
          <p className="hero-intro">
            I’m Hammad, a developer from Lahore. I build full products with
            React, Next.js, Django and Node — and AI voice agents that answer
            calls and book jobs for you.
          </p>
          <div className="actions">
            <Link className="btn btn-primary btn-lg" href="/contact">
              Start a project
            </Link>
            {leadProject && (
              <Link
                className="btn btn-outline btn-lg"
                href={`/projects/${leadProject.slug}#demo-video`}
              >
                <Play size={16} className="icon-accent" fill="currentColor" aria-hidden="true" />
                Watch AI agent demo
              </Link>
            )}
          </div>
        </div>

        <div className="hero-visual">
          {site.profileImage ? (
            <div className="hero-photo">
              <Image
                src={site.profileImage}
                alt={`Portrait of ${site.name}`}
                fill
                sizes="(max-width: 960px) 100vw, 480px"
                preload
              />
            </div>
          ) : (
            <div className="hero-mosaic" aria-label="Screens from recent projects" role="img">
              {heroShots.map((shot, index) => (
                <div className="hero-shot" key={shot.src}>
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    sizes="(max-width: 960px) 100vw, 480px"
                    preload={index === 0}
                  />
                </div>
              ))}
            </div>
          )}
          <p className="availability">
            <span className="dot" aria-hidden="true" />
            Available for new projects
          </p>
        </div>
      </section>

      <section className="wrap stats" aria-label="At a glance">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="stat-value">{stat.value}</p>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="wrap section" id="services">
        <p className="eyebrow">Services</p>
        <h2>What I can build for you</h2>
        <div className="service-grid">
          {services.map((service) => (
            <article
              className={`service-card${service.icon === "automation" ? " highlight" : ""}`}
              key={service.title}
            >
              <SkillIcon name={service.icon} size={40} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section" id="work">
        <div className="section-head">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Projects I’ve shipped</h2>
          </div>
          <Link className="arrow-link" href="/projects">
            All {projects.length} projects <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        {leadProject && <FeaturedProject project={leadProject} />}
        <div className="card-grid two">
          {selectedWork.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="wrap section" id="about">
        <div className="about-intro">
          <div>
            <p className="eyebrow">About</p>
            <h2>A bit about me</h2>
            {site.profileImage && (
              <div className="about-profile">
                <Image
                  src={site.profileImage}
                  alt={`${site.name}, profile photo`}
                  width={72}
                  height={72}
                />
                <div>
                  <p className="about-name">{site.name}</p>
                  <p className="about-role">{site.title}</p>
                </div>
              </div>
            )}
          </div>
          <div className="about-text">
            {site.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="about-columns">
          <div>
            <p className="eyebrow">Experience</p>
            <h3 className="column-title">Where I’ve worked</h3>
            <ol className="timeline">
              {experience.map((job) => (
                <li key={job.company}>
                  <p className="timeline-date">{job.dates || "Professional experience"}</p>
                  <h4>{job.company}</h4>
                  <p className="timeline-role">{job.role}</p>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
              <li>
                <p className="timeline-date">
                  Education · Graduated {site.education.graduated}
                </p>
                <h4>{site.education.shortSchool}</h4>
                <p className="timeline-role">
                  {site.education.degree} · {site.education.school}
                </p>
              </li>
            </ol>
          </div>
          <div id="skills">
            <p className="eyebrow">Stack</p>
            <h3 className="column-title">Tools I use</h3>
            <dl className="stack-table">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <dt>{skill.name}</dt>
                  <dd>{skill.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="wrap" id="contact">
        <div className="cta-panel">
          <div className="cta-copy">
            <p className="eyebrow">Contact</p>
            <h2>Have a project in mind? Let’s talk.</h2>
            <p>
              Tell me about the website, business tool, or automation you have
              in mind, and I’ll come back with a clear plan.
            </p>
          </div>
          <div className="cta-actions">
            {site.email ? (
              <a className="btn btn-dark btn-lg" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            ) : (
              <Link className="btn btn-dark btn-lg" href="/contact">
                Send an enquiry <ArrowRight size={17} aria-hidden="true" />
              </Link>
            )}
            <SocialLinks className="on-accent" />
          </div>
        </div>
      </section>
    </main>
  );
}
