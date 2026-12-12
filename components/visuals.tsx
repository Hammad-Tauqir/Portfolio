import { Fragment } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";

const defaultFlow = [
  { label: "TRIGGER", title: "New request" },
  { label: "PROCESS", title: "Classify & prepare" },
  { label: "REVIEW", title: "Human approval" },
];

/** Illustrative workflow shown for projects that have no real screenshot yet. */
function FlowIllustration({
  steps = defaultFlow,
}: {
  steps?: Project["flow"];
}) {
  return (
    <div className="ui automation-ui" aria-hidden="true">
      {steps.map((step, index) => (
        <Fragment key={step.label}>
          {index > 0 && <i />}
          <div
            className={`flow-node${index === 0 ? " start" : index === steps.length - 1 ? " end" : ""}`}
          >
            <small>{step.label}</small>
            <strong>{step.title}</strong>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export function ProjectVisual({
  project,
  priority = false,
  sizes = "(max-width: 760px) 100vw, 50vw",
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={`preview ${project.visual}${project.video ? " video-preview" : ""}`}
    >
      {project.image ? (
        <>
          <Image
            src={project.image}
            alt={project.imageAlt || `${project.name} interface`}
            fill
            sizes={sizes}
            preload={priority}
            className="project-image"
          />
          {project.imageCaption && (
            <span className="illustration-label">{project.imageCaption}</span>
          )}
        </>
      ) : (
        <>
          <FlowIllustration steps={project.flow} />
          <span className="illustration-label">
            Illustrative interface preview
          </span>
        </>
      )}
    </div>
  );
}
