import { siteConfig } from "../data/site";

const links = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Photography", href: "#photography" },
  { label: "Video", href: "#video" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
];

export function Header() {
  return (
    <header className="site-header">
      <div className="shell">
        <div className="nav-shell">
          <a className="brand" href="#top" aria-label="Back to top">
            <span className="brand-mark" aria-hidden="true">ES</span>
            <span className="brand-name">{siteConfig.name}</span>
          </a>
          <nav aria-label="Primary">
            <ul className="nav-links">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
