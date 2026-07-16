import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Code2,
  ShieldCheck,
} from "lucide-react";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { SubpageHero, Grad } from "@/components/subpage-hero";
import { TiltCard } from "@/components/tilt-card";
import Process from "@/components/sections/process";
import CtaBand from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Cybersecurity, AI solutions, and web development — three practices, one team. Explore how Nexora builds, protects, and scales digital products.",
};

const OFFERINGS = [
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    href: "/cyber-security",
    desc: "Protect your systems, data, and people with security that is engineered in — not bolted on.",
    points: [
      "Penetration testing & security audits",
      "SOC-aligned monitoring",
      "Incident response",
      "Cloud & infrastructure security",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI Solutions",
    href: "/ai-solutions",
    desc: "Turn your organization's data into products, automation, and decisions that compound.",
    points: [
      "Custom AI integrations",
      "Intelligent automation",
      "ML product development",
      "AI security & governance",
    ],
  },
  {
    icon: Code2,
    title: "Web Development",
    href: "/web-development",
    desc: "High-performance platforms and applications, built to be fast, accessible, and secure from day one.",
    points: [
      "Web platforms & portals",
      "SaaS product engineering",
      "APIs & integrations",
      "Performance & accessibility",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="relative overflow-x-clip">
      <SubpageHero
        eyebrow="Services"
        title={
          <>
            One team for security, intelligence, and{" "}
            <Grad>engineering.</Grad>
          </>
        }
        sub="Most agencies do one of these well. Nexora was built on the conviction that modern products need all three — working together from day one."
      />

      <section className="relative py-16 lg:py-20">
        <Parallax
          speed={1.3}
          className="pointer-events-none absolute -left-24 top-24 hidden lg:block"
        >
          <div className="deco-ring spin-slow h-64 w-64" />
        </Parallax>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {OFFERINGS.map(({ icon: Icon, title, href, desc, points }, i) => (
              <Reveal key={title} delay={i * 0.08} className="h-full">
                <TiltCard className="h-full">
                  <div className="glass-card group flex h-full flex-col rounded-3xl p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-cyan/25 bg-accent-cyan/10 text-accent-cyan shadow-[0_0_18px_rgba(34,211,238,0.2)]">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <h2 className="mt-6 font-heading text-2xl font-semibold">
                      {title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-fg">
                      {desc}
                    </p>
                    <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                      {points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-muted-fg"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={href}
                      className="mt-8 inline-flex items-center gap-1.5 rounded text-sm font-medium text-accent-cyan transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
                    >
                      Explore {title}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <CtaBand />
    </main>
  );
}
