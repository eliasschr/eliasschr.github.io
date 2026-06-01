import type { Project } from "../types/content";
import { SectionHeader } from "./SectionHeader";

type FeaturedProjectsProps = {
  projects: Project[];
};

const accents = ["accent-blue", "accent-cyan", "accent-violet"];

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  return (
    <section id="projects" className="section-block" aria-labelledby="projects-title">
      <div className="shell">
        <SectionHeader
          id="projects"
          eyebrow="Selected Work"
          title="Featured Projects"
          intro="Curated software work focused on interaction design, performance, and product craft."
        />
        <div className="featured-stack">
          {projects.slice(0, 3).map((project, index) => (
            <article className={`featured-card ${accents[index % accents.length]}`} key={project.name}>
              <div className="featured-card-main">
                <div className="row-split">
                  <h3>{project.name}</h3>
                  <span className={`status status-${project.status.toLowerCase()}`}>{project.status}</span>
                </div>
                <p>{project.description}</p>
                <div className="badge-row" aria-label={`${project.name} tech stack`}>
                  {project.techStack.map((tech) => (
                    <span className="badge" key={`${project.name}-${tech}`}>{tech}</span>
                  ))}
                </div>
                <div className="card-actions">
                  <a className="btn btn-primary" href={project.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
                  <a className="btn btn-ghost" href={project.liveUrl ?? "#"}>Case Study</a>
                </div>
              </div>
              <div className="project-visual" aria-hidden="true">
                <div className="window-bar">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="preview-lines">
                  <div />
                  <div />
                  <div />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
