import React, { useState } from "react";
import { motion } from "framer-motion";
import { Monitor, Smartphone, ShieldCheck, Key, Cpu, Database, Network, Activity, Layers } from "lucide-react";

const ERP_TIERS = [
  {
    id: "clients",
    tier: "ENTRY",
    label: "WEB & MOBILE CONSUMERS",
    sublabel: "NEXT.JS DASHBOARDS & MOBILE CLIENTS",
    icon: Monitor,
    secondaryIcon: Smartphone,
    status: "DUAL ENTRYPOINT",
    detail: "Responsive Next.js enterprise portals paired with dedicated RESTful API contracts tailored for mobile devices.",
    tags: ["Next.js SSR", "Mobile APIs", "Centralized UX"],
  },
  {
    id: "auth",
    tier: "GATEWAY",
    label: "REST APIs & RBAC AUTH",
    sublabel: "ROLE POLICIES & AUTHENTICATION",
    icon: Key,
    secondaryIcon: ShieldCheck,
    status: "SECURITY // ACTIVE",
    detail: "Strict Role-Based Access Control (RBAC) governing multi-department user permissions, session security, and mobile/web endpoints.",
    tags: ["RBAC Matrix", "Auth Guard", "Session State"],
  },
  {
    id: "services",
    tier: "CORE",
    label: "APPLICATION CORE SERVICES",
    sublabel: "MODULE WORKFLOWS & REPORTING",
    icon: Cpu,
    status: "PROCESS // DISPATCHED",
    detail: "Centralized Node.js domain services executing core business operations, ERP modules, and aggregated dashboard analytics.",
    tags: ["Node.js Services", "Business Workflows", "Dashboards"],
  },
  {
    id: "database",
    tier: "STORAGE",
    label: "POSTGRESQL PERSISTENCE",
    sublabel: "RELATIONAL DATA ARCHITECTURE",
    icon: Database,
    status: "INDEXED // RELATIONAL",
    detail: "Normalized PostgreSQL database maintaining relational integrity, audited transaction logs, and structured business reporting.",
    tags: ["PostgreSQL", "Normalized Schemas", "Audit Logs"],
  },
];

export default function ERPSystemVisual({ isParentHovered = false }) {
  const [selectedTier, setSelectedTier] = useState("auth");

  return (
    <div className={`tech-visual-card erp-system-visual ${isParentHovered ? "parent-hovered" : ""}`}>
      {/* Blueprint Header matching SystemArchitecture visual language */}
      <div className="visual-top-bar">
        <div className="top-bar-left">
          <span className="live-dot" />
          <span className="visual-title">ERP_SYSTEM_TOPOLOGY.V2</span>
          <span className="visual-badge-mono">RBAC: ENFORCED</span>
        </div>
        <div className="top-bar-right">
          <Activity size={12} className="visual-activity-icon" />
          <span className="visual-status-tag">NODE.JS + NEXT.JS + POSTGRESQL</span>
        </div>
      </div>

      {/* Main Diagram Body */}
      <div className="erp-diagram-body">
        {/* Visual Bus Line Column */}
        <div className="erp-bus-column" aria-hidden="true">
          <svg
            className="erp-bus-svg"
            viewBox="0 0 32 380"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Trunk Line */}
            <line
              x1="16"
              y1="16"
              x2="16"
              y2="364"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            {/* Active Glow Path */}
            <line
              x1="16"
              y1="16"
              x2="16"
              y2="364"
              stroke="url(#erpGlowGrad)"
              strokeWidth="2"
              className="bus-energy-flow"
            />
            {/* Bus Junctions */}
            <circle cx="16" cy="48" r="3.5" fill="#818cf8" className="bus-junction" />
            <circle cx="16" cy="144" r="3.5" fill="#6366f1" className="bus-junction" />
            <circle cx="16" cy="240" r="3.5" fill="#818cf8" className="bus-junction" />
            <circle cx="16" cy="336" r="3.5" fill="#6366f1" className="bus-junction" />

            <defs>
              <linearGradient id="erpGlowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#818cf8" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#6366f1" stopOpacity="1" />
                <stop offset="100%" stopColor="#818cf8" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Tier Cards Stack */}
        <div className="erp-tiers-stack">
          {ERP_TIERS.map((tier) => {
            const Icon = tier.icon;
            const SecIcon = tier.secondaryIcon;
            const isSelected = selectedTier === tier.id;

            return (
              <div
                key={tier.id}
                className={`erp-tier-item ${isSelected ? "selected" : ""}`}
                onClick={() => setSelectedTier(tier.id)}
                onMouseEnter={() => setSelectedTier(tier.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedTier(tier.id);
                  }
                }}
              >
                <div className="erp-tier-header">
                  <div className="erp-tier-tag-wrap">
                    <span className="erp-tier-label">{tier.tier}</span>
                    <span className="erp-tier-sep">/</span>
                    <span className="erp-tier-status">{tier.status}</span>
                  </div>
                  {tier.id === "clients" ? (
                    <div className="client-dual-indicators">
                      <span className="client-chip"><Monitor size={10} /> WEB</span>
                      <span className="client-chip"><Smartphone size={10} /> MOBILE</span>
                    </div>
                  ) : (
                    <div className="tier-indicator-dot" />
                  )}
                </div>

                <div className="erp-tier-main">
                  <div className="erp-tier-icon-wrap">
                    <Icon size={15} />
                    {SecIcon && <SecIcon size={13} className="sec-icon" />}
                  </div>
                  <div className="erp-tier-info">
                    <h4 className="erp-tier-title">{tier.label}</h4>
                    <span className="erp-tier-sub">{tier.sublabel}</span>
                  </div>
                </div>

                <p className="erp-tier-detail">{tier.detail}</p>

                <div className="erp-tag-strip">
                  {tier.tags.map((tag) => (
                    <span key={tag} className="erp-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {isSelected && (
                  <motion.div
                    className="erp-selection-glow"
                    layoutId="erpTierGlow"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Blueprint Footer */}
      <div className="visual-footer-bar">
        <div className="telemetry-item">
          <ShieldCheck size={11} className="telemetry-icon" />
          <span>RBAC GATEWAY // PERMISSIONS VERIFIED</span>
        </div>
        <div className="telemetry-item">
          <span className="telemetry-stat">REST APIs // CONTRACT SYNCHRONIZED</span>
        </div>
      </div>
    </div>
  );
}
