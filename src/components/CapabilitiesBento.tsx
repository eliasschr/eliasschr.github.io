const capabilities = [
  { title: "Software Engineering", text: "Production-minded web and iOS development with clean architecture and practical UX." },
  { title: "Media Technology", text: "Tooling and workflow systems for creative production and delivery." },
  { title: "iOS Apps", text: "Swift and SwiftUI apps with polished interaction and consistent visual systems." },
  { title: "Desktop Tools", text: "Focused utilities for media libraries, workflow automation and creator productivity." },
  { title: "Photography", text: "Portrait, event and documentary photography with narrative and editorial framing." },
  { title: "Video Production", text: "Cinematic capture and post-production for short-form stories and product visuals." },
  { title: "UI/UX & Creative Tools", text: "Interface systems that balance technical precision with visual identity." }
];

export function CapabilitiesBento() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="shell">
        <header className="section-header" aria-labelledby="work-title">
          <p className="eyebrow">Capabilities</p>
          <h2 id="work-title">End-to-end craft across engineering and visual media</h2>
        </header>
        <div className="bento-grid">
          {capabilities.map((item, index) => (
            <article key={item.title} className={`bento-card bento-${(index % 4) + 1}`}>
              <span className="bento-icon" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
