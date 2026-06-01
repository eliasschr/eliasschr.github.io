import { siteConfig } from "../data/site";

export function ContactCTA() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="shell">
        <article className="contact-cta">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let’s build something useful, visual and technically solid.</h2>
          <p>Open to product collaboration, media-tech tooling, and creative production partnerships.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={siteConfig.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn btn-secondary" href={`mailto:${siteConfig.email}`}>Email</a>
            <a className="btn btn-ghost" href="#top">Back to top</a>
          </div>
        </article>
      </div>
    </section>
  );
}
