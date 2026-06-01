import type { PhotoItem } from "../types/content";

// Replace src paths with real files in public/portfolio/photos/.
export const photos: PhotoItem[] = [
  { id: "p1", title: "Portrait Session", category: "Portrait", year: 2025, src: "/portfolio/photos/portrait-01.jpg", alt: "Portrait lighting setup" },
  { id: "p2", title: "Live Event", category: "Event", year: 2024, src: "/portfolio/photos/event-01.jpg", alt: "Concert stage during an event" },
  { id: "p3", title: "Street Story", category: "Documentary", year: 2025, src: "/portfolio/photos/documentary-01.jpg", alt: "Candid street documentary moment" },
  { id: "p4", title: "Alpine Morning", category: "Travel", year: 2023, src: "/portfolio/photos/travel-01.jpg", alt: "Mountain landscape at sunrise" },
  { id: "p5", title: "Product Scene", category: "Product", year: 2026, src: "/portfolio/photos/product-01.jpg", alt: "Styled product hero composition" },
  { id: "p6", title: "Set Lighting", category: "Behind the scenes", year: 2024, src: "/portfolio/photos/bts-01.jpg", alt: "Behind-the-scenes lighting setup" }
];
