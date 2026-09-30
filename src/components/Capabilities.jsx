import React, { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Server, LayoutDashboard, Sparkles, ArrowUpRight } from "lucide-react";

const CAPABILITIES = [
  {
    num: "01",
    title: "WEB APPLICATIONS",
    desc: "Scalable full-stack web applications built around real business requirements.",
    icon: Globe,
    techStack: "Laravel · React · REST",
    spec: "END-TO-END DELIVERY",
  },
  {
    num: "02",
    title: "BACKEND & APIs",
    desc: "Robust REST APIs, authentication, business logic and backend architecture.",
    icon: Server,
    techStack: "PHP · Node.js · Security",
    spec: "ROBUST CONTRACTS",
  },
  {
    num: "03",
    title: "DASHBOARDS & SYSTEMS",
    desc: "Admin panels, management systems, analytics interfaces and operational platforms.",
    icon: LayoutDashboard,
    techStack: "Data Flow · Filters · State",
    spec: "OPERATIONAL AGILITY",
  },
  {
    num: "04",
    title: "DIGITAL EXPERIENCES",
    desc: "Modern responsive interfaces with thoughtful interaction, animation and performance.",
    icon: Sparkles,
    techStack: "Micro-interactions · CSS · Speed",
    spec: "ENGINEERED FIDELITY",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Capabilities() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section id="capabilities" className="capabilities-section" aria-label="Capabilities">
      <div className="capabilities-container">
        {/* Editorial Section Header */}
        <motion.div
          className="capabilities-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-eyebrow">
            <span className="eyebrow-index">02</span>
            <span className="eyebrow-sep">/</span>
            <span className="eyebrow-label">CAPABILITIES</span>
          </div>

          <h2 className="capabilities-headline">
            <span className="headline-block">FROM IDEA</span>
            <span className="headline-block headline-gradient">TO PRODUCTION.</span>
          </h2>
        </motion.div>

        {/* Editorial Capabilities Grid */}
        <motion.div
          className="capabilities-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {CAPABILITIES.map((cap, index) => {
            const Icon = cap.icon;
            const isHovered = hoveredIdx === index;

            return (
              <motion.div
                key={cap.num}
                className={`capability-item ${isHovered ? "hovered" : ""}`}
                variants={itemVariants}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                tabIndex={0}
              >
                {/* Top Row: Index and Subtle Icon */}
                <div className="capability-top">
                  <motion.span
                    className="capability-num"
                    animate={{
                      x: isHovered ? 4 : 0,
                      color: isHovered ? "#818cf8" : "rgba(255, 255, 255, 0.35)",
                    }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  >
                    {cap.num}
                  </motion.span>

                  <div className="capability-icon-wrap">
                    <motion.div
                      animate={{
                        x: isHovered ? 3 : 0,
                        y: isHovered ? -3 : 0,
                      }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <Icon size={20} className="capability-icon" />
                    </motion.div>
                  </div>
                </div>

                {/* Capability Body */}
                <div className="capability-content">
                  <h3 className="capability-title">{cap.title}</h3>
                  <p className="capability-desc">{cap.desc}</p>
                </div>

                {/* Technical Meta & Specs */}
                <div className="capability-meta">
                  <span className="capability-spec">{cap.spec}</span>
                  <span className="capability-tech">{cap.techStack}</span>
                </div>

                {/* Hairline Interactive Indicator */}
                <div className="capability-hairline-track">
                  <motion.div
                    className="capability-hairline-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
