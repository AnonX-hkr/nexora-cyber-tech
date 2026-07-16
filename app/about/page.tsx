import type { Metadata } from "next";
import { Eye, Gem, Handshake, ShieldCheck } from "lucide-react";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SubpageHero, Grad } from "@/components/subpage-hero";
import { TiltCard } from "@/components/tilt-card";
import CtaBand from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Nexora is a team of engineers, security specialists, and AI practitioners building the secure digital products organizations depend on.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Security first",
    desc: "We treat every system as if it will be attacked — because eventually, it will be. Protection is a starting assumption, never an add-on.",
  },
  {
    icon: Gem,
    title: "Craft & precision",
    desc: "We sweat the details — in code, in design, in operations. Premium products come from teams who care about how things are made.",
  },
  {
    icon: Eye,
    title: "Radical transparency",
    desc: "You see what we see: honest assessments, clear timelines, and straight answers — even when the news isn't good.",
  },
  {
    icon: Handshake,
    title: "Long-term partnership",
    desc: "The best outcomes come from relationships that outlast a single project. We build for the version of your organization that exists in five years.",
  },
];

export default function AboutPage() {
  return (
    <main className="relative overflow-x-clip">
      <SubpageHero
        eyebrow="About Nexora"
        title={
          <>
            The team behind the <Grad>shield.</Grad>
          </>
        }
        sub="We're engineers, security specialists, and AI practitioners who believe the products organizations depend on should be secure by construction — not by luck."
      />

      <section className="relative py-16 lg:py-20">
        <Parallax
          speed={1.2}
          className="pointer-events-none absolute -right-20 top-20 hidden lg:block"
        >
          <div className="deco-ring spin-slow h-60 w-60" />
        </Parallax>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="h-full">
              <TiltCard className="h-full">
                <div className="glass-card flex h-full flex-col rounded-3xl p-8 lg:p-10">
                  <h2 className="font-heading text-2xl font-semibold">
                    Why we exist
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-fg">
                    Most organizations are forced to choose: move fast, or stay
                    safe. Hire builders, or hire defenders. Nexora was founded
                    to end that trade-off.
                  </p>
                  <p className="mt-4 leading-relaxed text-muted-fg">
                    We bring cybersecurity, artificial intelligence, and web
                    engineering under one roof so the products we ship are
                    fast, intelligent, and hardened — all at once, from the
                    first commit.
                  </p>
                </div>
              </TiltCard>
            </Reveal>

            <Reveal delay={0.1} className="h-full">
              <TiltCard className="h-full">
                <div className="glass-card flex h-full flex-col rounded-3xl p-8 lg:p-10">
                  <h2 className="font-heading text-2xl font-semibold">
                    How we work
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-fg">
                    Small, senior teams. Direct communication — you talk to the
                    people doing the work. Security review and testing built
                    into every sprint, not saved for the end.
                  </p>
                  <p className="mt-4 leading-relaxed text-muted-fg">
                    Whether you're a startup shipping your first product, an
                    enterprise modernizing critical systems, or an institution
                    protecting the people you serve — we work as an extension
                    of your team, not a vendor at arm's length.
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-16 lg:py-24">
        <Parallax
          speed={0.9}
          className="pointer-events-none absolute bottom-20 left-[4%] hidden lg:block"
        >
          <div className="deco-orb float-slow h-24 w-24" />
        </Parallax>

        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Values"
            title="What we refuse to compromise on"
            sub="Four principles behind every engagement, every sprint, every line of code."
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.08} className="h-full">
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
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
