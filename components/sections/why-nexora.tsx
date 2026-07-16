import {
  BadgeCheck,
  BrainCircuit,
  Headset,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TiltCard } from "@/components/tilt-card";

const TILES = [
  {
    icon: ShieldCheck,
    title: "Security-first engineering",
    desc: "Every product is threat-modeled, hardened, and monitored from day one — security is the foundation, not an afterthought.",
    span: "md:col-span-2",
  },
  {
    icon: BrainCircuit,
    title: "AI that ships",
    desc: "Practical machine learning that reaches production and delivers value — not experiments that stall in notebooks.",
    span: "",
  },
  {
    icon: Workflow,
    title: "End-to-end delivery",
    desc: "Strategy, design, engineering, and operations under one roof — no hand-offs, no gaps.",
    span: "",
  },
  {
    icon: Headset,
    title: "24/7 support",
    desc: "Round-the-clock monitoring and a team that answers when it matters most.",
    span: "",
  },
  {
    icon: BadgeCheck,
    title: "Compliance-aware",
    desc: "SOC-aligned practices and privacy-by-design across everything we build.",
    span: "",
  },
];

const STACK = ["Next.js", "React", "TypeScript", "Node.js", "Python", "AWS", "Azure"];

export default function WhyNexora() {
  return (
    <section className="relative py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute right-0 top-1/3 h-[36rem] w-[36rem] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.06),transparent_60%)] blur-2xl"
      />
      <Parallax
        speed={1.2}
        className="pointer-events-none absolute -left-16 top-24 hidden lg:block"
      >
        <div className="deco-square float-slow h-40 w-40" />
      </Parallax>
      <Parallax
        speed={0.7}
        className="pointer-events-none absolute bottom-24 right-[6%] hidden lg:block"
      >
        <div className="deco-orb float-slow h-28 w-28" />
      </Parallax>
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Why Nexora"
          title="Built like a product team, sharp like a security team"
          sub="The discipline of an enterprise partner with the speed of a startup."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {TILES.map(({ icon: Icon, title, desc, span }, i) => (
            <Reveal key={title} delay={i * 0.06} className={span}>
              <TiltCard className="h-full">
                <div className="glass-card flex h-full flex-col rounded-3xl p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-cyan/25 bg-accent-cyan/10 text-accent-cyan">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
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

          <Reveal delay={0.3} className="md:col-span-3">
            <TiltCard>
              <div className="glass-card flex flex-col items-start gap-5 rounded-3xl p-7 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-cyan/25 bg-accent-cyan/10 text-accent-cyan">
                    <Layers aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">
                      Modern, scalable stack
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-fg">
                      Cloud-native architecture built on the technologies
                      powering the world&apos;s best products.
                    </p>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {STACK.map((tech) => (
                    <li
                      key={tech}
                      className="glass rounded-full px-3.5 py-1.5 text-xs text-muted-fg"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
