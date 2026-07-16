"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { ArrowRight, BrainCircuit, Code2, ShieldCheck } from "lucide-react";
import { HeroHeadline } from "@/components/hero-headline";

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0, 0, 0.2, 1] },
  },
};

const PARTICLES = [
  { left: "6%", top: "24%", size: 3, delay: "0s", duration: "12s" },
  { left: "14%", top: "68%", size: 2, delay: "-4s", duration: "15s" },
  { left: "22%", top: "38%", size: 2, delay: "-9s", duration: "11s" },
  { left: "34%", top: "80%", size: 3, delay: "-2s", duration: "14s" },
  { left: "44%", top: "16%", size: 2, delay: "-7s", duration: "13s" },
  { left: "55%", top: "62%", size: 2, delay: "-11s", duration: "16s" },
  { left: "64%", top: "28%", size: 3, delay: "-5s", duration: "12s" },
  { left: "72%", top: "74%", size: 2, delay: "-8s", duration: "15s" },
  { left: "81%", top: "20%", size: 2, delay: "-3s", duration: "11s" },
  { left: "88%", top: "55%", size: 3, delay: "-10s", duration: "14s" },
  { left: "93%", top: "34%", size: 2, delay: "-6s", duration: "13s" },
  { left: "49%", top: "88%", size: 2, delay: "-12s", duration: "16s" },
];

const CARDS = [
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    caption: "Defense-grade protection",
    posClass: "right-0 top-8",
    floatClass: "float-a",
    depth: 22,
  },
  {
    icon: BrainCircuit,
    title: "AI Solutions",
    caption: "Intelligent automation",
    posClass: "left-0 top-[46%]",
    floatClass: "float-b",
    depth: 32,
  },
  {
    icon: Code2,
    title: "Web Development",
    caption: "Scalable modern platforms",
    posClass: "bottom-12 right-14",
    floatClass: "float-c",
    depth: 26,
  },
];

type GlassCardProps = (typeof CARDS)[number] & {
  smx: MotionValue<number>;
  smy: MotionValue<number>;
  reduced: boolean;
};

function GlassCard({
  icon: Icon,
  title,
  caption,
  posClass,
  floatClass,
  depth,
  smx,
  smy,
  reduced,
}: GlassCardProps) {
  const x = useTransform(smx, [-1, 1], [-depth, depth]);
  const y = useTransform(smy, [-1, 1], [-depth * 0.6, depth * 0.6]);
  const rotateX = useTransform(smy, [-1, 1], [5, -5]);
  const rotateY = useTransform(smx, [-1, 1], [-5, 5]);

  return (
    <motion.div
      className={`absolute z-10 ${posClass}`}
      style={
        reduced
          ? undefined
          : { x, y, rotateX, rotateY, transformPerspective: 900 }
      }
    >
      <div className={reduced ? undefined : floatClass}>
        <motion.div
          whileHover={reduced ? undefined : { scale: 1.05, y: -6 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="glass-card flex items-center gap-3 rounded-2xl px-4 py-3"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-cyan/25 bg-accent-cyan/10 text-accent-cyan shadow-[0_0_18px_rgba(34,211,238,0.25)]">
            <Icon aria-hidden="true" className="h-5 w-5" />
          </span>
          <span className="flex flex-col text-left">
            <span className="font-heading text-sm font-semibold text-foreground">
              {title}
            </span>
            <span className="text-xs text-muted-fg">{caption}</span>
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.6 });
  const smy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.6 });

  const auroraX = useTransform(smx, [-1, 1], [-18, 18]);
  const auroraY = useTransform(smy, [-1, 1], [-10, 10]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reduced) return;
    const r = sectionRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      aria-label="Nexora — cybersecurity, AI, and web development"
      className="relative min-h-[100svh] overflow-hidden"
    >
      {/* Local atmosphere layers — translucent, so the page-wide 3D
          environment behind stays visible */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_45%,black_30%,transparent)]" />
        <motion.div
          className="absolute inset-0"
          style={reduced ? undefined : { x: auroraX, y: auroraY }}
        >
          <div className="aurora-a absolute -top-1/4 left-1/2 h-[60vh] w-[70vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.13),transparent_65%)] blur-3xl" />
          <div className="aurora-b absolute top-0 left-1/2 h-[55vh] w-[60vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12),transparent_65%)] blur-3xl" />
        </motion.div>
        <div className="beam absolute -top-[25%] left-0 h-[150%] w-36 bg-gradient-to-b from-transparent via-cyan-300/[0.045] to-transparent" />
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              ["--p-delay" as string]: p.delay,
              ["--p-duration" as string]: p.duration,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_50%_45%,transparent_55%,rgba(5,5,8,0.7))]" />
      </div>

      <div className="relative mx-auto grid min-h-[100svh] w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 pt-28 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-0 lg:pb-[6svh]">
        {/* Content column — same information architecture as before */}
        <motion.div
          initial={reduced ? false : "hidden"}
          animate="show"
          variants={stagger}
          style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <motion.span
            variants={rise}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-muted-fg"
          >
            <span
              aria-hidden="true"
              className="relative flex h-1.5 w-1.5 shrink-0"
            >
              <span
                className={`absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-60 ${reduced ? "" : "animate-ping"}`}
              />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-cyan" />
            </span>
            Cybersecurity · AI · Web Development
          </motion.span>

          <HeroHeadline smx={smx} smy={smy} reduced={reduced} />

          <motion.p
            variants={rise}
            className="mt-6 max-w-2xl text-lg text-muted-fg md:text-xl"
          >
            Nexora helps startups, enterprises, and institutions build secure,
            AI-powered digital products — engineered to protect, built to grow.
          </motion.p>

          <motion.div
            variants={rise}
            className="mt-10 flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-start sm:gap-5"
          >
            <div className="flex flex-col items-center gap-2">
              <motion.a
                href="#contact"
                whileHover={reduced ? undefined : { y: -2, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="cta-primary inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-blue px-7 font-medium text-[#050508] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
              >
                Book a Free Consultation
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </motion.a>
              <span className="text-xs text-muted-fg/80">
                Free 30-min consultation · No commitment
              </span>
            </div>
            <motion.a
              href="#services"
              whileHover={reduced ? undefined : { y: -2 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="glass inline-flex h-12 items-center justify-center rounded-lg px-7 font-medium text-foreground transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Explore Services
            </motion.a>
          </motion.div>

          <motion.p
            variants={rise}
            className="glass mt-12 inline-flex flex-wrap items-center justify-center rounded-full px-5 py-2.5 text-sm text-muted-fg/90"
          >
            SOC-aligned practices · End-to-end encryption · 24/7 support
          </motion.p>

          {/* Compact glass chips on mobile, where the 3D column is hidden */}
          <div className="mt-10 flex flex-wrap justify-center gap-3 lg:hidden">
            {CARDS.map(({ icon: Icon, title }) => (
              <span
                key={title}
                className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-foreground"
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-accent-cyan" />
                {title}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 3D column — the AI core renders here from the page-wide persistent
            scene; this layer holds its glow and the floating glass cards */}
        <div aria-hidden="true" className="relative hidden h-[560px] lg:block">
          <div className="glow-pulse absolute inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.16),transparent_62%)] blur-2xl" />

          {CARDS.map((card) => (
            <GlassCard
              key={card.title}
              {...card}
              smx={smx}
              smy={smy}
              reduced={reduced}
            />
          ))}

          <div className="glass absolute bottom-2 left-6 z-10 flex items-center gap-2 rounded-full px-4 py-2 text-xs text-muted-fg">
            <span className="relative flex h-2 w-2">
              <span
                className={`absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-60 ${reduced ? "" : "animate-ping"}`}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
            </span>
            24/7 monitoring
          </div>
        </div>
      </div>
    </section>
  );
}
