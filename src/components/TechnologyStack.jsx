import React, { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Database, Cpu, Layers, Server, Code, Sparkles, Orbit } from "lucide-react";

const SATELLITES = [
  {
    id: "php",
    name: "PHP",
    category: "FOUNDATION",
    role: "Core Language & Modern Server Runtime",
    meta: "PSR Standards · Strict Types · OOP Architecture",
    icon: Code,
    relatesTo: "laravel",
  },
  {
    id: "wordpress",
    name: "WORDPRESS",
    category: "CMS",
    role: "Custom Theme Architecture & Hooks Lifecycle",
    meta: "Custom Post Types · REST API · Theme Engineering",
    icon: Code,
    relatesTo: "laravel",
  },
  {
    id: "symfony",
    name: "SYMFONY",
    category: "FRAMEWORK",
    role: "API Components & Service Architecture",
    meta: "HttpKernel · Serializer · REST APIs · Migrations",
    icon: Server,
    relatesTo: "laravel",
  },
  {
    id: "nodejs",
    name: "NODE.JS",
    category: "RUNTIME",
    role: "Asynchronous APIs & Backend Services",
    meta: "Event-Driven · Express · REST & GraphQL APIs",
    icon: Server,
    relatesTo: "laravel",
  },
  {
    id: "react",
    name: "REACT",
    category: "FRONTEND",
    role: "Component Architecture & State Management",
    meta: "Hooks · Component Lifecycle · Reactive SPAs",
    icon: Layers,
    relatesTo: "laravel",
  },
  {
    id: "mysql",
    name: "MYSQL",
    category: "DATABASE",
    role: "Relational Storage & Structured Schemas",
    meta: "Indexed Queries · Foreign Keys · Normalization",
    icon: Database,
    relatesTo: "laravel",
  },
  {
    id: "postgresql",
    name: "POSTGRESQL",
    category: "DATABASE",
    role: "Advanced Relational Modeling & Complex SQL",
    meta: "Multi-Table Joins · Constraints · Data Integrity",
    icon: Database,
    relatesTo: "laravel",
  },
  {
    id: "mongodb",
    name: "MONGODB",
    category: "NOSQL",
    role: "Document Store & Aggregation Pipelines",
    meta: "BSON · Flexible Schemas · JSON Documents",
    icon: Cpu,
    relatesTo: "laravel",
  },
];

export default function TechnologyStack() {
  const [activeTech, setActiveTech] = useState("laravel");

  const currentDetails =
    activeTech === "laravel"
      ? {
          name: "LARAVEL",
          category: "PRIMARY CORE",
          role: "Primary Specialization & MVC Architecture",
          meta: "Eloquent ORM · Routing · Sanctum Auth · REST APIs · Modern PHP",
          highlight: "Central orchestration engine uniting databases, APIs, and interfaces.",
        }
      : SATELLITES.find((s) => s.id === activeTech) || {
          name: "LARAVEL",
          category: "PRIMARY CORE",
          role: "Primary Specialization",
          meta: "Core framework",
          highlight: "Central orchestration engine.",
        };

  return (
    <section id="technology" className="tech-section" aria-label="Technology Ecosystem">
      <div className="tech-container">
        {/* Section Header */}
        <motion.div
          className="tech-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-eyebrow">
            <span className="eyebrow-index">03</span>
            <span className="eyebrow-sep">/</span>
            <span className="eyebrow-label">TECHNOLOGY</span>
          </div>

          <h2 className="tech-headline">
            <span className="headline-block">THE STACK</span>
            <span className="headline-block headline-gradient">BEHIND THE SYSTEM.</span>
          </h2>

          <p className="tech-subheading">
            Laravel anchors the system core, orchestrated alongside robust backend runtimes,
            relational databases, and modern frontend interfaces.
          </p>
        </motion.div>

        {/* Central Ecosystem Diagram Container */}
        <motion.div
          className="ecosystem-stage"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Orbital Decorative Geometry */}
          <div className="ecosystem-orbit-ring ring-outer" aria-hidden="true" />
          <div className="ecosystem-orbit-ring ring-inner" aria-hidden="true" />

          {/* SVG Interconnecting Circuit Bus */}
          <svg className="ecosystem-svg-bus" aria-hidden="true" viewBox="0 0 800 500">
            <defs>
              <linearGradient id="lineGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#818cf8" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Desktop Bus Lines connecting Core (400, 250) to Satellites */}
            {/* Left 4: PHP, WordPress, Symfony, Node.js */}
            <path
              d="M 400 250 L 160 70"
              className={`eco-line ${activeTech === "php" || activeTech === "laravel" ? "active" : ""}`}
            />
            <path
              d="M 400 250 L 160 170"
              className={`eco-line ${activeTech === "wordpress" || activeTech === "laravel" ? "active" : ""}`}
            />
            <path
              d="M 400 250 L 160 290"
              className={`eco-line ${activeTech === "symfony" || activeTech === "laravel" ? "active" : ""}`}
            />
            <path
              d="M 400 250 L 160 400"
              className={`eco-line ${activeTech === "nodejs" || activeTech === "laravel" ? "active" : ""}`}
            />

            {/* Right 4: React, MySQL, PostgreSQL, MongoDB */}
            <path
              d="M 400 250 L 640 70"
              className={`eco-line ${activeTech === "react" || activeTech === "laravel" ? "active" : ""}`}
            />
            <path
              d="M 400 250 L 640 170"
              className={`eco-line ${activeTech === "mysql" || activeTech === "laravel" ? "active" : ""}`}
            />
            <path
              d="M 400 250 L 640 290"
              className={`eco-line ${activeTech === "postgresql" || activeTech === "laravel" ? "active" : ""}`}
            />
            <path
              d="M 400 250 L 640 400"
              className={`eco-line ${activeTech === "mongodb" || activeTech === "laravel" ? "active" : ""}`}
            />
          </svg>

          {/* Desktop & Tablet Interactive Constellation Grid */}
          <div className="ecosystem-layout">
            {/* Left Satellite Column */}
            <div className="eco-col eco-col-left">
              {SATELLITES.slice(0, 4).map((tech) => {
                const isSelected = activeTech === tech.id;
                const Icon = tech.icon;
                return (
                  <motion.div
                    key={tech.id}
                    className={`tech-node satellite-node ${isSelected ? "selected" : ""}`}
                    onMouseEnter={() => setActiveTech(tech.id)}
                    onClick={() => setActiveTech(tech.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveTech(tech.id);
                      }
                    }}
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.2 }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                  >
                    <div className="node-marker" />
                    <div className="node-details">
                      <span className="node-cat">{tech.category}</span>
                      <span className="node-label">{tech.name}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Central Focal Node: LARAVEL */}
            <motion.div
              className={`tech-node core-node ${activeTech === "laravel" ? "selected" : ""}`}
              onMouseEnter={() => setActiveTech("laravel")}
              onClick={() => setActiveTech("laravel")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveTech("laravel");
                }
              }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.25 }}
              tabIndex={0}
              role="button"
              aria-pressed={activeTech === "laravel"}
            >
              <div className="core-beacon" aria-hidden="true" />
              <div className="core-inner">
                <span className="core-badge">
                  <span className="core-dot" />
                  PRIMARY SPECIALIZATION
                </span>
                <h3 className="core-title">LARAVEL</h3>
                <span className="core-sub">SYSTEM CORE & MVC ARCHITECTURE</span>
              </div>
            </motion.div>

            {/* Right Satellite Column */}
            <div className="eco-col eco-col-right">
              {SATELLITES.slice(4, 8).map((tech) => {
                const isSelected = activeTech === tech.id;
                const Icon = tech.icon;
                return (
                  <motion.div
                    key={tech.id}
                    className={`tech-node satellite-node ${isSelected ? "selected" : ""}`}
                    onMouseEnter={() => setActiveTech(tech.id)}
                    onClick={() => setActiveTech(tech.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveTech(tech.id);
                      }
                    }}
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.2 }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                  >
                    <div className="node-marker" />
                    <div className="node-details">
                      <span className="node-cat">{tech.category}</span>
                      <span className="node-label">{tech.name}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Interactive Inspection Telemetry Deck */}
          <div className="ecosystem-telemetry-deck">
            <div className="telemetry-top">
              <div className="telemetry-indicator">
                <span className="telemetry-pulse" />
                <span className="telemetry-badge">ACTIVE NODE // {currentDetails.name}</span>
              </div>
              <span className="telemetry-cat">{currentDetails.category}</span>
            </div>

            <div className="telemetry-body">
              <div className="telemetry-role">{currentDetails.role}</div>
              <div className="telemetry-meta">{currentDetails.meta}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
