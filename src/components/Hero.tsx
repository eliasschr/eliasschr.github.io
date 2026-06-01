import { siteConfig } from "../data/site";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Creative Technologist</p>
          <h1 id="hero-title">Creative technology for software, media and visual storytelling.</h1>
          <p>
            I build practical software, media-tech tools and visual work across photography and video,
            combining engineering with design, storytelling and usability.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">View selected work</a>
            <a className="btn btn-secondary" href="#photography">Explore portfolio</a>
            <a className="btn btn-ghost" href={siteConfig.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
