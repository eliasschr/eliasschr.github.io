import { useMemo, useState } from "react";
import type { PhotoItem } from "../types/content";
import { SectionHeader } from "./SectionHeader";

type PhotographyGridProps = {
  photos: PhotoItem[];
};

export function PhotographyGrid({ photos }: PhotographyGridProps) {
  const categories = useMemo(() => ["All", ...new Set(photos.map((photo) => photo.category))], [photos]);
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(
    () => photos.filter((photo) => activeCategory === "All" || photo.category === activeCategory),
    [photos, activeCategory]
  );

  return (
    <section id="photography" className="section" aria-labelledby="photography-title">
      <div className="shell">
        <SectionHeader
          id="photography"
          eyebrow="Photography"
          title="Editorial photo portfolio"
          intro="A visual archive designed for large hero frames and supporting stories."
        />
        <div className="chips" role="tablist" aria-label="Photo categories">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip ${activeCategory === item ? "chip-active" : ""}`}
              onClick={() => setActiveCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="photo-editorial-grid">
          {filtered.map((photo, index) => (
            <article className={`photo-tile tile-${(index % 5) + 1}`} key={photo.id}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <div className="photo-meta">
                <h3>{photo.title}</h3>
                <p>{photo.category} • {photo.year}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
