import type { Project } from "../types/content";

// Maintain featured projects here. These are shown first and merged with API repos.
export const featuredProjects: Project[] = [
  {
    name: "StreamBridge",
    description: "Tuneffy-style music library app concept focused on syncing and organizing multi-source collections.",
    techStack: ["Swift", "SwiftUI", "Music APIs"],
    status: "Active",
    githubUrl: "https://github.com/eliasschr/streambridge",
    featured: true
  },
  {
    name: "Kniffly",
    description: "FiveKind/Kniffel-style dice game app with modern iOS UI and polished gameplay flow.",
    techStack: ["Swift", "SwiftUI", "Game Logic"],
    status: "Active",
    githubUrl: "https://github.com/eliasschr/kniffly",
    featured: true
  },
  {
    name: "Companion Satellite",
    description: "iOS companion app experiment for glanceable updates, interaction shortcuts, and secondary-device utility.",
    techStack: ["Swift", "App Intents", "Widgets"],
    status: "Prototype",
    githubUrl: "https://github.com/eliasschr/companion-satellite",
    featured: true
  }
];

// Local fallback used if GitHub API is unavailable or rate-limited.
export const fallbackProjects: Project[] = [
  {
    name: "Media Workflow Toolkit",
    description: "Helpers and scripts for post-production and media delivery automation.",
    techStack: ["TypeScript", "FFmpeg", "Automation"],
    status: "Experimental",
    githubUrl: "https://github.com/eliasschr"
  },
  {
    name: "Portfolio Website",
    description: "Current personal GitHub Pages website with projects and visual portfolio sections.",
    techStack: ["React", "TypeScript", "Vite"],
    status: "Active",
    githubUrl: "https://github.com/eliasschr/eliasschr.github.io"
  }
];
