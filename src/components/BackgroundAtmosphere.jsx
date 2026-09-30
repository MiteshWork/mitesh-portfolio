import React from "react";

export default function BackgroundAtmosphere() {
  return (
    <div className="bg-atmosphere" aria-hidden="true">
      {/* Precision micro-grid overlay */}
      <div className="bg-grid-layer" />

      {/* Atmospheric depth lighting nodes */}
      <div className="bg-glow bg-glow-primary" />
      <div className="bg-glow bg-glow-secondary" />
      <div className="bg-glow bg-glow-tertiary" />

      {/* Subtle vignette layer */}
      <div className="bg-vignette" />
    </div>
  );
}
