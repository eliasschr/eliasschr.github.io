import { useEffect, useMemo, useState } from "react";
import { fallbackProjects, featuredProjects } from "../data/projects";
import type { Project, ProjectStatus } from "../types/content";

function inferStatus(repoName: string): ProjectStatus {
  const normalized = repoName.toLowerCase();
  if (normalized.includes("prototype") || normalized.includes("experiment")) return "Prototype";
  if (normalized.includes("legacy") || normalized.includes("archive")) return "Legacy";
  if (normalized.includes("wip") || normalized.includes("beta")) return "Experimental";
  return "Active";
}

function mergeProjects(apiProjects: Project[]): Project[] {
  const map = new Map<string, Project>();
  [...apiProjects, ...fallbackProjects, ...featuredProjects].forEach((project) => {
    map.set(project.name.toLowerCase(), project);
  });

  return Array.from(map.values()).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

export function useGithubProjects(username: string) {
  const [projects, setProjects] = useState<Project[]>([...featuredProjects, ...fallbackProjects]);
  const [loading, setLoading] = useState(true);
  const [apiFailed, setApiFailed] = useState(false);

  useEffect(() => {
    let mounted = true;

    const run = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=50`);
        if (!response.ok) {
          throw new Error("GitHub API request failed");
        }

        const repos = (await response.json()) as Array<{
          name: string;
          description: string | null;
          html_url: string;
          topics?: string[];
          language: string | null;
          homepage: string | null;
          archived: boolean;
        }>;

        const mapped = repos
          .filter((repo) => !repo.archived)
          .map<Project>((repo) => ({
            name: repo.name,
            description: repo.description ?? "No description provided yet.",
            techStack: [repo.language, ...(repo.topics ?? [])].filter(Boolean).slice(0, 5) as string[],
            status: inferStatus(repo.name),
            githubUrl: repo.html_url,
            liveUrl: repo.homepage || undefined
          }));

        if (mounted) {
          setProjects(mergeProjects(mapped));
        }
      } catch {
        if (mounted) {
          setApiFailed(true);
          setProjects(mergeProjects([]));
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    void run();

    return () => {
      mounted = false;
    };
  }, [username]);

  const featured = useMemo(() => projects.filter((project) => project.featured), [projects]);

  return { projects, featured, loading, apiFailed };
}
