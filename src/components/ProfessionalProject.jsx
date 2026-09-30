import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, CheckCircle2, ChevronRight, Terminal, Layers } from "lucide-react";

export default function ProfessionalProject({
  number,
  title,
  category,
  confidentiality = "CONFIDENTIAL / PROFESSIONAL WORK",
  description,
  role,
  stack,
  focus,
  contributions = [],
  visual: VisualComponent,
  isLast = false,
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      id={`project-${number}`}
      className={`professional-project-item ${isHovered ? "is-hovered" : ""}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={`Project ${number}: ${title}`}
    >
      <div className="project-grid-layout">
        {/* Left Column: Primary Editorial Narrative & Engineering Focus */}
        <div className="project-primary-col">
          {/* Top Rail: Project Index & Badges */}
          <div className="project-top-meta">
            <div className="project-number-wrap">
              <span className="project-number-digit">{number}</span>
              <span className="project-number-slash">/</span>
            </div>

            <div className="project-badge-group">
              <span className="confidential-badge font-mono">
                <span className="confidential-dot" />
                {confidentiality}
              </span>
              <span className="category-badge font-mono">{category}</span>
            </div>
          </div>

          {/* Project Title */}
          <h3 className="project-title">
            {typeof title === "string" ? (
              title
            ) : (
              title.map((line, i) => (
                <span key={i} className="title-line-block">
                  {line}
                </span>
              ))
            )}
          </h3>

          {/* Project Description (What it is) */}
          <p className="project-narrative">{description}</p>

          {/* Core Engineering Contributions (Mitesh's contribution) */}
          <div className="project-contributions-section">
            <h4 className="contributions-heading font-mono">
              <span>KEY ENGINEERING CONTRIBUTIONS</span>
              <span className="heading-hairline" />
            </h4>

            <ul className="contributions-list">
              {contributions.map((item, idx) => (
                <li key={idx} className="contribution-item">
                  <div className="contribution-bullet" aria-hidden="true">
                    <ChevronRight size={13} />
                  </div>
                  <span className="contribution-text">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Compact Architectural Metadata Rail (Technology & Role) */}
          <div className="project-metadata-rail">
            <div className="meta-rail-row">
              <span className="meta-rail-key font-mono">ROLE</span>
              <span className="meta-rail-val font-mono">{role}</span>
            </div>
            <div className="meta-rail-row">
              <span className="meta-rail-key font-mono">STACK</span>
              <span className="meta-rail-val font-mono">{stack}</span>
            </div>
            <div className="meta-rail-row">
              <span className="meta-rail-key font-mono">FOCUS</span>
              <span className="meta-rail-val font-mono highlight-focus">{focus}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Custom Abstract Technical Visualization */}
        <div className="project-visual-col">
          <div className="visual-outer-wrapper">
            {VisualComponent && <VisualComponent isParentHovered={isHovered} />}
          </div>
        </div>
      </div>

      {/* Subtle Bottom Separator Line */}
      {!isLast && <div className="project-divider-hairline" aria-hidden="true" />}
    </motion.article>
  );
}
