import { useMemo, useState } from "react";
import type { PhotoItem } from "../types/content";
import { SectionHeader } from "./SectionHeader";

type PhotoPortfolioProps = {
  photos: PhotoItem[];
};

export function PhotoPortfolio({ photos }: PhotoPortfolioProps) {
  const categories = useMemo(() => ["All", ...new Set(photos.map((photo) => photo.category))], [photos]);
  const [category, setCategory] = useState<(typeof categories)[number]>("All");

  const visiblePhotos = useMemo(
    () => photos.filter((photo) => category === "All" || photo.category === category),
    [photos, category]
  );

  return (
    <section id="photography" className="section-block" aria-labelledby="photography-title">
      <div className="shell">
        <SectionHeader
          id="photography"
          eyebrow="Photography"
          title="Photo Portfolio"
          intro="Portrait, documentary, event, travel, and product-focused image work."
        />
        <div className="chip-row" role="tablist" aria-label="Photo categories">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={`chip-button ${category === item ? "chip-active" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="photo-grid">
          {visiblePhotos.map((photo, index) => (
            <article className={`photo-item photo-span-${(index % 4) + 1}`} key={photo.id}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <div className="photo-overlay">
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
