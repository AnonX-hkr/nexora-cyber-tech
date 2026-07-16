import Link from "next/link";
import { ArrowRight, BrainCircuit, Code2, ShieldCheck } from "lucide-react";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TiltCard } from "@/components/tilt-card";

const SERVICES = [
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    href: "/cyber-security",
    desc: "Security audits, penetration testing, SOC-aligned monitoring, and incident response that keep your systems resilient against evolving threats.",
  },
  {
    icon: BrainCircuit,
    title: "AI Solutions",
    href: "/ai-solutions",
    desc: "Custom AI integrations, intelligent automation, and machine-learning products that turn your organization's data into a competitive edge.",
  },
  {
    icon: Code2,
    title: "Web Development",
    href: "/web-development",
    desc: "High-performance web platforms, portals, and applications — engineered with security and scalability from the first line of code.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[40rem] w-[60rem] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.05),transparent_60%)] blur-2xl"
      />
      <Parallax
        speed={1.4}
        className="pointer-events-none absolute -right-24 top-10 hidden lg:block"
      >
        <div className="deco-ring spin-slow h-72 w-72" />
      </Parallax>
      <Parallax
        speed={0.8}
        className="pointer-events-none absolute bottom-16 left-[4%] hidden lg:block"
      >
        <div className="deco-orb float-slow h-24 w-24" />
      </Parallax>
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="Everything you need to build, protect, and scale"
          sub="Three practices, one team — security, intelligence, and engineering working together."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, href, desc }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <TiltCard className="h-full">
                <div className="glass-card group flex h-full flex-col rounded-3xl p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-cyan/25 bg-accent-cyan/10 text-accent-cyan shadow-[0_0_18px_rgba(34,211,238,0.2)]">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-heading text-xl font-semibold">
                    {title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-fg">
                    {desc}
                  </p>
                  <Link
                    href={href}
                    className="mt-6 inline-flex items-center gap-1.5 rounded text-sm font-medium text-accent-cyan transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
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
  );
}
