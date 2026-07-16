import { Quote } from "lucide-react";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

/* NOTE: placeholder quote — replace with a real client testimonial
   (verbatim, with permission) before launch. */
export default function Testimonial() {
  return (
    <section className="relative py-24 lg:py-32">
      <Parallax
        speed={0.9}
        className="pointer-events-none absolute left-[8%] top-16 hidden lg:block"
      >
        <div className="deco-orb float-slow h-20 w-20" />
      </Parallax>
      <Parallax
        speed={1.4}
        className="pointer-events-none absolute bottom-12 right-[10%] hidden lg:block"
      >
        <div className="deco-orb float-slow h-14 w-14" />
      </Parallax>
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Client outcomes"
          title="Trusted by the teams we work with"
        />

        <Reveal className="mx-auto mt-14 max-w-3xl">
          <figure className="glass-card relative overflow-hidden rounded-3xl p-10 text-center md:p-12">
            <div
              aria-hidden="true"
              className="absolute -top-16 left-1/2 h-40 w-80 -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.12),transparent_65%)] blur-2xl"
            />
            <span
              aria-hidden="true"
              className="relative mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-accent-cyan/25 bg-accent-cyan/10 text-accent-cyan"
            >
              <Quote className="h-5 w-5" />
            </span>
            <blockquote className="relative mt-6 font-heading text-xl font-semibold leading-relaxed md:text-2xl">
              &ldquo;Nexora rebuilt our security posture and delivered an AI
              platform our whole organization now relies on. They operate like
              an extension of our own team.&rdquo;
            </blockquote>
            <figcaption className="relative mt-6 text-sm text-muted-fg">
              Engineering Director · Enterprise client
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
