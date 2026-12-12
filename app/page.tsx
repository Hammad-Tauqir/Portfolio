import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, Briefcase, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { ProjectShowcase } from "@/components/project-showcase";
import { ContactContent } from "@/components/contact-content";
import { FeaturedProject } from "@/components/project-card";
import { SectionTitle } from "@/components/section-title";
import { SkillIcon } from "@/components/icon";
import { Github } from "@/components/social-icons";

export const metadata: Metadata = {
  ...(site.url ? { alternates: { canonical: site.url } } : {}),
};

const featured = projects.filter((project) => project.featured);
const leadProject = featured.find(
  (project) => project.slug === "ai-receptionist",
);
const selectedWork = leadProject
  ? [leadProject, ...featured.filter((project) => project !== leadProject)]
  : featured;

export default function HomePage() {
  const job = experience[0];
  return (
    <main id="main-content">
      <section className="wrap hero" aria-label="Introduction">
        <div className="hero-copy">
          <p className="eyebrow">
            Full-stack developer &amp; automation builder
          </p>
          <h1>
            I build websites and automations that <em>make business easier.</em>
          </h1>
          <p className="hero-intro">
            I’m Hammad Tauqir, a developer in Lahore. I build web apps and
            connect the tools businesses use to capture leads, book
            appointments, and manage day-to-day work.
          </p>
          <div className="actions">
            <Link className="btn primary" href="#work">
              Selected work <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="btn secondary" href="#contact">
              Contact me
            </Link>
            {site.github && (
              <a
                className="icon-btn"
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <Github size={18} />
              </a>
            )}
          </div>
          <p className="status-badge">
            <span className="pulse" aria-hidden="true" />
            {site.availability}
          </p>
        </div>
        <ProjectShowcase />
      </section>

      <section className="wrap section" id="work">
        <div className="work-heading">
          <h2>Selected work</h2>
          <Link className="editorial-link" href="/projects">
            All {projects.length} projects{" "}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="feature-list">
          {selectedWork.map((project) => (
            <FeaturedProject key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="wrap section" id="services">
        <div>
          <SectionTitle eyebrow="Services" title="What I can build" />
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <span className="service-icon">
                <SkillIcon name={service.icon} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section" id="about">
        <div>
          <SectionTitle eyebrow="About" title="A bit about me" />
        </div>
        <div className="bento">
          <div className="bento-about">
            <div className="bento-card">
              <div className="avatar" aria-hidden="true">
                HT
              </div>
              {site.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="bento-edu">
            <div className="bento-card">
              <span className="bento-icon">
                <GraduationCap size={20} aria-hidden="true" />
              </span>
              <small>EDUCATION</small>
              <strong>{site.education.degree}</strong>
              <span>{site.education.school}</span>
              <span className="bento-pill">
                Graduated {site.education.graduated}
              </span>
            </div>
          </div>
          <div className="bento-place">
            <div className="bento-card">
              <span className="bento-icon">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <small>BASED IN</small>
              <strong>{site.location}</strong>
              <span className="status-inline">
                <span className="pulse" aria-hidden="true" />
                {site.availability}
              </span>
            </div>
          </div>
          <div className="bento-job">
            <div className="bento-card">
              <span className="bento-icon">
                <Briefcase size={20} aria-hidden="true" />
              </span>
              <small>EXPERIENCE</small>
              <strong>{job.role}</strong>
              <span>
                {job.company}
                {job.dates && ` · ${job.dates}`}
              </span>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section" id="skills">
        <div>
          <SectionTitle eyebrow="Skills" title="Tools I work with" />
        </div>
        <div className="skill-groups">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="skill-card">
                <div className="skill-head">
                  <span className="bento-icon">
                    <SkillIcon name={skill.icon} />
                  </span>
                  <small>{skill.label}</small>
                </div>
                <h3>{skill.name}</h3>
                <ul className="chips">
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section" id="contact">
        <div className="contact-panel">
          <div className="contact-intro">
            <span className="eyebrow">Contact</span>
            <h2>What are you working on?</h2>
            <p>
              Tell me about the website, business tool, or automation you have
              in mind.
            </p>
          </div>
          <ContactContent />
        </div>
      </section>
    </main>
  );
}
