import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export default function CtaBand() {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="glass-card relative overflow-hidden rounded-[2rem] px-8 py-16 text-center md:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="absolute -left-24 -top-24 h-72 w-72 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.14),transparent_60%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-24 h-72 w-72 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.14),transparent_60%)] blur-2xl"
            />

            <h2 className="relative mx-auto max-w-2xl font-heading text-3xl font-bold tracking-tight md:text-4xl">
              Let&apos;s build your next secure, AI-powered product.
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-muted-fg md:text-lg">
              Tell us where you&apos;re headed — we&apos;ll help you get there
              safely.
            </p>

            <div className="relative mt-8 flex flex-col items-center gap-2">
              <Link
                href="/contact"
                className="cta-primary inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-blue px-7 font-medium text-[#050508] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Book a Free Consultation
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <span className="text-xs text-muted-fg/80">
                Free 30-min consultation · No commitment
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
