import { Reveal } from "@/components/reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  sub?: string;
};

export function SectionHeading({ eyebrow, title, sub }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
      <span className="glass inline-flex rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-accent-cyan">
        {eyebrow}
      </span>
      <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
        {title}
      </h2>
      {sub && <p className="mt-4 text-lg text-muted-fg">{sub}</p>}
    </Reveal>
  );
}
