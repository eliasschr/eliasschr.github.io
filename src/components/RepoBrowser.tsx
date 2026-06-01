import { useMemo, useState } from "react";
import type { Project } from "../types/content";
import { SectionHeader } from "./SectionHeader";

type RepoBrowserProps = {
  projects: Project[];
};

export function RepoBrowser({ projects }: RepoBrowserProps) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => projects.filter((project) => project.name.toLowerCase().includes(query.toLowerCase())),
    [projects, query]
  );

  return (
    <section id="repositories" className="section repo-section" aria-labelledby="repositories-title">
      <div className="shell">
        <SectionHeader
          id="repositories"
          eyebrow="Repository Browser"
          title="All GitHub Repositories"
          intro="Compact access to the wider code archive. Selected work is curated above."
        />
        <label htmlFor="repo-search" className="search-wrap">
          <span>Search repositories</span>
          <input
            id="repo-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Type a repository name"
          />
        </label>
        <div className="repo-list" role="list">
          {filtered.map((project) => (
            <article className="repo-row" key={project.name} role="listitem">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="repo-meta">
                <span className={`status status-${project.status.toLowerCase()}`}>{project.status}</span>
                <a href={project.githubUrl} target="_blank" rel="noreferrer">Open</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
