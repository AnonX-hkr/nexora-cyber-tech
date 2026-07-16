import { Reveal } from "@/components/reveal";

/* Gradient highlight for the key phrase of a page title. */
export function Grad({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-accent-cyan to-accent-blue bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(34,211,238,0.25)]">
      {children}
    </span>
  );
}

type SubpageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
  children?: React.ReactNode;
};

/* Shared page header for all subpages — same atmosphere language as the
   home hero (grid, aurora, translucent layers over the global 3D scene). */
export function SubpageHero({ eyebrow, title, sub, children }: SubpageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-20 pt-40 lg:pb-24 lg:pt-48">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_35%,black_25%,transparent)]" />
        <div className="aurora-a absolute -top-1/3 left-1/2 h-[50vh] w-[60vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.11),transparent_65%)] blur-3xl" />
        <div className="aurora-b absolute -top-10 left-1/2 h-[40vh] w-[50vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.1),transparent_65%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-muted-fg">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent-cyan"
            />
            {eyebrow}
          </span>
          <h1 className="mt-6 font-heading text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.1] tracking-tight">
            {title}
          </h1>
          {sub && (
            <p className="mt-5 max-w-2xl text-lg text-muted-fg md:text-xl">
              {sub}
            </p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
