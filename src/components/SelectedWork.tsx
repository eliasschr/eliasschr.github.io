import type { Project } from "../types/content";
import { SectionHeader } from "./SectionHeader";
import { ProjectShowcaseCard } from "./ProjectShowcaseCard";

type SelectedWorkProps = {
  projects: Project[];
};

const positionByProject: Record<string, string> = {
  StreamBridge: "Music Library System",
  Kniffly: "Playful iOS Game",
  "Companion Satellite": "Control Surface Experiment"
};

const variantByProject: Record<string, "music" | "game" | "satellite"> = {
  StreamBridge: "music",
  Kniffly: "game",
  "Companion Satellite": "satellite"
};

export function SelectedWork({ projects }: SelectedWorkProps) {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="shell">
        <SectionHeader
          id="projects"
          eyebrow="Selected Work"
          title="Crafted software systems with product-level execution"
          intro="A curated set of projects blending software architecture, UX detail and visual clarity."
        />
        <div className="showcase-stack">
          {projects.slice(0, 3).map((project, index) => (
            <ProjectShowcaseCard
              key={project.name}
              project={project}
              positioning={positionByProject[project.name] ?? "Software Project"}
              variant={variantByProject[project.name] ?? "music"}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
