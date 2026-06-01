export type ProjectStatus = "Active" | "Experimental" | "Legacy" | "Prototype";

export type Project = {
  name: string;
  description: string;
  techStack: string[];
  status: ProjectStatus;
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
};

export type PhotoItem = {
  id: string;
  title: string;
  category: "Portrait" | "Event" | "Travel" | "Product" | "Documentary" | "Behind the scenes";
  year: number;
  src: string;
  alt: string;
};

export type VideoItem = {
  id: string;
  title: string;
  year: number;
  role: string;
  description: string;
  thumbnail: string;
  link: string;
};
