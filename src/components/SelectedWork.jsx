import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import ProfessionalProject from "./ProfessionalProject";
import TravelInsuranceVisual from "./TravelInsuranceVisual";
import ERPSystemVisual from "./ERPSystemVisual";
import ShopifyBulkVisual from "./ShopifyBulkVisual";

const PROJECTS_DATA = [
  {
    number: "01",
    title: "TRAVEL INSURANCE PLATFORM",
    category: "PROFESSIONAL WORK / INSURANCE",
    confidentiality: "CONFIDENTIAL / PROFESSIONAL WORK",
    role: "FULL-STACK DEVELOPMENT",
    stack: "LARAVEL / PHP / POSTGRESQL / SYMFONY / NODE.JS",
    focus: "CUSTOM QUERY ENGINEERING / REPORT GENERATION / CLAIMS / POLICY",
    description:
      "A professional travel insurance platform where I contributed across policy creation, claims workflows, reporting and frontend development, with a strong focus on complex SQL-driven reporting.",
    contributions: [
      "Worked primarily on the claims-side backend and lifecycle processing",
      "Developed frontend interfaces and responsive user workflows",
      "Implemented policy creation and parameter validation functionality",
      "Built claims adjudication functionality and state tracking",
      "Engineered custom SQL queries for complex database report generation",
      "Developed automated reports derived from multi-table relational queries",
      "Worked on Symfony APIs, including schema migrations and API evolutions",
    ],
    visual: TravelInsuranceVisual,
  },
  {
    number: "02",
    title: "ERP SYSTEM",
    category: "PROFESSIONAL WORK / ENTERPRISE SOFTWARE",
    confidentiality: "CONFIDENTIAL / PROFESSIONAL WORK",
    role: "FULL-STACK DEVELOPMENT",
    stack: "NODE.JS / NEXT.JS / POSTGRESQL / REST APIs",
    focus: "AUTHENTICATION / RBAC / DASHBOARDS / WEB & MOBILE APIs",
    description:
      "An enterprise ERP system built around centralized business workflows, reporting and role-based access, with web and mobile-facing APIs.",
    contributions: [
      "Contributed full-stack functionality across core enterprise ERP modules",
      "Developed scalable backend services and domain logic using Node.js",
      "Engineered responsive web applications and interfaces using Next.js",
      "Built dedicated RESTful APIs designed for mobile client applications",
      "Implemented secure authentication and session management protocols",
      "Implemented granular Role-Based Access Control (RBAC) across departments",
      "Engineered business dashboards and operational reporting views",
    ],
    visual: ERPSystemVisual,
  },
  {
    number: "03",
    title: ["SHOPIFY", "OPERATIONS ENGINE"],
    category: "PROFESSIONAL WORK / E-COMMERCE",
    confidentiality: "CONFIDENTIAL / PROFESSIONAL WORK",
    role: "BACKEND / AUTOMATION / OPERATIONS",
    stack: "SHOPIFY / GRAPHQL ADMIN API / NODE.JS / POSTGRESQL",
    focus: "BULK OPERATIONS / PRODUCT & VARIANT MGMT / INVENTORY / DATA PROCESSING",
    description:
      "Backend automation and Shopify administration tooling for large-scale product operations, including products, variants, pricing, inventory and bulk data workflows.",
    contributions: [
      "Managed Shopify admin-side operations across product catalogs and inventories",
      "Built administrative operations for products, variants, and pricing structures",
      "Developed automated bulk import and export pipelines using Shopify GraphQL Admin API",
      "Authored bulk-operation automation scripts handling datasets of approximately 50,000 records",
      "Optimized processing throughput using targeted database indexing and code performance patterns",
    ],
    visual: ShopifyBulkVisual,
  },
];

export default function SelectedWork() {
  return (
    <section id="projects" className="selected-work-section" aria-label="Selected Professional Work">
      <div className="selected-work-container">
        {/* Section Header */}
        <motion.div
          className="selected-work-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-eyebrow">
            <span className="eyebrow-index">04</span>
            <span className="eyebrow-sep">/</span>
            <span className="eyebrow-label">SELECTED WORK</span>
          </div>

          <h2 className="selected-work-headline">
            <span className="headline-block">SELECTED</span>
            <span className="headline-block">PROFESSIONAL</span>
            <span className="headline-block headline-gradient">WORK.</span>
          </h2>

          <div className="selected-work-sub-wrap">
            <p className="selected-work-subheading">
              Production systems, platforms and engineering work I've contributed to across different
              technology stacks.
            </p>
            <p className="selected-work-confidential-note font-mono">
              Systems and platforms I've contributed to professionally. Client and company names are
              kept confidential.
            </p>
          </div>
        </motion.div>

        {/* Project Showcase List (Vertical Editorial Stack) */}
        <div className="projects-showcase-list">
          {PROJECTS_DATA.map((project, index) => (
            <ProfessionalProject
              key={project.number}
              number={project.number}
              title={project.title}
              category={project.category}
              confidentiality={project.confidentiality}
              role={project.role}
              stack={project.stack}
              focus={project.focus}
              description={project.description}
              contributions={project.contributions}
              visual={project.visual}
              isLast={index === PROJECTS_DATA.length - 1}
            />
          ))}
        </div>

        {/* Next Section Transition Marker */}
        <motion.div
          className="section-transition-marker"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <div className="transition-track-line" />
          <div className="transition-content">
            <span className="transition-tag font-mono">MORE</span>
            <span className="transition-title font-display">ENGINEERING</span>
            <div className="transition-arrow-wrap">
              <ArrowDown size={16} className="transition-arrow" />
            </div>
            <span className="transition-destination font-mono">EXPERIENCE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
