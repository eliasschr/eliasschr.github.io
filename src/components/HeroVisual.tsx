export function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="orb" />
      <div className="orb orb-secondary" />
      <div className="hero-grid-lines" />
      <div className="hero-vignette" />
      <article className="float-card code-card">
        <p>Code Surface</p>
        <div />
        <div />
        <div />
      </article>
      <article className="float-card project-card">
        <p>Project Preview</p>
        <h3>StreamBridge</h3>
        <span>Sync • Organize • Explore</span>
      </article>
      <article className="float-card photo-card-mini">
        <p>Photo Frame</p>
      </article>
      <article className="float-card video-card-mini">
        <p>Timeline</p>
        <div className="timeline-bar"><span /></div>
      </article>
      <article className="float-card activity-card">
        <p>GitHub Activity</p>
        <ul>
          <li />
          <li />
          <li />
        </ul>
      </article>
      <article className="float-card command-card">
        <p>Command Deck</p>
        <div />
      </article>
    </div>
  );
}
