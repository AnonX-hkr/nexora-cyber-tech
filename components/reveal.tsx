"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const makeRise = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0, 0, 0.2, 1], delay },
  },
});

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/* Scroll-reveal wrapper: fades + rises once when the element enters the
   viewport. Renders static when the user prefers reduced motion. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduced = useReducedMotion() ?? false;

  return (
    <motion.div
      className={className}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={makeRise(delay)}
    >
      {children}
    </motion.div>
  );
}
