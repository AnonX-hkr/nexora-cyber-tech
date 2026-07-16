import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_55%_50%_at_50%_50%,black_25%,transparent)]" />
        <div className="aurora-a absolute -top-1/4 left-1/2 h-[50vh] w-[60vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.1),transparent_65%)] blur-3xl" />
        <div className="deco-ring spin-slow absolute left-[12%] top-[18%] hidden h-48 w-48 lg:block" />
        <div className="deco-orb float-slow absolute bottom-[16%] right-[14%] hidden h-24 w-24 lg:block" />
      </div>

      <Reveal className="relative w-full max-w-lg">
        <div className="glass-card rounded-3xl p-10 text-center lg:p-12">
          <p className="bg-gradient-to-r from-accent-cyan to-accent-blue bg-clip-text font-heading text-7xl font-bold text-transparent drop-shadow-[0_0_28px_rgba(34,211,238,0.25)]">
            404
          </p>
          <h1 className="mt-4 font-heading text-2xl font-semibold">
            This page drifted out of orbit.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-fg">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
            Let&apos;s get you back to solid ground.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="cta-primary inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-blue px-6 text-sm font-medium text-[#050508] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Back to Home
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="glass inline-flex h-11 items-center justify-center rounded-lg px-6 text-sm font-medium text-foreground transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Contact us
            </Link>
          </div>
        </div>
      </Reveal>
    </main>
  );
}
