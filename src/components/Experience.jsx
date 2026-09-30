import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, ShieldCheck, Briefcase, Calendar, Terminal } from "lucide-react";
import TechnologyEnvironment from "./TechnologyEnvironment";

const DOMAIN_SCOPES = [
  "WEB APPLICATIONS",
  "BACKEND SYSTEMS",
  "APIs",
  "ENTERPRISE SOFTWARE",
  "E-COMMERCE OPERATIONS",
];

const CONNECTED_PROJECTS = [
  {
    number: "01",
    targetId: "project-01",
    title: "TRAVEL INSURANCE PLATFORM",
    stack: "Laravel / PHP / PostgreSQL / Symfony / Node.js",
  },
  {
    number: "02",
    targetId: "project-02",
    title: "ERP SYSTEM",
    stack: "Node.js / Next.js / PostgreSQL / REST APIs",
  },
  {
    number: "03",
    targetId: "project-03",
    title: "SHOPIFY OPERATIONS ENGINE",
    stack: "Shopify / GraphQL Admin API / Node.js / PostgreSQL",
  },
];

export default function Experience() {
  const handleScrollToProject = (e, targetId) => {
    e.preventDefault();
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      if (window.__lenis) {
        window.__lenis.scrollTo(targetEl, { offset: -70 });
      } else {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section id="experience" className="experience-section" aria-label="Professional Experience">
      <div className="experience-container">
        {/* Section Header */}
        <motion.div
          className="experience-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-eyebrow">
            <span className="eyebrow-index">05</span>
            <span className="eyebrow-sep">/</span>
            <span className="eyebrow-label">EXPERIENCE</span>
          </div>

          <h2 className="experience-headline">
            <span className="headline-block">PROFESSIONAL</span>
            <span className="headline-block headline-gradient">EXPERIENCE.</span>
          </h2>

          <p className="experience-subheading">
            Building production systems across web applications, APIs, enterprise software and
            e-commerce operations.
          </p>
        </motion.div>

        {/* Primary Experience Editorial Blueprint Composition */}
        <div className="experience-blueprint-grid">
          {/* LEFT COLUMN: Timeline Year Marker & Status Conduit */}
          <motion.div
            className="experience-timeline-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="timeline-rail-wrap">
              {/* Oversized Year Marker */}
              <div className="timeline-year-block">
                <span className="timeline-year-label font-mono">TENURE COMMENCED</span>
                <span className="timeline-year-display font-display">2021</span>
                <span className="timeline-date-tag font-mono">OCTOBER 2021</span>
              </div>

              {/* Vertical Technical Animated Conduit Line */}
              <div className="timeline-conduit-axis" aria-hidden="true">
                <div className="conduit-track">
                  <motion.div
                    className="conduit-fill-pulse"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  />
                  <div className="conduit-pulse-node" />
                </div>
                <div className="conduit-ticks-column">
                  <span className="conduit-tick" />
                  <span className="conduit-tick" />
                  <span className="conduit-tick" />
                  <span className="conduit-tick" />
                </div>
              </div>

              {/* Present / Current Engagement Marker */}
              <div className="timeline-present-block">
                <div className="timeline-status-beacon">
                  <span className="beacon-live-dot" />
                  <span className="font-mono beacon-live-label">ACTIVE ENGAGEMENT</span>
                </div>
                <span className="timeline-present-display font-display">PRESENT</span>
                <span className="timeline-period-badge font-mono">10/2021 — PRESENT</span>
              </div>
            </div>
          </motion.div>

          {/* CENTER COLUMN: Company, Role, Description, Career Story & Scopes */}
          <motion.div
            className="experience-narrative-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <div className="experience-role-card">
              {/* Experience Status Tag */}
              <div className="experience-meta-bar">
                <span className="experience-type-pill font-mono">
                  <span className="pill-dot" />
                  PROFESSIONAL EXPERIENCE / CURRENT
                </span>
                <span className="experience-timeframe font-mono">10/2021 — PRESENT</span>
              </div>

              {/* Company & Title */}
              <div className="company-title-wrap">
                <h3 className="company-name font-display">EVOLUTION INFOSYSTEM</h3>
                <div className="position-banner">
                  <span className="position-title font-mono">FULL STACK DEVELOPER</span>
                  <span className="position-subline font-mono">PRODUCTION ENGINEERING</span>
                </div>
              </div>

              {/* Factual Experience Description */}
              <div className="narrative-description-block">
                <p className="narrative-text">
                  Working as a Full Stack Developer across web applications, backend systems and
                  modern frontend development, with hands-on experience across PHP, Laravel,
                  Symfony, Node.js, React and WordPress.
                </p>
              </div>

              {/* Career Evolution Statement */}
              <div className="career-evolution-box">
                <div className="evolution-header font-mono">
                  <Terminal size={12} className="evolution-icon text-sapphire" />
                  <span>CAREER ARCHITECTURE</span>
                </div>
                <p className="evolution-text font-mono">
                  From PHP and WordPress foundations to Laravel, Symfony, Node.js and React, my work
                  has evolved across the full application stack — from backend systems and APIs to
                  frontend interfaces and large-scale operational workflows.
                </p>
              </div>

              {/* Technical Domain Scopes */}
              <div className="experience-domains-section">
                <h4 className="domains-heading font-mono">
                  <span>PRODUCTION SCOPES</span>
                  <span className="domains-hairline" />
                </h4>

                <div className="domain-pills-wrap">
                  {DOMAIN_SCOPES.map((domain, index) => (
                    <motion.div
                      key={domain}
                      className="domain-scope-pill font-mono"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.08 * index + 0.3, duration: 0.4 }}
                    >
                      <span className="domain-bullet" />
                      <span className="domain-label">{domain}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Interactive Technology Environment Blueprint */}
          <motion.div
            className="experience-visual-col"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          >
            <TechnologyEnvironment />
          </motion.div>
        </div>

        {/* CONNECTION TO SELECTED WORK */}
        <motion.div
          className="experience-selected-work-section"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-sub-header">
            <div className="sub-header-left">
              <span className="sub-header-tag font-mono">CROSS-SECTION REFERENCE</span>
              <h3 className="sub-header-title font-display">
                SELECTED WORK FROM THIS EXPERIENCE
              </h3>
            </div>
            <p className="sub-header-desc font-mono">
              Direct technical reference to production platforms and systems developed during this tenure.
            </p>
          </div>

          <div className="connected-projects-grid">
            {CONNECTED_PROJECTS.map((project, idx) => (
              <motion.a
                key={project.number}
                href={`#${project.targetId}`}
                className="connected-project-card"
                onClick={(e) => handleScrollToProject(e, project.targetId)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx + 0.2, duration: 0.5 }}
                whileHover={{ y: -3 }}
                aria-label={`View case study for ${project.title}`}
              >
                <div className="card-top-bar font-mono">
                  <span className="card-num">{project.number}</span>
                  <span className="card-ref-label">PRODUCTION CASE STUDY</span>
                  <ArrowUpRight size={14} className="card-corner-arrow" />
                </div>

                <h4 className="card-project-title font-display">{project.title}</h4>

                <div className="card-stack-box font-mono">
                  <span className="card-stack-text">{project.stack}</span>
                </div>

                <div className="card-action-link font-mono">
                  <span>VIEW CASE STUDY</span>
                  <ArrowRight size={13} className="link-arrow" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
