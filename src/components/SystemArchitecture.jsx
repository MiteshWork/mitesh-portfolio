import React, { useState } from "react";
import { motion } from "framer-motion";
import { Monitor, Cpu, Database, Network, ShieldCheck, Activity } from "lucide-react";

const ARCH_LAYERS = [
  {
    id: "client",
    tier: "TIER 01",
    label: "CLIENT",
    sublabel: "INTERFACE & REACTIVE STATE",
    icon: Monitor,
    protocol: "HTTPS / WSS",
    metrics: "DOM // 60FPS",
    desc: "Single-page responsive interfaces, component state hydration, and fluid client-side interactions.",
    tags: ["React", "Dynamic State", "Event Pipeline"],
  },
  {
    id: "api",
    tier: "TIER 02",
    label: "API GATEWAY",
    sublabel: "ROUTING, AUTH & CONTRACTS",
    icon: Network,
    protocol: "REST / JSON",
    metrics: "CONTRACT // REST API",
    desc: "Structured RESTful APIs, token/session authentication, request validation, and endpoint routing.",
    tags: ["REST Endpoints", "Auth Guard", "Middleware"],
  },
  {
    id: "application",
    tier: "TIER 03",
    label: "APPLICATION CORE",
    sublabel: "BUSINESS LOGIC & SERVICES",
    icon: Cpu,
    protocol: "SERVICE BUS",
    metrics: "PROCESS // ACTIVE",
    desc: "Scalable MVC architecture, domain service logic, asynchronous workflows, and high-reliability business operations.",
    tags: ["Laravel Engine", "Node.js Services", "Business Logic"],
  },
  {
    id: "database",
    tier: "TIER 04",
    label: "PERSISTENCE LAYER",
    sublabel: "RELATIONAL & DOCUMENT DATA",
    icon: Database,
    protocol: "PERSISTENCE / STORAGE",
    metrics: "QUERIES // OPTIMIZED",
    desc: "Normalized database schemas, relational integrity, indexed queries, and multi-model document storage.",
    tags: ["PostgreSQL", "MySQL", "MongoDB"],
  },
];

export default function SystemArchitecture() {
  const [activeLayer, setActiveLayer] = useState("application");

  return (
    <div className="sys-blueprint">
      {/* Blueprint Header Ticker */}
      <div className="blueprint-header">
        <div className="blueprint-header-left">
          <span className="blueprint-dot" />
          <span className="blueprint-title">SYSTEM_ARCHITECTURE.SVG</span>
          <span className="blueprint-badge">RESTRAINT: HIGH</span>
        </div>
        <div className="blueprint-header-right">
          <Activity size={12} className="blueprint-activity-icon" />
          <span className="blueprint-stat">BUS // SYNCED</span>
        </div>
      </div>

      {/* Blueprint Visual Stack */}
      <div className="blueprint-body">
        {/* Left SVG Connection Bus */}
        <div className="blueprint-bus-column" aria-hidden="true">
          <svg
            className="blueprint-bus-svg"
            viewBox="0 0 40 420"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Background bus trunk */}
            <path
              d="M 20 20 L 20 400"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            {/* Animated active energy flow */}
            <path
              d="M 20 20 L 20 400"
              stroke="url(#blueprintGlowGrad)"
              strokeWidth="2"
              className="bus-energy-flow"
            />
            {/* Node junctions */}
            <circle cx="20" cy="50" r="4" fill="#6366f1" className="bus-junction" />
            <circle cx="20" cy="150" r="4" fill="#818cf8" className="bus-junction" />
            <circle cx="20" cy="250" r="4" fill="#6366f1" className="bus-junction" />
            <circle cx="20" cy="350" r="4" fill="#818cf8" className="bus-junction" />

            <defs>
              <linearGradient id="blueprintGlowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#818cf8" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#6366f1" stopOpacity="1" />
                <stop offset="100%" stopColor="#818cf8" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Layer Blocks */}
        <div className="blueprint-layers">
          {ARCH_LAYERS.map((layer) => {
            const Icon = layer.icon;
            const isSelected = activeLayer === layer.id;

            return (
              <motion.div
                key={layer.id}
                className={`blueprint-layer-card ${isSelected ? "active" : ""}`}
                onMouseEnter={() => setActiveLayer(layer.id)}
                onClick={() => setActiveLayer(layer.id)}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveLayer(layer.id);
                  }
                }}
              >
                {/* Top layer rail */}
                <div className="layer-top-rail">
                  <div className="layer-tier-tag">
                    <span className="layer-tier-idx">{layer.tier}</span>
                    <span className="layer-protocol">{layer.protocol}</span>
                  </div>
                  <div className="layer-metric-tag">{layer.metrics}</div>
                </div>

                {/* Layer Main info */}
                <div className="layer-main-info">
                  <div className="layer-icon-wrapper">
                    <Icon size={16} className="layer-icon" />
                  </div>
                  <div className="layer-headings">
                    <h3 className="layer-title">{layer.label}</h3>
                    <span className="layer-sub">{layer.sublabel}</span>
                  </div>
                </div>

                {/* Layer Description & Tags */}
                <p className="layer-desc">{layer.desc}</p>

                <div className="layer-tag-list">
                  {layer.tags.map((tag) => (
                    <span key={tag} className="layer-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Subtle Layer Accent Line */}
                <div className="layer-accent-line" aria-hidden="true" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Blueprint Footer / Technical Legend */}
      <div className="blueprint-footer">
        <div className="blueprint-legend-item">
          <ShieldCheck size={13} className="legend-icon" />
          <span>PRODUCTION-READY ARCHITECTURE</span>
        </div>
        <div className="blueprint-legend-item">
          <span className="legend-code">STATUS // OPTIMIZED PIPELINE</span>
        </div>
      </div>
    </div>
  );
}
