
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = ["Home", "Features", "Showcase", "Testimonials"];

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a className="logo" href="#home" onClick={closeMenu}>
        nexora<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map((link) => {
          const sectionId = link.toLowerCase();

          return (
            <a
              key={link}
              href={`#${sectionId}`}
              className={activeSection === sectionId ? "active" : ""}
              onClick={closeMenu}
            >
              {link}
            </a>
          );
        })}

        <a
          href="#contact"
          className="nav-cta"
          onClick={closeMenu}
        >
          Get in touch
        </a>
      </nav>
    </header>
  );
}
