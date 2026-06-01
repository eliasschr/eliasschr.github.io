import { siteConfig } from "../data/site";

export function Contact() {
  return (
    <section id="contact" className="section-block" aria-labelledby="contact-title">
      <div className="shell contact-card">
        <p className="section-eyebrow">Contact</p>
        <h2 id="contact-title">Let’s build something visual, useful and technically solid.</h2>
        <p>
          Open to software collaboration, media technology projects, and photo or video creative production.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={siteConfig.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn btn-ghost" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </div>
      </div>
    </section>
  );
}
