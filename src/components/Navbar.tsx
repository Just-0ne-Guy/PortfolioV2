import { ArrowUpRight } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="nav-wrap">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav className="nav" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Chris Maffei, home">
          CM<span>.</span>
        </a>
        <div className="nav__links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a
          className="nav__resume"
          href="/assets/Chris-Maffei-Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Resume <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
