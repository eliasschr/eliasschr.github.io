import type { Project } from "../types/content";

type ProjectShowcaseCardProps = {
  project: Project;
  variant: "music" | "game" | "satellite";
  positioning: string;
  reverse?: boolean;
};

export function ProjectShowcaseCard({ project, variant, positioning, reverse = false }: ProjectShowcaseCardProps) {
  return (
    <article className={`showcase ${variant} ${reverse ? "showcase-reverse" : ""}`}>
      <div className="showcase-content">
        <p className="eyebrow">{positioning}</p>
        <div className="showcase-head">
          <h3>{project.name}</h3>
          <span className={`status status-${project.status.toLowerCase()}`}>{project.status}</span>
        </div>
        <p className="showcase-description">{project.description}</p>
        <div className="badge-row">
          {project.techStack.slice(0, 3).map((item) => (
            <span className="badge" key={`${project.name}-${item}`}>{item}</span>
          ))}
        </div>
        <div className="showcase-actions">
          <a className="btn btn-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn btn-ghost" href={project.liveUrl ?? "#"}>Case Study</a>
        </div>
      </div>
      <div className="showcase-visual" aria-hidden="true">
        <div className="panel-top">
          <span />
          <span />
          <span />
        </div>
        <div className={`panel-body panel-${variant}`}>
          <div className="mock-hero" />
          <div className="mock-row">
            <div />
            <div />
          </div>
          <div className="mock-row">
            <div />
            <div />
            <div />
          </div>
        </div>
      </div>
    </article>
  );
}
