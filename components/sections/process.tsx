import { Code2, DraftingCompass, Search, TrendingUp } from "lucide-react";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TiltCard } from "@/components/tilt-card";

const STEPS = [
  {
    num: "01",
    icon: Search,
    title: "Discover",
    desc: "We audit your current systems, understand your goals, and map the risks and opportunities.",
  },
  {
    num: "02",
    icon: DraftingCompass,
    title: "Architect",
    desc: "We design the solution and its security model together — before a single line of code.",
  },
  {
    num: "03",
    icon: Code2,
    title: "Build",
    desc: "We ship in focused sprints with continuous testing, code review, and hardening.",
  },
  {
    num: "04",
    icon: TrendingUp,
    title: "Protect & Scale",
    desc: "We monitor, maintain, and evolve your product as your organization grows.",
  },
];

export default function Process() {
  return (
    <section className="relative py-24 lg:py-32">
      <Parallax
        speed={1.1}
        className="pointer-events-none absolute -left-24 top-1/3 hidden lg:block"
      >
        <div className="deco-ring spin-slow h-56 w-56" />
      </Parallax>
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Process"
          title="A proven path from idea to secure product"
          sub="Clear phases, no surprises — you always know where your project stands."
        />

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="process-line absolute left-0 right-0 top-1/2 hidden h-px lg:block"
          />
          <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ num, icon: Icon, title, desc }, i) => (
              <Reveal key={num} delay={i * 0.08} className="h-full">
                <TiltCard className="h-full">
                  <div className="glass-card flex h-full flex-col rounded-3xl p-7">
                    <div className="flex items-center justify-between">
                      <span className="bg-gradient-to-r from-accent-cyan to-accent-blue bg-clip-text font-heading text-3xl font-bold text-transparent">
                        {num}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent-cyan">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-semibold">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-fg">
                      {desc}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
