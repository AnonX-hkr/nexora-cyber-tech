import type { Metadata } from "next";
import { CalendarCheck, MessagesSquare, Search } from "lucide-react";
import ContactForm from "@/components/contact-form";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { SubpageHero, Grad } from "@/components/subpage-hero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 30-minute consultation with Nexora — cybersecurity, AI solutions, and web development for startups, enterprises, and institutions.",
};

const STEPS = [
  {
    icon: MessagesSquare,
    title: "We talk",
    desc: "A free 30-minute conversation about your goals, systems, and constraints. No pitch, no commitment.",
  },
  {
    icon: Search,
    title: "We assess",
    desc: "You get an honest read on where you stand — risks, opportunities, and what we'd do first.",
  },
  {
    icon: CalendarCheck,
    title: "We plan",
    desc: "If it's a fit, we scope a clear engagement with phases, deliverables, and no surprises.",
  },
];

export default function ContactPage() {
  return (
    <main className="relative overflow-x-clip">
      <SubpageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about <Grad>your project.</Grad>
          </>
        }
        sub="Tell us where you're headed. We'll bring the security, intelligence, and engineering to get you there."
      />

      <section className="relative pb-24 pt-4 lg:pb-32">
        <Parallax
          speed={1.2}
          className="pointer-events-none absolute -right-20 top-24 hidden lg:block"
        >
          <div className="deco-ring spin-slow h-56 w-56" />
        </Parallax>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <Reveal>
              <div className="glass-card rounded-3xl p-8 lg:p-10">
                <h2 className="font-heading text-2xl font-semibold">
                  Book a Free Consultation
                </h2>
                <p className="mt-2 text-sm text-muted-fg">
                  Free 30-min consultation · No commitment
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col gap-6">
              <Reveal delay={0.1}>
                <div className="glass-card rounded-3xl p-8">
                  <h2 className="font-heading text-lg font-semibold">
                    What happens next
                  </h2>
                  <ol className="mt-6 flex flex-col gap-6">
                    {STEPS.map(({ icon: Icon, title, desc }, i) => (
                      <li key={title} className="flex gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-cyan/25 bg-accent-cyan/10 text-accent-cyan">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-heading text-sm font-semibold">
                            <span className="text-accent-cyan">{i + 1}.</span>{" "}
                            {title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-muted-fg">
                            {desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="glass rounded-3xl p-6 text-center text-sm text-muted-fg">
                  SOC-aligned practices · End-to-end encryption · 24/7 support
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
