import React from "react";
import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      className="scroll-indicator"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.1, ease: "easeOut" }}
    >
      <div className="scroll-line-track">
        <div className="scroll-line-thumb" />
      </div>
      <span className="scroll-label">SCROLL TO EXPLORE</span>
    </motion.div>
  );
}
