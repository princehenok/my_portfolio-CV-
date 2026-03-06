// src/components/sections/Navbar.jsx
import { useState, useEffect } from "react";
import "../../styles/sections/navbar.css";

const sections = ["hero", "skills", "projects", "about", "contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 100);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      let current = "hero";

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;

        if (window.scrollY >= el.offsetTop - 140) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <nav
        className={`navbar ${scrolled ? "navbar--scrolled" : ""} ${
          mounted ? "navbar--mounted" : ""
        }`}
      >
        <div className="navbar__inner">
          <a href="#hero" className="navbar__logo" onClick={close}>
            <span className="navbar__logo-bracket">&lt;</span>
            Henok
            <span className="navbar__logo-accent">.</span>
            <span className="navbar__logo-bracket">/&gt;</span>
          </a>

          <ul className="navbar__links">
            {sections.map((s, i) => (
              <li key={s} style={{ animationDelay: `${0.1 + i * 0.07}s` }}>
                <a
                  href={`#${s}`}
                  className={`navbar__link ${
                    activeSection === s ? "navbar__link--active" : ""
                  }`}
                  onClick={close}
                >
                  <span className="navbar__link-num">0{i + 1}.</span>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/cv.pdf"
            target="_blank"
            rel="noreferrer"
            className="navbar__resume"
          >
            Resume
          </a>

          <button
            className={`navbar__burger ${
              isOpen ? "navbar__burger--open" : ""
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span className="navbar__burger-icon">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </nav>

      <div
        className={`mobile-menu ${isOpen ? "mobile-menu--open" : ""}`}
        onClick={close}
      >
        <div
          className="mobile-menu__panel"
          onClick={(e) => e.stopPropagation()}
        >
          <ul className="mobile-menu__links">
            {sections.map((s, i) => (
              <li key={s}>
                <a
                  href={`#${s}`}
                  className={`mobile-menu__link ${
                    activeSection === s
                      ? "mobile-menu__link--active"
                      : ""
                  }`}
                  onClick={close}
                >
                  <span className="mobile-menu__num">0{i + 1}</span>
                  <span>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;