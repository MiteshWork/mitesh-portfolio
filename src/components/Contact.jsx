import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Copy, Check, Send, Sparkles, Terminal } from "lucide-react";
import ContactSignal from "./ContactSignal";

// Centralized configuration for contact information and availability
// NOTE: Set your verified production email here before deployment
export const contactConfig = {
  availability: "OPEN TO FREELANCE & REMOTE OPPORTUNITIES",
  email: "mitesh26.work@gmail.com", // Replace with verified production email before deployment
  linkedin: "https://linkedin.com/in/mitesh-lathiya-4752a118",
};

const PROJECT_TYPES = [
  "Web Application",
  "Backend System & APIs",
  "Enterprise Software",
  "E-Commerce Operations",
  "Architecture & Performance",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Contact() {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [senderName, setSenderName] = useState("");
  const [projectBrief, setProjectBrief] = useState("");
  const [copyFeedback, setCopyFeedback] = useState("");

  const isEmailConfigured =
    Boolean(contactConfig.email) &&
    contactConfig.email !== "mitesh26.work@gmail.com" &&
    contactConfig.email.includes("@");

  // Generate mailto link with pre-composed inquiry parameters
  const generateMailto = () => {
    if (!isEmailConfigured) {
      return "#contact";
    }
    const subject = encodeURIComponent(
      `Project Inquiry: ${selectedType}${senderName ? ` — ${senderName}` : " — New Project"}`
    );
    const bodyLines = [
      `Hi Mitesh,`,
      ``,
      `I am interested in discussing a project regarding: ${selectedType}.`,
      senderName ? `From: ${senderName}` : ``,
      projectBrief ? `Project Overview / Scope:\n${projectBrief}` : ``,
      ``,
      `Best regards,`,
      senderName || `[Your Name]`,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const body = encodeURIComponent(bodyLines);
    return `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = (e) => {
    e.preventDefault();
    if (!isEmailConfigured) {
      setCopyFeedback("PLACEHOLDER CONFIGURED");
      setTimeout(() => setCopyFeedback(""), 2600);
      return;
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(contactConfig.email);
      setCopyFeedback("COPIED ADDRESS");
      setTimeout(() => setCopyFeedback(""), 2400);
    }
  };

  const handleCtaClick = (e) => {
    if (!isEmailConfigured) {
      e.preventDefault();
      setCopyFeedback("CONFIGURE EMAIL IN CODE");
      setTimeout(() => setCopyFeedback(""), 2600);
    }
  };

  return (
    <section id="contact" className="contact-section" aria-label="Contact / Client Conversion">
      <div className="contact-container">
        {/* Section Header Eyebrow */}
        <motion.div
          className="section-eyebrow contact-eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow-index">06</span>
          <span className="eyebrow-sep">/</span>
          <span className="eyebrow-label">CONTACT</span>
        </motion.div>

        {/* Hero-Style Dual Column Composition */}
        <div className="contact-layout-grid">
          {/* ================= LEFT COLUMN (~60%): Editorial Conversion ================= */}
          <motion.div
            className="contact-editorial-col"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {/* Oversized Editorial Headline */}
            <h2 className="contact-headline">
              <span className="headline-row">
                <motion.span variants={itemVariants} className="headline-word">
                  LET'S
                </motion.span>
              </span>
              <span className="headline-row">
                <motion.span variants={itemVariants} className="headline-word">
                  BUILD
                </motion.span>
              </span>
              <span className="headline-row">
                <motion.span
                  variants={itemVariants}
                  className="headline-word headline-gradient"
                >
                  SOMETHING.
                </motion.span>
              </span>
            </h2>

            {/* Supporting Copy */}
            <motion.p variants={itemVariants} className="contact-subheading">
              Have a product, platform, or system that needs to be built? Let's talk about the
              engineering, the experience, and everything in between.
            </motion.p>

            {/* Availability Status Beacon */}
            <motion.div variants={itemVariants} className="contact-availability-wrap">
              <div className="contact-availability-badge">
                <span className="availability-dot" aria-hidden="true" />
                <span className="font-mono availability-text">
                  {contactConfig.availability}
                </span>
              </div>
            </motion.div>

            {/* Primary CTA & Secondary Action Links */}
            <motion.div variants={itemVariants} className="contact-cta-block">
              {/* Dominant Primary CTA */}
              <a
                href={generateMailto()}
                onClick={handleCtaClick}
                className="contact-primary-cta"
                aria-label="Start a conversation with Mitesh Lathiya via email"
              >
                <span className="cta-main-text">START A CONVERSATION</span>
                <span className="cta-arrow-box" aria-hidden="true">
                  <ArrowRight size={17} className="cta-arrow-icon" />
                </span>
                <span className="cta-luminous-hairline" aria-hidden="true" />
              </a>

              {/* Secondary Direct Profile Action */}
              <div className="contact-secondary-actions">
                <a
                  href={contactConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-secondary-link font-mono"
                  aria-label="Mitesh Lathiya on LinkedIn (opens in a new tab)"
                >
                  <span>LINKEDIN</span>
                  <ArrowUpRight size={14} className="secondary-link-arrow" />
                </a>

                {/* Email address quick copy trigger */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="contact-secondary-link font-mono copy-action-btn"
                  aria-label="Copy email address to clipboard"
                >
                  {copyFeedback ? (
                    <>
                      <Check size={14} className={isEmailConfigured ? "text-emerald" : "text-sapphire"} />
                      <span className={isEmailConfigured ? "text-emerald" : "text-sapphire"}>
                        {copyFeedback}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>COPY ADDRESS</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Freelance Positioning Scope Line */}
            <motion.div variants={itemVariants} className="contact-freelance-scopes">
              <span className="scope-tag-eyebrow font-mono">CORE CAPABILITIES</span>
              <p className="freelance-scope-line font-mono">
                WEB APPLICATIONS · BACKEND SYSTEMS · APIs · ENTERPRISE SOFTWARE · E-COMMERCE
              </p>
            </motion.div>
          </motion.div>

          {/* ================= RIGHT COLUMN (~40%): Technical Interface Console ================= */}
          <motion.div
            className="contact-console-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <div className="contact-terminal-card">
              {/* Terminal Frame Top Bar */}
              <div className="terminal-header-bar">
                <div className="terminal-dots" aria-hidden="true">
                  <span className="terminal-dot dot-red" />
                  <span className="terminal-dot dot-yellow" />
                  <span className="terminal-dot dot-green" />
                </div>
                <div className="terminal-channel-meta font-mono">
                  <span className="terminal-title">CONTACT_CHANNEL // v5.1</span>
                </div>
                <div className="terminal-status-tag font-mono">
                  <span className="pulse-ping" />
                  <span>READY</span>
                </div>
              </div>

              {/* Console Channel Information Grid */}
              <div className="terminal-info-grid font-mono">
                <div className="terminal-info-cell">
                  <span className="info-cell-label">STATUS</span>
                  <span className="info-cell-value status-active">
                    AVAILABLE FOR NEW PROJECTS
                  </span>
                </div>

                <div className="terminal-info-cell">
                  <span className="info-cell-label">EMAIL_DESTINATION</span>
                  {isEmailConfigured ? (
                    <a
                      href={`mailto:${contactConfig.email}`}
                      className="info-cell-value email-value"
                      title="Direct Mailto"
                    >
                      {contactConfig.email}
                    </a>
                  ) : (
                    <span className="info-cell-value email-value" title="Configurable placeholder">
                      {contactConfig.email}
                    </span>
                  )}
                </div>

                <div className="terminal-info-cell">
                  <span className="info-cell-label">LINKEDIN_PROFILE</span>
                  <a
                    href={contactConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="info-cell-value link-value"
                  >
                    linkedin.com/in/mitesh-lathiya-4752a118
                  </a>
                </div>
              </div>

              {/* 2D Signal Pipeline Visualization */}
              <div className="terminal-signal-wrapper">
                <ContactSignal />
              </div>

              {/* Compact Technical Project Brief Configurator */}
              <div className="terminal-brief-configurator">
                <div className="brief-config-header font-mono">
                  <span className="brief-title">INITIALIZE PROJECT BRIEF</span>
                  <span className="brief-note">// COMPOSE DIRECT TRANSMISSION</span>
                </div>

                {/* Scope selector tags */}
                <div className="brief-type-selector" role="radiogroup" aria-label="Select Project Type">
                  {PROJECT_TYPES.map((type) => {
                    const isSelected = selectedType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`brief-type-pill font-mono ${isSelected ? "selected" : ""}`}
                        onClick={() => setSelectedType(type)}
                      >
                        <span className="pill-indicator" />
                        <span>{type}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Input Fields */}
                <div className="brief-inputs-wrap font-mono">
                  <div className="brief-input-field">
                    <label htmlFor="contact-sender-name" className="brief-input-label">
                      NAME / ORGANIZATION:
                    </label>
                    <input
                      id="contact-sender-name"
                      type="text"
                      className="brief-text-input"
                      placeholder="e.g. Alex Morgan / Stealth Co"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                    />
                  </div>

                  <div className="brief-input-field">
                    <label htmlFor="contact-scope-summary" className="brief-input-label">
                      BRIEF SCOPE OR OBJECTIVES (OPTIONAL):
                    </label>
                    <input
                      id="contact-scope-summary"
                      type="text"
                      className="brief-text-input"
                      placeholder="e.g. Scaling Laravel API, rebuilding Next.js frontend"
                      value={projectBrief}
                      onChange={(e) => setProjectBrief(e.target.value)}
                    />
                  </div>
                </div>

                {/* Direct Transmission Action */}
                <div className="brief-action-footer">
                  <a
                    href={generateMailto()}
                    onClick={handleCtaClick}
                    className="brief-submit-btn font-mono"
                    aria-label="Send project brief via default email client"
                  >
                    <Send size={13} className="submit-icon" />
                    <span>LAUNCH EMAIL TRANSMISSION →</span>
                  </a>
                  <span className="brief-disclaimer font-mono">
                    Direct mailto integration · No unverified submissions
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
