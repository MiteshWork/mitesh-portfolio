import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const NODES = [
  {
    id: "user",
    x: 50,
    y: 150,
    label: "USER",
    sublabel: "CLIENT BRIEF / ORIGIN",
    description: "Specification, requirements & business objectives",
    code: "REQ_INBOUND",
  },
  {
    id: "request",
    x: 145,
    y: 75,
    label: "REQUEST",
    sublabel: "DOMAIN MODELING",
    description: "System design, schema architecture & workflows",
    code: "ARCH_DESIGN",
  },
  {
    id: "engineering",
    x: 250,
    y: 195,
    label: "ENGINEERING",
    sublabel: "FULL-STACK BUILD",
    description: "Laravel, PHP, Node.js & React implementation",
    code: "CORE_EXEC",
  },
  {
    id: "system",
    x: 355,
    y: 90,
    label: "SYSTEM",
    sublabel: "APIs & ARCHITECTURE",
    description: "Database architecture, APIs & backend workflows",
    code: "SYS_ARCH",
  },
  {
    id: "product",
    x: 450,
    y: 150,
    label: "PRODUCT",
    sublabel: "PRODUCTION DEPLOYMENT",
    description: "Resilient, scalable software ready for users",
    code: "PROD_READY",
  },
];

// SVG path string connecting the nodes with smooth cubic beziers
const SIGNAL_PATH = "M 50 150 C 90 150, 110 75, 145 75 C 185 75, 210 195, 250 195 C 290 195, 320 90, 355 90 C 390 90, 410 150, 450 150";

export default function ContactSignal() {
  const [hoveredNode, setHoveredNode] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const activeNodeData = hoveredNode
    ? NODES.find((n) => n.id === hoveredNode)
    : null;

  return (
    <div className="contact-signal-visual" aria-label="Interactive System Signal Visualization">
      {/* Visual Header */}
      <div className="signal-visual-header">
        <div className="signal-header-left">
          <span className="signal-live-beacon" aria-hidden="true" />
          <span className="signal-status-tag font-mono">CONDUIT_SIGNAL: ACTIVE</span>
        </div>
        <div className="signal-header-right font-mono">
          <span>PIPELINE_FLOW</span>
        </div>
      </div>

      {/* Interactive SVG Stage */}
      <div className="signal-svg-container">
        <svg
          viewBox="0 0 500 270"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="signal-svg"
          aria-hidden="true"
        >
          <defs>
            {/* Gradient along the primary path */}
            <linearGradient id="signalPathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#818cf8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#a5b4fc" stopOpacity="0.9" />
            </linearGradient>

            {/* Glowing filter for nodes and pulse */}
            <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Background grid pattern */}
            <pattern id="signalGrid" width="25" height="25" patternUnits="userSpaceOnUse">
              <path
                d="M 25 0 L 0 0 0 25"
                fill="none"
                stroke="rgba(255, 255, 255, 0.03)"
                strokeWidth="0.8"
              />
            </pattern>
          </defs>

          {/* Grid Background */}
          <rect width="100%" height="100%" fill="url(#signalGrid)" />

          {/* Subtle Horizontal Reference Baselines */}
          <line
            x1="30"
            y1="150"
            x2="470"
            y2="150"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeDasharray="3 4"
            strokeWidth="1"
          />
          <line
            x1="30"
            y1="75"
            x2="470"
            y2="75"
            stroke="rgba(255, 255, 255, 0.03)"
            strokeDasharray="2 4"
            strokeWidth="0.8"
          />
          <line
            x1="30"
            y1="195"
            x2="470"
            y2="195"
            stroke="rgba(255, 255, 255, 0.03)"
            strokeDasharray="2 4"
            strokeWidth="0.8"
          />

          {/* Base Inactive Path */}
          <path
            d={SIGNAL_PATH}
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Active Glowing Conduit Path */}
          <path
            d={SIGNAL_PATH}
            stroke="url(#signalPathGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            className="signal-glow-path"
          />

          {/* Ambient Travelling Signal Pulse */}
          {!shouldReduceMotion && (
            <>
              {/* Primary Ambient Signal Pulse */}
              <circle r="3" fill="#ffffff" opacity="0.85" filter="url(#nodeGlow)">
                <animateMotion
                  path={SIGNAL_PATH}
                  dur="6.5s"
                  repeatCount="indefinite"
                  rotate="auto"
                />
              </circle>

              {/* Secondary Trailing Echo Pulse */}
              <circle r="2" fill="#818cf8" opacity="0.4">
                <animateMotion
                  path={SIGNAL_PATH}
                  dur="6.5s"
                  begin="0.5s"
                  repeatCount="indefinite"
                  rotate="auto"
                />
              </circle>
            </>
          )}

          {/* Pipeline Nodes */}
          {NODES.map((node, index) => {
            const isHovered = hoveredNode === node.id;
            const isDimmed = hoveredNode !== null && !isHovered;

            return (
              <g
                key={node.id}
                className="signal-node-group"
                style={{
                  opacity: isDimmed ? 0.4 : 1,
                  transition: "opacity 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                tabIndex={0}
                role="button"
                aria-label={`${node.label}: ${node.sublabel}`}
                onFocus={() => setHoveredNode(node.id)}
                onBlur={() => setHoveredNode(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setHoveredNode(node.id);
                  }
                }}
              >
                {/* Outer Ring on Hover */}
                {isHovered && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="16"
                    fill="none"
                    stroke="#818cf8"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                    className="node-orbit-spin"
                  />
                )}

                {/* Node Outer Halo */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isHovered ? 11 : 8}
                  fill={isHovered ? "rgba(99, 102, 241, 0.3)" : "rgba(13, 15, 23, 0.9)"}
                  stroke={isHovered ? "#818cf8" : "rgba(255, 255, 255, 0.25)"}
                  strokeWidth={isHovered ? 1.5 : 1}
                  style={{ transition: "all 0.25s ease" }}
                />

                {/* Node Center Core */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isHovered ? 4.5 : 3}
                  fill={isHovered ? "#ffffff" : "#818cf8"}
                  filter={isHovered ? "url(#nodeGlow)" : undefined}
                  style={{ transition: "all 0.25s ease" }}
                />

                {/* Node Primary Label */}
                <text
                  x={node.x}
                  y={node.y > 140 ? node.y + 26 : node.y - 18}
                  textAnchor="middle"
                  fill={isHovered ? "#f8fafc" : "#94a3b8"}
                  fontSize={isHovered ? "11" : "10"}
                  fontFamily="'JetBrains Mono', monospace"
                  fontWeight={isHovered ? "600" : "500"}
                  letterSpacing="0.08em"
                  style={{ transition: "all 0.25s ease" }}
                >
                  {node.label}
                </text>

                {/* Node Sublabel / Step Number */}
                <text
                  x={node.x}
                  y={node.y > 140 ? node.y + 38 : node.y - 30}
                  textAnchor="middle"
                  fill="rgba(148, 163, 184, 0.55)"
                  fontSize="7.5"
                  fontFamily="'JetBrains Mono', monospace"
                  letterSpacing="0.1em"
                >
                  0{index + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Dynamic Technical Context Bar (Reveals active node specification) */}
      <div className="signal-detail-bar font-mono">
        <div className="detail-step-indicator">
          <span className="step-accent-key">
            {activeNodeData ? `[${activeNodeData.code}]` : "[PIPELINE_ACTIVE]"}
          </span>
          <span className="step-title">
            {activeNodeData
              ? `${activeNodeData.label} — ${activeNodeData.sublabel}`
              : "IDEA → ENGINEERING → PRODUCT"}
          </span>
        </div>
        <p className="detail-description">
          {activeNodeData
            ? activeNodeData.description
            : "Hover nodes to inspect software translation lifecycle from concept to scale."}
        </p>
      </div>
    </div>
  );
}
