import type { VideoItem } from "../types/content";
import { SectionHeader } from "./SectionHeader";

type VideoPortfolioProps = {
  videos: VideoItem[];
};

export function VideoPortfolio({ videos }: VideoPortfolioProps) {
  return (
    <section id="video" className="section-block" aria-labelledby="video-title">
      <div className="shell">
        <SectionHeader
          id="video"
          eyebrow="Video"
          title="Video Portfolio"
          intro="Cinematic storytelling, product films, and short-form visual narratives."
        />
        <div className="video-stack">
          {videos.map((video) => (
            <article className="video-card" key={video.id}>
              <div className="video-thumb-wrap">
                <img src={video.thumbnail} alt={`${video.title} thumbnail`} loading="lazy" />
              </div>
              <div className="video-body">
                <div className="row-split">
                  <h3>{video.title}</h3>
                  <span className="year-pill">{video.year}</span>
                </div>
                <p>{video.description}</p>
                <p className="muted">Role: {video.role}</p>
                <a href={video.link} target="_blank" rel="noreferrer" className="btn btn-ghost">Open Video</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
