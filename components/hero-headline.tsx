"use client";

import { useState } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";

const H1_BASE =
  "font-heading text-[clamp(2.5rem,4.6vw,4.25rem)] font-bold leading-[1.08] tracking-tight";

const FULL_TEXT = "Secure. Intelligent. Built to Scale.";

/* Character-by-character reveal: each glyph rises and sharpens into place. */
function Chars({ text, baseDelay }: { text: string; baseDelay: number }) {
  return (
    <>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.45,
            ease: [0, 0, 0.2, 1],
            delay: baseDelay + i * 0.03,
          }}
        >
          {ch}
        </motion.span>
      ))}
    </>
  );
}

type HeroHeadlineProps = {
  smx: MotionValue<number>;
  smy: MotionValue<number>;
  reduced: boolean;
};

/* The hero centerpiece: layered typography (cyan glow copy behind, main text,
   light-sweep copy in front), 3D mouse tilt, char-by-char reveal, gradient
   wipe on the key phrase, and a barely-there float. Fully static under
   prefers-reduced-motion. */
export function HeroHeadline({ smx, smy, reduced }: HeroHeadlineProps) {
  const [hovered, setHovered] = useState(false);

  const rotateY = useTransform(smx, [-1, 1], [-2.5, 2.5]);
  const rotateX = useTransform(smy, [-1, 1], [2, -2]);
  const glowX = useTransform(smx, [-1, 1], [-10, 10]);

  if (reduced) {
    return (
      <h1 className={`${H1_BASE} mt-6`}>
        Secure. Intelligent.{" "}
        <span className="bg-gradient-to-r from-accent-cyan to-accent-blue bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(34,211,238,0.25)]">
          Built to Scale.
        </span>
      </h1>
    );
  }

  return (
    <motion.div
      className="relative mt-6 [perspective:900px]"
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
      whileHover={{ scale: 1.012 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <motion.h1
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`${H1_BASE} relative`}
      >
        {/* Depth layer — soft cyan glow copy behind the text */}
        <motion.span
          aria-hidden="true"
          style={{ x: glowX }}
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 0.6 : 0.35 }}
          transition={{ duration: 1.2, ease: [0, 0, 0.2, 1] }}
          className="pointer-events-none absolute inset-0 select-none text-accent-cyan blur-xl"
        >
          {FULL_TEXT}
        </motion.span>

        {/* Main text — per-character reveal, then a gradient wipe on the
            key phrase */}
        <span className="relative">
          <span className="inline-block whitespace-nowrap">
            <Chars text="Secure." baseDelay={0.15} />
          </span>{" "}
          <span className="inline-block whitespace-nowrap">
            <Chars text="Intelligent." baseDelay={0.45} />
          </span>{" "}
          <motion.span
            initial={{ clipPath: "inset(-20% 100% -20% 0)", opacity: 0 }}
            animate={{ clipPath: "inset(-20% -5% -20% 0)", opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8, ease: [0, 0, 0.2, 1] }}
            className="inline-block whitespace-nowrap bg-gradient-to-r from-accent-cyan to-accent-blue bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(34,211,238,0.25)]"
          >
            Built to Scale.
          </motion.span>
        </span>

        {/* Light-sweep layer — a slow beam passing across the glyphs */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="headline-sweep pointer-events-none absolute inset-0 select-none bg-clip-text text-transparent"
        >
          {FULL_TEXT}
        </motion.span>
      </motion.h1>
    </motion.div>
  );
}
