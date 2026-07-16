import type { LucideIcon } from "lucide-react";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SubpageHero, Grad } from "@/components/subpage-hero";
import { TiltCard } from "@/components/tilt-card";
import CtaBand from "@/components/sections/cta-band";

export type Capability = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export type ServiceBanner = {
  icon: LucideIcon;
  title: string;
  desc: string;
  chips: string[];
};

type ServicePageProps = {
  eyebrow: string;
  titleLead: string;
  titleGrad: string;
  sub: string;
  capabilitiesTitle: string;
  capabilitiesSub: string;
  capabilities: Capability[];
  banner: ServiceBanner;
};

/* Shared template for the three service detail pages — same structure and
   design language, different content and accents. */
export function ServicePage({
  eyebrow,
  titleLead,
  titleGrad,
  sub,
  capabilitiesTitle,
  capabilitiesSub,
  capabilities,
  banner,
}: ServicePageProps) {
  const BannerIcon = banner.icon;

  return (
    <main className="relative overflow-x-clip">
      <SubpageHero
        eyebrow={eyebrow}
        title={
          <>
            {titleLead} <Grad>{titleGrad}</Grad>
          </>
        }
        sub={sub}
      />

      <section className="relative py-20 lg:py-24">
        <Parallax
          speed={1.3}
          className="pointer-events-none absolute -right-24 top-16 hidden lg:block"
        >
          <div className="deco-ring spin-slow h-64 w-64" />
        </Parallax>
        <Parallax
          speed={0.8}
          className="pointer-events-none absolute bottom-24 left-[3%] hidden lg:block"
        >
          <div className="deco-orb float-slow h-24 w-24" />
        </Parallax>

        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Capabilities"
            title={capabilitiesTitle}
            sub={capabilitiesSub}
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.06} className="h-full">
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

          <Reveal delay={0.2} className="mt-6">
            <TiltCard>
              <div className="glass-card flex flex-col items-start gap-5 rounded-3xl p-7 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-cyan/25 bg-accent-cyan/10 text-accent-cyan">
                    <BannerIcon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">
                      {banner.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-fg">
                      {banner.desc}
                    </p>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {banner.chips.map((chip) => (
                    <li
                      key={chip}
                      className="glass rounded-full px-3.5 py-1.5 text-xs text-muted-fg"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
