import React, { useState } from "react";
import { motion } from "framer-motion";
import { Database, FileText, ShieldCheck, Cpu, Terminal, ArrowRight, Activity, GitBranch } from "lucide-react";

const PIPELINE_STEPS = [
  {
    id: "policy",
    label: "POLICY",
    sub: "CREATION & INTAKE",
    icon: FileText,
    badge: "POLICY // ISSUE",
    detail: "Policy creation engine with dynamic parameter calculation, coverage tier binding, and validation.",
  },
  {
    id: "claims",
    label: "CLAIM",
    sub: "LIFECYCLE & INTAKE",
    icon: Activity,
    badge: "STATE // ADJUDICATE",
    detail: "Claims-side backend orchestration handling multi-party documents, evidence, and status transitions.",
  },
  {
    id: "validation",
    label: "VALIDATION",
    sub: "RULES & COMPLIANCE",
    icon: ShieldCheck,
    badge: "RULES // PASS",
    detail: "Automated business rule enforcement and integrity verification across insurance protocols.",
  },
  {
    id: "report",
    label: "REPORT",
    sub: "CUSTOM QUERY LOGIC",
    icon: Database,
    badge: "SQL // EXPORT",
    detail: "Engineered multi-table SQL queries joining policies, claims, and settlements for automated ledger reports.",
  },
];

export default function TravelInsuranceVisual({ isParentHovered = false }) {
  const [activeStep, setActiveStep] = useState("report");
  const [queryTab, setQueryTab] = useState("sql");

  return (
    <div className={`tech-visual-card travel-insurance-visual ${isParentHovered ? "parent-hovered" : ""}`}>
      {/* Blueprint Header */}
      <div className="visual-top-bar">
        <div className="top-bar-left">
          <span className="live-dot" />
          <span className="visual-title">PIPELINE // CLAIMS & POLICY ENGINE</span>
        </div>
        <div className="top-bar-right">
          <span className="visual-status-tag">POSTGRESQL + SYMFONY API</span>
        </div>
      </div>

      {/* Main Workflow Architecture Canvas */}
      <div className="workflow-diagram">
        {/* Pipeline Nodes Flow */}
        <div className="pipeline-nodes-row" role="tablist" aria-label="Insurance Pipeline Stages">
          {PIPELINE_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === step.id;

            return (
              <React.Fragment key={step.id}>
                <button
                  type="button"
                  className={`pipeline-node-btn ${isActive ? "active" : ""}`}
                  onClick={() => setActiveStep(step.id)}
                  onMouseEnter={() => setActiveStep(step.id)}
                  role="tab"
                  aria-selected={isActive}
                >
                  <div className="node-icon-box">
                    <Icon size={14} />
                    <span className="node-idx">0{idx + 1}</span>
                  </div>
                  <div className="node-text-wrap">
                    <span className="node-label">{step.label}</span>
                    <span className="node-badge">{step.badge}</span>
                  </div>
                  {isActive && (
                    <motion.div
                      className="node-active-indicator"
                      layoutId="activeInsuranceNode"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>

                {idx < PIPELINE_STEPS.length - 1 && (
                  <div className="pipeline-flow-connector" aria-hidden="true">
                    <div className="connector-line">
                      <span className={`connector-pulse pulse-${idx + 1}`} />
                    </div>
                    <ArrowRight size={10} className="connector-arrow" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Dynamic Detail Panel: Active Step Context */}
        <div className="active-step-banner">
          <div className="step-banner-icon">
            <Cpu size={13} />
          </div>
          <div className="step-banner-content">
            <span className="step-banner-title">
              STAGE 0{PIPELINE_STEPS.findIndex((s) => s.id === activeStep) + 1} //{" "}
              {PIPELINE_STEPS.find((s) => s.id === activeStep)?.label}
            </span>
            <p className="step-banner-desc">
              {PIPELINE_STEPS.find((s) => s.id === activeStep)?.detail}
            </p>
          </div>
        </div>

        {/* Deep Engineering Detail: Custom SQL Query & Reporting Layer */}
        <div className="sql-terminal-box">
          <div className="terminal-header">
            <div className="terminal-tab-group">
              <button
                type="button"
                className={`terminal-tab ${queryTab === "sql" ? "active" : ""}`}
                onClick={() => setQueryTab("sql")}
              >
                <Terminal size={12} />
                <span>custom_claim_report.sql</span>
              </button>
              <button
                type="button"
                className={`terminal-tab ${queryTab === "output" ? "active" : ""}`}
                onClick={() => setQueryTab("output")}
              >
                <FileText size={12} />
                <span>report_payload.json</span>
              </button>
            </div>
            <span className="query-perf-tag">QUERY ANALYSIS // RELATIONAL JOIN</span>
          </div>

          <div className="terminal-body">
            {queryTab === "sql" ? (
              <pre className="code-block font-mono">
                <code>
                  <span className="code-kw">SELECT</span>{" "}
                  <span className="code-field">c.claim_uuid</span>,{" "}
                  <span className="code-field">p.policy_number</span>,{" "}
                  <span className="code-fn">COUNT</span>(c.id){" "}
                  <span className="code-kw">AS</span> total_claims,{"\n"}
                  {"       "}<span className="code-fn">SUM</span>(c.settlement_amount){" "}
                  <span className="code-kw">AS</span> aggregate_payout,{"\n"}
                  {"       "}<span className="code-field">c.adjudication_status</span>{"\n"}
                  <span className="code-kw">FROM</span>{" "}
                  <span className="code-tbl">claims_ledger</span> c{"\n"}
                  <span className="code-kw">INNER JOIN</span>{" "}
                  <span className="code-tbl">insurance_policies</span> p{" "}
                  <span className="code-kw">ON</span> c.policy_id = p.id{"\n"}
                  <span className="code-kw">WHERE</span>{" "}
                  c.status = <span className="code-str">'PROCESSED'</span>{" "}
                  <span className="code-kw">AND</span> p.active ={" "}
                  <span className="code-val">true</span>{"\n"}
                  <span className="code-kw">GROUP BY</span>{" "}
                  c.claim_uuid, p.policy_number, c.adjudication_status{"\n"}
                  <span className="code-kw">ORDER BY</span> aggregate_payout{" "}
                  <span className="code-kw">DESC</span>;
                </code>
              </pre>
            ) : (
              <pre className="code-block font-mono">
                <code>
                  {"{\n"}
                  {"  "}<span className="code-key">"report_type"</span>:{" "}
                  <span className="code-str">"CLAIMS_ADJUDICATION_SUMMARY"</span>,{"\n"}
                  {"  "}<span className="code-key">"report_status"</span>:{" "}
                  <span className="code-str">"PROCESSED"</span>,{"\n"}
                  {"  "}<span className="code-key">"integrity_check"</span>:{" "}
                  <span className="code-str">"DATA_VALIDATED"</span>,{"\n"}
                  {"  "}<span className="code-key">"generated_via"</span>:{" "}
                  <span className="code-str">"Symfony API / Custom SQL"</span>,{"\n"}
                  {"  "}<span className="code-key">"export_format"</span>: [
                  <span className="code-str">"CSV"</span>,{" "}
                  <span className="code-str">"PDF_MATRIX"</span>,{" "}
                  <span className="code-str">"JSON_FEED"</span>]{"\n"}
                  {"}"}
                </code>
              </pre>
            )}
          </div>
        </div>
      </div>

      {/* Visual Bottom Telemetry Bar */}
      <div className="visual-footer-bar">
        <div className="telemetry-item">
          <GitBranch size={11} className="telemetry-icon" />
          <span>SCHEMA // CLAIMS & POLICY NORMALIZATION</span>
        </div>
        <div className="telemetry-item">
          <span className="telemetry-stat">SQL EXECUTION // VERIFIED</span>
        </div>
      </div>
    </div>
  );
}
