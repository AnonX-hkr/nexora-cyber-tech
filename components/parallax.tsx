"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

type ParallaxProps = {
  children: React.ReactNode;
  className?: string;
  speed?: number;
};

/* Scroll-linked parallax drift: the element travels vertically as it crosses
   the viewport, at a rate set by `speed`. Static under reduced motion.
   Always decorative, so it is hidden from assistive tech. */
export function Parallax({ children, className, speed = 1 }: ParallaxProps) {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [48 * speed, -48 * speed]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      style={reduced ? undefined : { y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
