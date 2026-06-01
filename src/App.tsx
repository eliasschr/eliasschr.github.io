import { useEffect, useMemo, useRef, useState } from "react";
import { photos } from "./data/photos";
import { siteConfig } from "./data/site";
import { useGithubProjects } from "./hooks/useGithubProjects";
import type { PhotoItem, Project } from "./types/content";

type Command = {
  id: string;
  label: string;
  aliases: string[];
  run: () => void;
};

type PhotoCategory = PhotoItem["category"] | "All";

const navItems = [
  { label: "Environment", href: "#top" },
  { label: "Showcase", href: "#showcase" },
  { label: "Gallery", href: "#gallery" },
  { label: "Repositories", href: "#repositories" },
  { label: "Contact", href: "#contact" }
];

const galleryCategories: PhotoCategory[] = ["All", "Portrait", "Event", "Travel", "Documentary", "Product", "Behind the scenes"];

function statusTone(status: Project["status"]): string {
  if (status === "Active") return "status-active";
  if (status === "Prototype") return "status-prototype";
  if (status === "Experimental") return "status-experimental";
  return "status-legacy";
}

function AppHeader() {
  return (
    <header className="app-header">
      <div className="shell app-header-inner">
        <a className="brand" href="#top" aria-label="Go to top">
          <span className="brand-mark">ES</span>
          <span className="brand-text">Elias Schröder / Creative OS</span>
        </a>
        <nav aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function CommandBar() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [message, setMessage] = useState("Ready. Type a command or choose a quick action.");

  const commands = useMemo<Command[]>(() => {
    const revealSection = (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => target.focus({ preventScroll: true }), 280);
    };

    return [
      { id: "streambridge", label: "Open StreamBridge", aliases: ["open streambridge"], run: () => revealSection("streambridge") },
      { id: "kniffly", label: "Open Kniffly", aliases: ["open kniffly", "fivekind"], run: () => revealSection("kniffly") },
      { id: "photography", label: "Show Photography", aliases: ["gallery", "show photography"], run: () => revealSection("gallery") },
      { id: "github", label: "View GitHub", aliases: ["repos", "repositories", "view github"], run: () => revealSection("repositories") },
      { id: "about", label: "About", aliases: ["identity"], run: () => revealSection("about") },
      { id: "contact", label: "Contact", aliases: ["email"], run: () => revealSection("contact") }
    ];
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
      const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA";
      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const quickMatches = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return commands;
    return commands.filter((command) =>
      [command.id, command.label, ...command.aliases].join(" ").toLowerCase().includes(value)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const execute = (value: string) => {
    const normalized = value.trim().toLowerCase();
    if (!normalized) return;

    const found = commands.find((command) =>
      command.id.includes(normalized)
      || command.label.toLowerCase().includes(normalized)
      || command.aliases.some((alias) => alias.includes(normalized))
    );

    if (found) {
      found.run();
      setMessage(`Executed: ${found.label}`);
      setIsOpen(false);
    } else {
      setMessage(`No command found for "${value}".`);
      setIsOpen(true);
    }
  };

  return (
    <section className="command-shell" aria-label="Command navigation">
      <div className="command-meta">
        <p>Command Interface</p>
        <span>Press `/` to focus • `Esc` to close suggestions</span>
      </div>
      <div className="command-row">
        <span className="prompt" aria-hidden="true">›</span>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              const candidate = quickMatches[activeIndex]?.id ?? query;
              execute(candidate);
            }
            if (event.key === "Escape") {
              setIsOpen(false);
              event.currentTarget.blur();
            }
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setIsOpen(true);
              setActiveIndex((prev) => (prev + 1) % Math.max(quickMatches.length, 1));
            }
            if (event.key === "ArrowUp") {
              event.preventDefault();
              setIsOpen(true);
              setActiveIndex((prev) => (prev - 1 + Math.max(quickMatches.length, 1)) % Math.max(quickMatches.length, 1));
            }
          }}
          type="search"
          placeholder="Try: streambridge, kniffly, photography, github"
          aria-label="Search projects, photos, tools"
        />
        <button type="button" onClick={() => execute(query)}>Run</button>
      </div>
      {isOpen && (
        <div className="quick-actions" role="listbox" aria-label="Suggested commands">
          {quickMatches.slice(0, 6).map((command, index) => (
            <button
              key={command.id}
              type="button"
              onClick={() => execute(command.id)}
              role="option"
              aria-selected={index === activeIndex}
              className={index === activeIndex ? "is-active" : ""}
            >
              <strong>{command.id}</strong>
              <span>{command.label}</span>
            </button>
          ))}
        </div>
      )}
      <p className="command-message" aria-live="polite">{message}</p>
    </section>
  );
}

function HeroIntro() {
  return (
    <section className="hero shell" id="top">
      <p className="hero-eyebrow">Creative Developer Environment</p>
      <h1>Software, systems and visual storytelling.</h1>
      <p>
        I build software projects, media-tech tools and curated visual work. Engineering precision meets product thinking,
        interaction design and experimentation.
      </p>
      <CommandBar />
    </section>
  );
}

function StreamBridgePanel({ project }: { project: Project }) {
  return (
    <article id="streambridge" tabIndex={-1} className="showcase-panel streambridge-panel" aria-label="StreamBridge showcase">
      <div className="panel-head">
        <p>Featured Product</p>
        <span className={statusTone(project.status)}>{project.status}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="stack">{project.techStack.map((item) => <span key={item}>{item}</span>)}</div>
      <div className="demo-window" aria-hidden="true">
        <div className="demo-top"><span /><span /><span /><p>library://streambridge</p></div>
        <div className="library-grid">
          <aside>
            <h4>Collections</h4>
            <ul>
              <li>Latest Imports</li><li>Focus Sets</li><li>Deep Work</li><li>Archive</li>
            </ul>
          </aside>
          <div className="albums">
            <div className="album" /><div className="album" /><div className="album" /><div className="album" />
          </div>
        </div>
      </div>
      <a href={project.githubUrl} target="_blank" rel="noreferrer">Open on GitHub ↗</a>
    </article>
  );
}

function KnifflyPanel({ project }: { project: Project }) {
  return (
    <article id="kniffly" tabIndex={-1} className="showcase-panel kniffly-panel" aria-label="Kniffly showcase">
      <div className="panel-head">
        <p>Featured Product</p>
        <span className={statusTone(project.status)}>{project.status}</span>
      </div>
      <h3>{project.name} / FiveKind</h3>
      <p>{project.description}</p>
      <div className="stack">{project.techStack.map((item) => <span key={item}>{item}</span>)}</div>
      <div className="dice-stage" aria-hidden="true">
        <div className="dice-row"><span>⚄</span><span>⚂</span><span>⚅</span><span>⚃</span><span>⚀</span></div>
        <div className="score-lines"><div /><div /><div /><div /></div>
      </div>
      <a href={project.githubUrl} target="_blank" rel="noreferrer">Open on GitHub ↗</a>
    </article>
  );
}

function CompanionPanel({ project }: { project: Project }) {
  return (
    <article className="showcase-panel companion-panel" aria-label="Companion Satellite showcase">
      <div className="panel-head">
        <p>Secondary Project</p>
        <span className={statusTone(project.status)}>{project.status}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="stack">{project.techStack.map((item) => <span key={item}>{item}</span>)}</div>
      <a href={project.githubUrl} target="_blank" rel="noreferrer">Open on GitHub ↗</a>
    </article>
  );
}

function RepoBrowser({ repos, loading, apiFailed }: { repos: Project[]; loading: boolean; apiFailed: boolean }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return repos;
    return repos.filter((repo) =>
      `${repo.name} ${repo.description} ${repo.techStack.join(" ")}`.toLowerCase().includes(q)
    );
  }, [repos, query]);

  return (
    <section className="repo-panel section shell" id="repositories" tabIndex={-1}>
      <div className="section-title-row">
        <div>
          <p className="label">Code Archive</p>
          <h2>Repository Browser</h2>
        </div>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Filter repositories"
          placeholder="Filter repositories"
        />
      </div>
      <p className="repo-meta" aria-live="polite">
        {loading ? "Syncing repositories..." : `${filtered.length} repositories available.`}
        {apiFailed ? " GitHub API unavailable, fallback list in use." : ""}
      </p>
      <div className="repo-list">
        {filtered.map((repo) => (
          <article key={repo.name}>
            <div>
              <h3>{repo.name}</h3>
              <p>{repo.description}</p>
            </div>
            <div>
              <span>{repo.techStack.slice(0, 3).join(" • ") || "General"}</span>
              <a href={repo.githubUrl} target="_blank" rel="noreferrer">↗</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PhotoLightbox({ item, onClose }: { item: PhotoItem | null; onClose: () => void }) {
  if (!item) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Photo detail ${item.title}`}>
      <button type="button" className="close" onClick={onClose} aria-label="Close photo detail">×</button>
      <figure>
        <img src={item.src} alt={item.alt} onError={(event) => (event.currentTarget.style.visibility = "hidden")} />
        <figcaption>
          <p>{item.category} • {item.year}</p>
          <h3>{item.title}</h3>
          <span>{item.alt}</span>
        </figcaption>
      </figure>
    </div>
  );
}

function PhotoGallery() {
  const [category, setCategory] = useState<PhotoCategory>("All");
  const [selected, setSelected] = useState<PhotoItem | null>(null);

  const visible = useMemo(() => {
    if (category === "All") return photos;
    return photos.filter((photo) => photo.category === category);
  }, [category]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section className="gallery section shell" id="gallery" tabIndex={-1}>
      <div className="section-title-row">
        <div>
          <p className="label">Curated Photography</p>
          <h2>Gallery Collections</h2>
        </div>
        <div className="gallery-tabs" role="tablist" aria-label="Photo categories">
          {galleryCategories.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={tab === category}
              className={tab === category ? "active" : ""}
              onClick={() => setCategory(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="gallery-grid">
        {visible.map((photo, index) => (
          <button
            type="button"
            key={photo.id}
            className={`gallery-card card-${(index % 5) + 1}`}
            onClick={() => setSelected(photo)}
            aria-label={`Open ${photo.title}`}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" onError={(event) => (event.currentTarget.style.visibility = "hidden")} />
            <span>{photo.category} • {photo.year}</span>
            <h3>{photo.title}</h3>
          </button>
        ))}
      </div>
      <PhotoLightbox item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function AboutPanel() {
  return (
    <section className="section shell" id="about" tabIndex={-1}>
      <article className="about-panel">
        <p className="label">Identity</p>
        <h2>Software builder, media technologist, photographer.</h2>
        <p>
          I create interactive tools and systems across engineering, media technology and visual storytelling.
          The focus is practical products with deliberate UX and strong technical foundations.
        </p>
      </article>
    </section>
  );
}

function ContactPanel() {
  return (
    <section className="section shell" id="contact" tabIndex={-1}>
      <article className="contact-panel">
        <p className="label">Closing Panel</p>
        <h2>Let’s build something useful, visual and technically solid.</h2>
        <div className="contact-actions">
          <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href="#top">Back to top</a>
        </div>
      </article>
    </section>
  );
}

export function App() {
  const { projects, featured, loading, apiFailed } = useGithubProjects(siteConfig.githubUsername);
  const streamBridge = featured.find((project) => project.name.toLowerCase().includes("streambridge"));
  const kniffly = featured.find((project) => project.name.toLowerCase().includes("kniffly"));
  const companion = featured.find((project) => project.name.toLowerCase().includes("companion"));

  return (
    <>
      <div className="app-bg" aria-hidden="true" />
      <AppHeader />
      <main>
        <HeroIntro />
        <section className="section shell" id="showcase">
          <div className="showcase-title">
            <p className="label">Interactive Showcase</p>
            <h2>Featured systems and product surfaces.</h2>
          </div>
          <div className="showcase-grid">
            {streamBridge && <StreamBridgePanel project={streamBridge} />}
            {kniffly && <KnifflyPanel project={kniffly} />}
            {companion && <CompanionPanel project={companion} />}
          </div>
        </section>
        <PhotoGallery />
        <RepoBrowser repos={projects} loading={loading} apiFailed={apiFailed} />
        <AboutPanel />
        <ContactPanel />
      </main>
    </>
  );
}
