import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Server, Database, Layers, ArrowDown, Activity, Box, RefreshCw, Cpu, Code2 } from "lucide-react";

const PIPELINE_LANES = [
  {
    id: "products",
    title: "PRODUCT ENTITIES",
    sub: "PARENT CATALOG",
    badge: "MUTATIONS",
    desc: "Creation & bulk updates of parent catalog items, handles, tags and collections.",
    records: "12,500 Products",
  },
  {
    id: "variants",
    title: "VARIANTS & SKUs",
    sub: "OPTION COMBINATIONS",
    badge: "PARALLEL",
    desc: "Multi-variant matrix processing across sizes, colors, barcodes and SKU mappings.",
    records: "37,500 Variants",
  },
  {
    id: "inventory",
    title: "PRICING & INVENTORY",
    sub: "STOCK LEVELS & TIERS",
    badge: "ATOMIC",
    desc: "Delta updates for multi-tier pricing structures, cost per item, and inventory buffers.",
    records: "Real-time Batches",
  },
];

export default function ShopifyBulkVisual({ isParentHovered = false }) {
  const [activeLane, setActiveLane] = useState("variants");
  const [activeView, setActiveView] = useState("pipeline");

  return (
    <div className={`tech-visual-card shopify-bulk-visual ${isParentHovered ? "parent-hovered" : ""}`}>
      {/* Blueprint Header */}
      <div className="visual-top-bar">
        <div className="top-bar-left">
          <span className="live-dot" />
          <span className="visual-title">SHOPIFY_BULK_ENGINE.GRAPHQL</span>
          <span className="visual-badge-mono scale-badge">~50K RECORD SCALE</span>
        </div>
        <div className="top-bar-right">
          <span className="visual-status-tag">GRAPHQL ADMIN API + NODE.JS</span>
        </div>
      </div>

      {/* Main Bulk Pipeline Visual Stage */}
      <div className="shopify-visual-stage">
        {/* Step 1: Ingestion & API Gateway */}
        <div className="bulk-ingress-row">
          <div className="ingress-node">
            <div className="ingress-icon">
              <ShoppingCart size={13} />
            </div>
            <div className="ingress-info">
              <span className="ingress-title">SHOPIFY ADMIN</span>
              <span className="ingress-sub">CATALOG SOURCE</span>
            </div>
          </div>

          <div className="ingress-connector">
            <span className="ingress-pulse" />
            <span className="connector-spec font-mono">GRAPHQL QUERY / MUTATION</span>
          </div>

          <div className="ingress-node api-node">
            <div className="ingress-icon">
              <Server size={13} />
            </div>
            <div className="ingress-info">
              <span className="ingress-title">GRAPHQL ADMIN API</span>
              <span className="ingress-sub">BULK MUTATION ENDPOINT</span>
            </div>
          </div>
        </div>

        {/* Step 2: Parallel Batch Execution Lanes */}
        <div className="bulk-engine-container">
          <div className="bulk-engine-header">
            <div className="engine-title-wrap">
              <Cpu size={12} className="engine-icon" />
              <span className="engine-title">BULK PROCESSING ENGINE</span>
            </div>
            <div className="engine-scale-indicator font-mono">
              <span>DATASET SCOPE: </span>
              <strong className="scale-highlight">~50,000 RECORDS</strong>
            </div>
          </div>

          {/* Lanes */}
          <div className="bulk-lanes-grid" role="tablist">
            {PIPELINE_LANES.map((lane) => {
              const isSelected = activeLane === lane.id;

              return (
                <div
                  key={lane.id}
                  className={`bulk-lane-card ${isSelected ? "selected" : ""}`}
                  onClick={() => setActiveLane(lane.id)}
                  onMouseEnter={() => setActiveLane(lane.id)}
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveLane(lane.id);
                    }
                  }}
                >
                  <div className="lane-top">
                    <span className="lane-badge font-mono">{lane.badge}</span>
                    <span className="lane-records font-mono">{lane.records}</span>
                  </div>

                  <h4 className="lane-title">{lane.title}</h4>
                  <span className="lane-sub font-mono">{lane.sub}</span>

                  <p className="lane-desc">{lane.desc}</p>

                  {/* Processing Progress Simulator Bar */}
                  <div className="lane-batch-bar" aria-hidden="true">
                    <div className={`lane-batch-progress ${lane.id}-progress`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 3: Database & Indexing Optimization Layer */}
        <div className="bulk-storage-row">
          <div className="storage-status-card">
            <div className="storage-icon-box">
              <Database size={14} />
            </div>
            <div className="storage-info">
              <div className="storage-header">
                <span className="storage-title">DATABASE INDEXING & SCRIPTS</span>
                <span className="storage-badge font-mono">OPTIMIZED</span>
              </div>
              <p className="storage-desc">
                Operations optimized via database indexing, structured batching, and Node.js automation scripts.
              </p>
            </div>
          </div>

          <div className="storage-metrics-box font-mono">
            <div className="storage-metric-line">
              <span className="stat-label">INGESTION MODE:</span>
              <span className="stat-value">BULK MUTATIONS</span>
            </div>
            <div className="storage-metric-line">
              <span className="stat-label">DATASET SCALE:</span>
              <span className="stat-value highlight">~50,000 RECORDS</span>
            </div>
            <div className="storage-metric-line">
              <span className="stat-label">OPTIMIZATION:</span>
              <span className="stat-value">INDEXED QUERIES & SCRIPTS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Blueprint Footer */}
      <div className="visual-footer-bar">
        <div className="telemetry-item">
          <Activity size={11} className="telemetry-icon" />
          <span>GRAPHQL DISPATCH // MUTATIONS PROCESSED</span>
        </div>
        <div className="telemetry-item">
          <span className="telemetry-stat">BULK OPERATIONS ENGINE // ACTIVE</span>
        </div>
      </div>
    </div>
  );
}
