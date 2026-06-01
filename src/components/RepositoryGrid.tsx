import { useMemo, useState } from "react";
import type { Project } from "../types/content";
import { SectionHeader } from "./SectionHeader";

type RepositoryGridProps = {
  projects: Project[];
};

export function RepositoryGrid({ projects }: RepositoryGridProps) {
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(
    () => projects.filter((project) => project.name.toLowerCase().includes(query.toLowerCase())),
    [projects, query]
  );

  return (
    <section id="repositories" className="section-block section-muted" aria-labelledby="repositories-title">
      <div className="shell">
        <SectionHeader
          id="repositories"
          eyebrow="Archive"
          title="All Repositories"
          intro="A compact overview of active repositories, with featured projects highlighted above."
        />
        <label className="search-field" htmlFor="repository-search">
          <span>Search repositories</span>
          <input
            id="repository-search"
            name="repository-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by project name"
          />
        </label>
        <div className="repo-grid">
          {visibleProjects.map((project) => (
            <article className="repo-item" key={`repo-${project.name}`}>
              <div className="row-split">
                <h3>{project.name}</h3>
                <span className={`status status-${project.status.toLowerCase()}`}>{project.status}</span>
              </div>
              <p>{project.description}</p>
              <a href={project.githubUrl} target="_blank" rel="noreferrer">Open Repository</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
