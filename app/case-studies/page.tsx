import type { Metadata } from "next";
import {
  Boxes,
  GraduationCap,
  HeartPulse,
  Landmark,
  type LucideIcon,
} from "lucide-react";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { SubpageHero, Grad } from "@/components/subpage-hero";
import { TiltCard } from "@/components/tilt-card";
import CtaBand from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Selected Nexora engagements across fintech, healthcare, education, and SaaS — security, AI, and web engineering in practice.",
};

type CaseStudy = {
  icon: LucideIcon;
  sector: string;
  tags: string[];
  title: string;
  challenge: string;
  approach: string;
  outcome: string;
};

const CASES: CaseStudy[] = [
  {
    icon: Landmark,
    sector: "Fintech",
    tags: ["Penetration Testing", "Monitoring", "Incident Response"],
    title: "Hardening a payments platform against real-world attack",
    challenge:
      "A payments provider needed assurance that its platform could withstand targeted attacks before expanding into new markets.",
    approach:
      "We ran authorized penetration tests across the application and cloud infrastructure, prioritized findings with the internal team, remediated the critical paths together, and stood up SOC-aligned monitoring.",
    outcome:
      "Critical attack paths closed, a repeatable security testing cadence in place, and continuous monitoring the team actually uses day to day.",
  },
  {
    icon: HeartPulse,
    sector: "Healthcare",
    tags: ["Web Development", "Cloud Security", "Privacy"],
    title: "A privacy-first patient portal for a healthcare network",
    challenge:
      "Patients needed modern digital access to appointments and records — without compromising the confidentiality that healthcare demands.",
    approach:
      "We designed and built a patient portal with privacy-by-design architecture: strict access controls, encryption in transit and at rest, and audit trails on every sensitive action.",
    outcome:
      "A portal patients actually adopt, with a security architecture that stood up to the network's own compliance review.",
  },
  {
    icon: GraduationCap,
    sector: "Education",
    tags: ["AI Solutions", "Automation", "Data Engineering"],
    title: "AI document intelligence for a university back office",
    challenge:
      "Administrative staff were buried in transcripts, applications, and records that all required manual review and re-keying.",
    approach:
      "We built an AI-powered document pipeline that classifies, extracts, and routes records — with human review checkpoints on every consequential decision.",
    outcome:
      "Staff time shifted from re-keying documents to reviewing exceptions, with clear audit trails and no loss of human oversight.",
  },
  {
    icon: Boxes,
    sector: "SaaS",
    tags: ["Web Development", "Performance", "Security Audit"],
    title: "Re-engineering a legacy platform for scale",
    challenge:
      "A growing SaaS company had outgrown its legacy codebase — slow pages, fragile deploys, and a security posture nobody could vouch for.",
    approach:
      "We audited the existing system, then incrementally re-platformed onto a modern stack — migrating feature by feature with zero downtime and security review at each step.",
    outcome:
      "Faster pages, calm deploys, a codebase the internal team enjoys working in, and a clean security audit to show enterprise customers.",
  },
];

export default function CaseStudiesPage() {
  return (
    <main className="relative overflow-x-clip">
      <SubpageHero
        eyebrow="Case Studies"
        title={
          <>
            Real problems, <Grad>engineered away.</Grad>
          </>
        }
        sub="A selection of representative engagements. Details are anonymized to protect client confidentiality — we'll gladly walk you through specifics in conversation."
      />

      <section className="relative py-16 lg:py-20">
        <Parallax
          speed={1.3}
          className="pointer-events-none absolute -right-24 top-32 hidden lg:block"
        >
          <div className="deco-ring spin-slow h-64 w-64" />
        </Parallax>
        <Parallax
          speed={0.8}
          className="pointer-events-none absolute bottom-40 left-[3%] hidden lg:block"
        >
          <div className="deco-orb float-slow h-24 w-24" />
        </Parallax>

        <div className="relative mx-auto flex max-w-5xl flex-col gap-8 px-6">
          {CASES.map(
            ({ icon: Icon, sector, tags, title, challenge, approach, outcome }, i) => (
              <Reveal key={title} delay={i * 0.05}>
                <TiltCard>
                  <article className="glass-card rounded-3xl p-8 lg:p-10">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-accent-cyan/25 bg-accent-cyan/10 px-3.5 py-1.5 text-xs font-medium text-accent-cyan">
                        <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                        {sector}
                      </span>
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="glass rounded-full px-3 py-1.5 text-xs text-muted-fg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h2 className="mt-5 font-heading text-xl font-semibold lg:text-2xl">
                      {title}
                    </h2>

                    <div className="mt-6 grid gap-6 md:grid-cols-3">
                      <div>
                        <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-accent-cyan">
                          Challenge
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-fg">
                          {challenge}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-accent-cyan">
                          Approach
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-fg">
                          {approach}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-accent-cyan">
                          Outcome
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-fg">
                          {outcome}
                        </p>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ),
          )}
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
