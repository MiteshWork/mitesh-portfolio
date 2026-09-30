import React from "react";
import { motion } from "framer-motion";
import { Layers, Terminal, CheckCircle2 } from "lucide-react";
import SystemArchitecture from "./SystemArchitecture";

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
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function About() {
  return (
    <section id="about" className="about-section" aria-label="About / Profile">
      <div className="about-container">
        {/* Left Column: Editorial Profile Content */}
        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="section-eyebrow">
            <span className="eyebrow-index">01</span>
            <span className="eyebrow-sep">/</span>
            <span className="eyebrow-label">PROFILE</span>
          </motion.div>

          {/* Main Editorial Headline */}
          <motion.h2 variants={itemVariants} className="about-headline">
            <span className="headline-block">ENGINEERING</span>
            <span className="headline-block headline-gradient">DIGITAL</span>
            <span className="headline-block">SYSTEMS.</span>
          </motion.h2>

          {/* Editorial Copy */}
          <motion.div variants={itemVariants} className="about-copy-group">
            <p className="about-lead">
              I’m Mitesh Lathiya, a full-stack developer focused on building scalable web
              applications and digital products that balance clean engineering with thoughtful
              user experiences.
            </p>
            <p className="about-body">
              With 4+ years of experience across PHP, Laravel, Node.js and React, I work across
              the full application stack — from database architecture and APIs to frontend
              interfaces and production-ready systems.
            </p>
          </motion.div>

          {/* Engineering Core Principles / Attributes */}
          <motion.div variants={itemVariants} className="about-metrics-strip">
            <div className="metric-pill">
              <span className="metric-indicator" />
              <span className="metric-name">Full-Stack Scope</span>
              <span className="metric-sub">Database to Interface</span>
            </div>
            <div className="metric-pill">
              <span className="metric-indicator" />
              <span className="metric-name">4+ Years Active</span>
              <span className="metric-sub">Scalable Architecture</span>
            </div>
            <div className="metric-pill">
              <span className="metric-indicator" />
              <span className="metric-name">Modern Standards</span>
              <span className="metric-sub">REST, Security & State</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Architectural Blueprint Visual */}
        <motion.div
          className="about-visual-column"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <div className="blueprint-wrapper">
            <SystemArchitecture />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
