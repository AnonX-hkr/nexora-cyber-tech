import { Building2, GraduationCap, Rocket } from "lucide-react";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TiltCard } from "@/components/tilt-card";

const AUDIENCES = [
  {
    icon: Rocket,
    title: "Startups",
    desc: "Ship fast without collecting security debt. Launch with infrastructure that scales as you grow.",
  },
  {
    icon: Building2,
    title: "Enterprises",
    desc: "Modernize legacy systems with confidence — compliance-aware, integration-ready, and secure by design.",
  },
  {
    icon: GraduationCap,
    title: "Educational Institutions",
    desc: "Protect student data and campus systems while delivering modern digital learning experiences.",
  },
];

export default function Audiences() {
  return (
    <section className="relative py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute left-0 top-1/4 h-[32rem] w-[32rem] bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.05),transparent_60%)] blur-2xl"
      />
      <Parallax
        speed={1.3}
        className="pointer-events-none absolute -right-20 bottom-10 hidden lg:block"
      >
        <div className="deco-ring spin-slow h-64 w-64" />
      </Parallax>
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Who we serve"
          title="Built for teams at every stage"
          sub="Different missions, one constant — technology you can trust."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {AUDIENCES.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <TiltCard className="h-full">
                <div className="glass-card flex h-full flex-col items-center rounded-3xl p-8 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-cyan/25 bg-accent-cyan/10 text-accent-cyan shadow-[0_0_18px_rgba(34,211,238,0.2)]">
                    <Icon aria-hidden="true" className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 font-heading text-xl font-semibold">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-fg">
                    {desc}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
