import React, { Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Terminal } from "lucide-react";
import CTAButton from "./CTAButton";
import ScrollIndicator from "./ScrollIndicator";

// Lazy-load the heavy 3D WebGL scene to decouple Three.js from the initial critical JS bundle
const HeroScene = React.lazy(() => import("./HeroScene"));

function HeroSceneFallback() {
  return (
    <div className="hero-scene-container hero-scene-fallback" aria-hidden="true">
      <div className="fallback-glow" />
      <svg
        className="fallback-wireframe"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="200" cy="200" r="140" stroke="rgba(129, 140, 248, 0.12)" strokeWidth="1" strokeDasharray="4 6" />
        <ellipse cx="200" cy="200" rx="170" ry="85" stroke="rgba(99, 102, 241, 0.16)" strokeWidth="1" transform="rotate(-25 200 200)" />
        <ellipse cx="200" cy="200" rx="150" ry="75" stroke="rgba(79, 70, 229, 0.14)" strokeWidth="1" transform="rotate(35 200 200)" />
        <polygon points="200,140 250,200 200,260 150,200" stroke="rgba(165, 180, 252, 0.25)" strokeWidth="1.2" fill="rgba(17, 19, 38, 0.4)" />
        <circle cx="200" cy="200" r="18" fill="rgba(99, 102, 241, 0.2)" stroke="rgba(129, 140, 248, 0.4)" strokeWidth="1" />
      </svg>
    </div>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const sceneVariants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.2,
      delay: 0.35,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* Left Column: Text Content & Editorial Hierarchy */}
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow badge */}
          <motion.div variants={itemVariants} className="hero-eyebrow">
            <span className="eyebrow-name font-mono">MITESH LATHIYA</span>
            <span className="eyebrow-sep font-mono">/</span>
            <span className="eyebrow-badge">
              <span className="eyebrow-pulse" aria-hidden="true" />
              <Terminal size={12} className="eyebrow-icon" />
              <span>FULL STACK DEVELOPER</span>
            </span>
            <span className="eyebrow-experience">4+ YEARS ACTIVE</span>
          </motion.div>

          {/* Large Architectural Heading */}
          <motion.h1 variants={itemVariants} className="hero-headline">
            <span className="headline-line">BUILDING</span>
            <span className="headline-line headline-gradient">DIGITAL</span>
            <span className="headline-line">EXPERIENCES.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p variants={itemVariants} className="hero-subheading">
            Full-stack developer building scalable web applications, backend APIs, and digital
            experiences with{" "}
            <span className="text-highlight">Laravel</span>,{" "}
            <span className="text-highlight">PHP</span>,{" "}
            <span className="text-highlight">Node.js</span> and{" "}
            <span className="text-highlight">React</span>.
          </motion.p>

          {/* Call to Actions */}
          <motion.div variants={itemVariants} className="hero-cta-group">
            <CTAButton
              href="#projects"
              variant="primary"
              icon={ArrowRight}
              className="hero-cta-primary"
            >
              View My Work
            </CTAButton>

            <CTAButton
              href="#contact"
              variant="secondary"
              className="hero-cta-secondary"
            >
              Let's Talk
            </CTAButton>
          </motion.div>

          {/* Technical Architecture Rail / Pills */}
          <motion.div variants={itemVariants} className="hero-tech-strip">
            <span className="tech-strip-label">CORE STACK:</span>
            <div className="tech-pills">
              {["Laravel", "PHP", "Node.js", "React", "PostgreSQL", "MongoDB"].map(
                (tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Scroll Down Indicator */}
          <ScrollIndicator />
        </motion.div>

        {/* Right Column: 3D Interactive Centerpiece */}
        <motion.div
          className="hero-3d-wrapper"
          variants={sceneVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Subtle decorative framing lines */}
          <div className="scene-frame-corner top-left" aria-hidden="true" />
          <div className="scene-frame-corner top-right" aria-hidden="true" />
          <div className="scene-frame-corner bottom-left" aria-hidden="true" />
          <div className="scene-frame-corner bottom-right" aria-hidden="true" />

          {/* Interactive Three.js Scene with zero-shift fallback */}
          <Suspense fallback={<HeroSceneFallback />}>
            <HeroScene />
          </Suspense>

          {/* 3D Focal Spec Tag */}
          <div className="scene-spec-tag" aria-hidden="true">
            <span className="spec-dot" />
            <span className="spec-label">SYSTEM_CORE // ACTIVE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
