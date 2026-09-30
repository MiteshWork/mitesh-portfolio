import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CTAButton({
  children,
  href = "#",
  variant = "primary",
  icon: Icon,
  className = "",
  magnetic = true,
  onClick,
  ...props
}) {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!magnetic || !buttonRef.current) return;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = (e.clientX - centerX) * 0.22;
    const distanceY = (e.clientY - centerY) * 0.22;
    setPosition({ x: distanceX, y: distanceY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      ref={buttonRef}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 220, damping: 18, mass: 0.2 }}
      className={`cta-btn cta-${variant} ${className}`}
      {...props}
    >
      <span className="cta-content">
        <span className="cta-text">{children}</span>
        {Icon && (
          <span className="cta-icon-wrap" aria-hidden="true">
            <Icon size={15} className="cta-icon" />
          </span>
        )}
      </span>
      <span className="cta-glow-overlay" aria-hidden="true" />
    </motion.a>
  );
}
