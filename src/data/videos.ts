import type { VideoItem } from "../types/content";

// Use external links (YouTube/Vimeo/portfolio pages). Do not store large videos in repo.
export const videos: VideoItem[] = [
  {
    id: "v1",
    title: "Short Documentary Teaser",
    year: 2025,
    role: "Director / Editor",
    description: "Atmospheric short-form documentary teaser focused on place and rhythm.",
    thumbnail: "/portfolio/thumbnails/video-doc-teaser.jpg",
    link: "https://example.com/video-doc-teaser"
  },
  {
    id: "v2",
    title: "Product Reel",
    year: 2024,
    role: "Camera / Post-Production",
    description: "Compact product showcase with cinematic closeups and clean pacing.",
    thumbnail: "/portfolio/thumbnails/video-product-reel.jpg",
    link: "https://example.com/video-product-reel"
  }
];
