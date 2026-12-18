import { useState, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import oauIeeeLogo from "../assets/oau-ieee.png";

const navItems = [
  { label: "Home", href: "/", children: null },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About IEEEOAU", href: "/about" },
      { label: "Honours and Achievements", href: "/honours-and-achievements" },
      { label: "Get Involved", href: "/get-involved" },
    ],
  },
  { label: "Societies", href: "/societies", children: null },
  {
    label: "Events & Programs",
    href: "/events",
    children: [
      { label: "Events", href: "/events" },
      { label: "Gallery", href: "/gallery" },
      { label: "Certificates", href: "/certificates" },
    ],
  },
  { label: "Blog", href: "/blog", children: null },
  { label: "Leadership", href: "/leadership", children: null },
  { label: "Contact Us", href: "/contact", children: null },
];

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <div className="site">
      <header className="site-header">
        <div className="utility-bar">
          <div className="container utility-inner">
            <a href="https://www.ieee.org">IEEE.org</a>
            <a href="https://ieeexplore.ieee.org">
              IEEE <em>Xplore</em> Digital Library
            </a>
            <a href="https://standards.ieee.org">IEEE Standards</a>
            <a href="https://spectrum.ieee.org">IEEE Spectrum</a>
            <a href="https://www.ieee.org/sitemap.html">More Sites</a>
          </div>
        </div>

        <div className="container brand-row">
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">☰</span> Menu
          </button>
          <Link
            className="brand"
            to="/"
            aria-label="Obafemi Awolowo University IEEE Student Branch"
          >
            <img
              src={oauIeeeLogo}
              alt="Obafemi Awolowo University, Ile-Ife IEEE Student Branch"
            />
          </Link>
          <div className="search-area">
            <form
              className="search-form"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="sr-only" htmlFor="site-search">
                Search
              </label>
              <input
                id="site-search"
                type="search"
                placeholder="Search IEEEOAU"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <button type="submit" aria-label="Search">
                ⌕
              </button>
            </form>
            <div className="ieee-mark" aria-label="IEEE">
              IEEE
            </div>
          </div>
        </div>

        <nav
          className={`main-nav ${menuOpen ? "main-nav-open" : ""}`}
          aria-label="Main navigation"
        >
          <div className="container">
            <ul>
              {navItems.map((item) => (
                <li
                  key={item.label}
                  className={item.children ? "has-children" : ""}
                >
                  <NavLink to={item.href} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </NavLink>
                  {item.children && (
                    <ul className="submenu">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            to={child.href}
                            onClick={() => setMenuOpen(false)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {children}

      <footer className="site-footer">
        <div className="container">
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <a href="https://www.ieee.org/sitemap.html">Sitemap</a>
            <a href="https://www.ieee.org/accessibility-statement.html">
              Accessibility
            </a>
            <a href="https://www.ieee.org/about/corporate/governance/p9-26.html">
              Nondiscrimination Policy
            </a>
            <a href="https://secure.ethicspoint.com/domain/media/en/gui/20410/index.html">
              IEEE Ethics Reporting
            </a>
            <a href="https://www.ieee.org/security_privacy.html">
              IEEE Privacy Policy
            </a>
            <a href="https://www.ieee.org/site_terms_conditions.html">Terms</a>
          </nav>
          <div className="footer-bottom">
            <p>
              © Copyright 2026 IEEE – All rights reserved. Use of this website
              signifies your agreement to the IEEE Terms and Conditions.
              <br />A public charity, IEEE is the world’s largest technical
              professional organization dedicated to advancing technology for
              the benefit of humanity.
            </p>
            <div className="social-links" aria-label="Social links">
              <a href="#" aria-label="X">
                𝕏
              </a>
              <a href="#" aria-label="Facebook">
                f
              </a>
              <a href="#" aria-label="LinkedIn">
                in
              </a>
              <a href="#" aria-label="YouTube">
                ▶
              </a>
              <a href="#" aria-label="Instagram">
                ◎
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
