import React from "react";
import { ArrowUp } from "lucide-react";

const FOOTER_NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "WORK", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetEl = document.querySelector(href);
    if (targetEl) {
      if (window.__lenis) {
        window.__lenis.scrollTo(targetEl, { offset: -70 });
      } else {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleBackToTop = (e) => {
    e.preventDefault();
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="site-footer" role="contentinfo" aria-label="Site Footer">
      <div className="footer-container">
        {/* Main Upper Footer Bar */}
        <div className="footer-main-bar">
          {/* Left: Brand & Role */}
          <div className="footer-brand-block">
            <a
              href="#home"
              className="footer-brand-title"
              onClick={(e) => handleNavClick(e, "#home")}
              aria-label="Back to home"
            >
              MITESH LATHIYA
            </a>
            <span className="footer-brand-role font-mono">FULL STACK DEVELOPER</span>
          </div>

          {/* Navigation Links */}
          <nav className="footer-nav" aria-label="Footer Navigation">
            {FOOTER_NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="footer-nav-link font-mono"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Center/Right: Core Engineering Stack */}
          <div className="footer-stack-block font-mono">
            <span className="stack-label">STACK_FOCUS:</span>
            <span className="stack-text">LARAVEL · PHP · NODE.JS · REACT</span>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="footer-hairline" aria-hidden="true" />

        {/* Lower Meta Bar: Copyright & Intent */}
        <div className="footer-bottom-bar font-mono">
          <div className="footer-copyright">
            <span>© 2026 MITESH LATHIYA</span>
          </div>

          <div className="footer-intent">
            <span className="intent-dot" aria-hidden="true" />
            <span>BUILT WITH INTENT.</span>
          </div>

          {/* Minimal Back to top button */}
          <button
            type="button"
            onClick={handleBackToTop}
            className="footer-top-btn font-mono"
            aria-label="Scroll back to top of page"
          >
            <span>TOP</span>
            <ArrowUp size={12} className="top-btn-arrow" />
          </button>
        </div>
      </div>
    </footer>
  );
}
