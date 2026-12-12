"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const previews = [
  {
    label: "AI assistant",
    title: "AI Receptionist",
    slug: "ai-receptionist",
    image: "/images/projects/ai-receptionist.webp",
    alt: "AI Receptionist landing page and chat interface",
  },
  {
    label: "Education",
    title: "Concept Science Academy",
    slug: "concept-science-academy",
    image: "/images/projects/academy-dashboard.png",
    alt: "Academy dashboard showing enrolment and fee collection",
  },
  {
    label: "Client feedback",
    title: "Design Review & Client Feedback",
    slug: "design-review-client-feedback",
    image: "/images/projects/design-review-dashboard.png",
    alt: "MetaViz design review dashboard with a grid of client projects",
  },
];

export function ProjectShowcase() {
  const [selected, setSelected] = useState(0);
  const preview = previews[selected];

  return (
    <section className="showcase" aria-label="Project preview">
      <div
        className="showcase-controls"
        role="group"
        aria-label="Choose a project preview"
      >
        {previews.map((item, index) => (
          <button
            key={item.slug}
            type="button"
            aria-pressed={selected === index}
            aria-controls="showcase-project"
            onClick={() => setSelected(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div id="showcase-project">
        <div className="showcase-image">
          <Image
            key={preview.image}
            src={preview.image}
            alt={preview.alt}
            fill
            sizes="(max-width: 860px) 90vw, 520px"
            loading={selected === 0 ? "eager" : undefined}
          />
        </div>
        <Link className="showcase-link" href={`/projects/${preview.slug}`}>
          <span>{preview.title}</span>
          <ArrowUpRight size={22} aria-hidden="true" />
        </Link>
        <span className="sr-only" role="status">
          {preview.title} preview selected
        </span>
      </div>
    </section>
  );
}
