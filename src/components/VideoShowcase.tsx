import type { VideoItem } from "../types/content";
import { SectionHeader } from "./SectionHeader";

type VideoShowcaseProps = {
  videos: VideoItem[];
};

export function VideoShowcase({ videos }: VideoShowcaseProps) {
  return (
    <section id="video" className="section" aria-labelledby="video-title">
      <div className="shell">
        <SectionHeader
          id="video"
          eyebrow="Video"
          title="Cinematic video work"
          intro="Wide-format projects designed for rhythm, atmosphere and narrative clarity."
        />
        <div className="video-grid">
          {videos.map((video) => (
            <article key={video.id} className="video-item">
              <div className="video-thumb">
                <img src={video.thumbnail} alt={`${video.title} thumbnail`} loading="lazy" />
                <span className="play-badge" aria-hidden="true">▶</span>
              </div>
              <div className="video-content">
                <div className="video-head">
                  <h3>{video.title}</h3>
                  <span>{video.year}</span>
                </div>
                <p>{video.description}</p>
                <p className="video-role">Role: {video.role}</p>
                <a className="btn btn-secondary" href={video.link} target="_blank" rel="noreferrer">Open video</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
