import { Reveal } from "@/components/reveal";

const INDUSTRIES = ["Fintech", "Healthcare", "Education", "SaaS", "Public Sector"];

export default function TrustBar() {
  return (
    <section aria-label="Industries we serve" className="relative py-14">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col items-center gap-6">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-muted-fg/80">
            Securing teams across industries
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {INDUSTRIES.map((name) => (
              <li
                key={name}
                className="glass rounded-full px-5 py-2 text-sm text-muted-fg transition-colors hover:border-white/25 hover:text-foreground"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
