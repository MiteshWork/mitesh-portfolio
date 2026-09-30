import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Terminal, Layers, Database, Globe, Network, Server, ArrowUpRight } from "lucide-react";

// Architectural nodes in the technical environment
const NODES = [
  {
    id: "react",
    label: "REACT",
    tier: "FRONTEND",
    type: "primary",
    coords: { x: 50, y: 16 },
    connections: ["laravel", "nodejs", "web"],
    scope: "Interface Engineering & Single-Page Workflows",
  },
  {
    id: "php",
    label: "PHP",
    tier: "CORE RUNTIME",
    type: "primary",
    coords: { x: 18, y: 44 },
    connections: ["laravel", "wordpress", "symfony", "web"],
    scope: "Foundational Server-Side Processing & Engine Core",
  },
  {
    id: "laravel",
    label: "LARAVEL",
    tier: "APPLICATION ENGINE",
    type: "primary",
    coords: { x: 50, y: 44 },
    connections: ["php", "nodejs", "react", "postgresql", "api"],
    scope: "Enterprise Routing, ORM, Policies & Domain Logic",
  },
  {
    id: "nodejs",
    label: "NODE.JS",
    tier: "ASYNC SERVICE",
    type: "primary",
    coords: { x: 82, y: 44 },
    connections: ["laravel", "react", "postgresql", "operations", "api"],
    scope: "Asynchronous Services, Pipelines & REST/GraphQL APIs",
  },
  {
    id: "postgresql",
    label: "POSTGRESQL",
    tier: "DATA LAYER",
    type: "core",
    coords: { x: 50, y: 72 },
    connections: ["laravel", "nodejs", "systems", "database"],
    scope: "Relational Schemas, Complex Queries & Data Integrity",
  },
  {
    id: "systems",
    label: "SYSTEMS",
    tier: "RUNTIME",
    type: "core",
    coords: { x: 50, y: 92 },
    connections: ["postgresql", "operations"],
    scope: "Production Workflows, Application Execution & Full-Stack Deployment",
  },
  {
    id: "wordpress",
    label: "WORDPRESS",
    tier: "CMS ECOSYSTEM",
    type: "secondary",
    coords: { x: 18, y: 72 },
    connections: ["php", "web"],
    scope: "Content Architecture, Custom Themes & Hooks Lifecycle",
  },
  {
    id: "symfony",
    label: "SYMFONY",
    tier: "API FRAMEWORK",
    type: "secondary",
    coords: { x: 82, y: 72 },
    connections: ["php", "laravel", "api"],
    scope: "Robust Components, REST Endpoints & Serialized APIs",
  },
];

// Structural Planes / Buses
const PLANES = [
  { id: "web", label: "WEB", x: 18, y: 8, icon: Globe },
  { id: "frontend", label: "FRONTEND", x: 50, y: 6, icon: Layers },
  { id: "api", label: "API", x: 82, y: 8, icon: Network },
  { id: "database", label: "DATABASE", x: 18, y: 94, icon: Database },
  { id: "operations", label: "OPERATIONS", x: 82, y: 94, icon: Server },
];

// Explicit Line Segments between nodes (x1, y1, x2, y2, source, target)
const CONNECTOR_EDGES = [
  // Vertical spine
  { from: "react", to: "laravel", x1: 50, y1: 22, x2: 50, y2: 38 },
  { from: "laravel", to: "postgresql", x1: 50, y1: 50, x2: 50, y2: 66 },
  { from: "postgresql", to: "systems", x1: 50, y1: 78, x2: 50, y2: 86 },

  // Horizontal core bus
  { from: "php", to: "laravel", x1: 28, y1: 44, x2: 40, y2: 44 },
  { from: "laravel", to: "nodejs", x1: 60, y1: 44, x2: 72, y2: 44 },

  // Secondary satellites
  { from: "php", to: "wordpress", x1: 18, y1: 50, x2: 18, y2: 66 },
  { from: "nodejs", to: "symfony", x1: 82, y1: 50, x2: 82, y2: 66 },

  // Diagonal / Cross links
  { from: "wordpress", to: "postgresql", x1: 28, y1: 72, x2: 40, y2: 72, isDashed: true },
  { from: "postgresql", to: "symfony", x1: 60, y1: 72, x2: 72, y2: 72, isDashed: true },
  { from: "react", to: "php", x1: 42, y1: 20, x2: 24, y2: 38, isDashed: true },
  { from: "react", to: "nodejs", x1: 58, y1: 20, x2: 76, y2: 38, isDashed: true },
];

export default function TechnologyEnvironment() {
  const [activeNode, setActiveNode] = useState(null);

  // Check if an edge is connected to the currently hovered node
  const isEdgeHighlighted = (edge) => {
    if (!activeNode) return false;
    return edge.from === activeNode || edge.to === activeNode;
  };

  // Check if a node is connected to the currently hovered node
  const isNodeConnected = (nodeId) => {
    if (!activeNode) return true;
    if (nodeId === activeNode) return true;
    const active = NODES.find((n) => n.id === activeNode);
    return active ? active.connections.includes(nodeId) : false;
  };

  const activeNodeData = NODES.find((n) => n.id === activeNode);

  return (
    <div className="tech-environment-card" aria-label="Technical Environment Visualization">
      {/* Blueprint Header */}
      <div className="tech-env-header">
        <div className="tech-env-title-group">
          <div className="tech-env-indicator">
            <span className="tech-env-dot" />
            <span className="font-mono text-xs text-sapphire">RUNTIME TOPOLOGY</span>
          </div>
          <h3 className="tech-env-title font-display">TECHNICAL ENVIRONMENT</h3>
        </div>
        <div className="tech-env-meta font-mono">
          <span className="tech-env-coord">SYS // 2021—PRESENT</span>
        </div>
      </div>

      {/* Interactive Architecture Stage */}
      <div className="tech-env-stage-wrap">
        {/* Abstract Architectural Perimeter Markers */}
        <div className="plane-labels-bar top-planes">
          {PLANES.slice(0, 3).map((plane) => {
            const Icon = plane.icon;
            return (
              <div key={plane.id} className="arch-plane-pill font-mono">
                <Icon size={11} className="plane-icon" />
                <span>{plane.label}</span>
              </div>
            );
          })}
        </div>

        {/* SVG Wiring Canvas */}
        <div className="tech-env-canvas-container">
          <svg
            className="tech-env-svg-canvas"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="lineGradIdle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
                <stop offset="50%" stopColor="rgba(129,140,248,0.18)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
              </linearGradient>

              <linearGradient id="lineGradActive" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="50%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#a5b4fc" />
              </linearGradient>

              <filter id="glowSapphire" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Background Blueprint Grid Gridlines */}
            <line x1="18" y1="10" x2="18" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" strokeDasharray="1 3" />
            <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" strokeDasharray="1 3" />
            <line x1="82" y1="10" x2="82" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" strokeDasharray="1 3" />
            <line x1="10" y1="44" x2="90" y2="44" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" strokeDasharray="1 3" />
            <line x1="10" y1="72" x2="90" y2="72" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" strokeDasharray="1 3" />

            {/* Connected Wire Lines */}
            {CONNECTOR_EDGES.map((edge, idx) => {
              const highlighted = isEdgeHighlighted(edge);
              return (
                <g key={idx}>
                  <line
                    x1={edge.x1}
                    y1={edge.y1}
                    x2={edge.x2}
                    y2={edge.y2}
                    stroke={highlighted ? "url(#lineGradActive)" : "url(#lineGradIdle)"}
                    strokeWidth={highlighted ? "1.4" : "0.75"}
                    strokeDasharray={edge.isDashed ? "2 2" : "none"}
                    className={`env-wire-line ${highlighted ? "is-wire-lit" : ""}`}
                    filter={highlighted ? "url(#glowSapphire)" : "none"}
                  />
                  {/* Subtle pulsing energy dot on active lines */}
                  {highlighted && (
                    <circle
                      cx={(edge.x1 + edge.x2) / 2}
                      cy={(edge.y1 + edge.y2) / 2}
                      r="1.2"
                      fill="#818cf8"
                      className="wire-pulse-particle"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Node Elements Layer */}
          <div className="tech-nodes-overlay">
            {NODES.map((node) => {
              const isHovered = activeNode === node.id;
              const isConnected = isNodeConnected(node.id);
              const isFaded = activeNode && !isHovered && !isConnected;

              return (
                <motion.div
                  key={node.id}
                  className={`tech-node-badge ${isHovered ? "is-active" : ""} ${
                    isFaded ? "is-dimmed" : ""
                  } ${node.type === "secondary" ? "is-secondary" : ""}`}
                  style={{
                    left: `${node.coords.x}%`,
                    top: `${node.coords.y}%`,
                  }}
                  onMouseEnter={() => setActiveNode(node.id)}
                  onMouseLeave={() => setActiveNode(null)}
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  role="button"
                  tabIndex={0}
                  onFocus={() => setActiveNode(node.id)}
                  onBlur={() => setActiveNode(null)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveNode(activeNode === node.id ? null : node.id);
                    }
                  }}
                  aria-label={`${node.label} - ${node.tier}`}
                >
                  <div className="node-anchor-pin" />
                  <div className="node-content-box">
                    <span className="node-label font-mono">{node.label}</span>
                    <span className="node-tier font-mono">{node.tier}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Architectural Planes */}
        <div className="plane-labels-bar bottom-planes">
          {PLANES.slice(3, 5).map((plane) => {
            const Icon = plane.icon;
            return (
              <div key={plane.id} className="arch-plane-pill font-mono">
                <Icon size={11} className="plane-icon" />
                <span>{plane.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Inspection Footnote */}
      <div className="tech-env-footer">
        <div className="tech-env-scope-display">
          <Terminal size={12} className="scope-icon text-sapphire" />
          <span className="scope-text font-mono">
            {activeNodeData ? (
              <>
                <strong className="text-white">{activeNodeData.label}</strong>: {activeNodeData.scope}
              </>
            ) : (
              "Hover over architecture nodes to inspect connectivity across runtime layers."
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
