import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import CTAButton from "./CTAButton";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds = ["contact", "experience", "projects", "about", "home"];
      const scrollPos = window.scrollY + 150;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile drawer is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  const handleLinkClick = (href) => {
    setMobileMenuOpen(false);
    const id = href.replace("#", "");
    setActiveSection(id);

    const targetEl = document.querySelector(href);
    if (targetEl) {
      if (window.__lenis) {
        window.__lenis.scrollTo(targetEl, { offset: -70 });
      } else {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="navbar-inner">
          {/* Brand Moniker & Name */}
          <a
            href="#home"
            className="navbar-brand"
            aria-label="Mitesh Lathiya - Home"
            onClick={() => handleLinkClick("#home")}
          >
            <div className="brand-symbol" aria-hidden="true">
              <span className="brand-dot" />
            </div>
            <div className="brand-meta">
              <span className="brand-title">MITESH LATHIYA</span>
              <span className="brand-subtitle">FULL STACK DEVELOPER</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="nav-desktop-links" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`nav-link ${isActive ? "active" : ""}`}
                  onClick={() => handleLinkClick(link.href)}
                >
                  <span className="nav-link-text">{link.label}</span>
                  {isActive && (
                    <motion.span
                      className="nav-active-pill"
                      layoutId="activeNavIndicator"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action CTA */}
          <div className="navbar-actions">
            <CTAButton
              href="#contact"
              variant="outline"
              icon={ArrowUpRight}
              className="navbar-cta"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("#contact");
              }}
            >
              Let's Talk
            </CTAButton>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Fullscreen / Slide Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="mobile-drawer"
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
            >
              <div className="mobile-drawer-header">
                <span className="mobile-drawer-title">NAVIGATION</span>
                <button
                  type="button"
                  className="mobile-close-btn"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="mobile-nav-list">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    className="mobile-nav-item"
                    onClick={() => handleLinkClick(link.href)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * index + 0.15, duration: 0.4 }}
                  >
                    <span className="mobile-nav-num">0{index + 1}</span>
                    <span className="mobile-nav-label">{link.label}</span>
                    <ArrowRight size={18} className="mobile-nav-arrow" />
                  </motion.a>
                ))}
              </nav>

              <div className="mobile-drawer-footer">
                <CTAButton
                  href="#contact"
                  variant="primary"
                  icon={ArrowRight}
                  className="mobile-cta-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick("#contact");
                  }}
                >
                  Let's Talk
                </CTAButton>
                <div className="mobile-status-badge">
                  <span className="pulse-indicator" />
                  <span>Available for high-impact projects</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
