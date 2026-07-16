"use client";

import { motion, useReducedMotion } from "framer-motion";

/* Soft page transition on every route change. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
