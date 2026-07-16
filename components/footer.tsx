import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Brand from "@/components/brand";

const SERVICES = [
  { href: "/cyber-security", label: "Cyber Security" },
  { href: "/ai-solutions", label: "AI Solutions" },
  { href: "/web-development", label: "Web Development" },
];

const COMPANY = [
  { href: "/about", label: "About Us" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
];

function FooterLinks({ title, links }: { title: string; links: typeof SERVICES }) {
  return (
    <nav aria-label={title}>
      <h3 className="font-heading text-sm font-semibold text-foreground">
        {title}
      </h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-muted-fg transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-white/[0.02] backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-cyan/40 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <Link
              href="/"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
            >
              <Brand />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-fg">
              Secure, AI-powered digital products for startups, enterprises,
              and educational institutions.
            </p>
          </div>

          <FooterLinks title="Services" links={SERVICES} />
          <FooterLinks title="Company" links={COMPANY} />

          <div>
            <h3 className="font-heading text-sm font-semibold text-foreground">
              Get started
            </h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-fg">
              Ready to talk about your project? We&apos;ll take it from there.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center gap-1.5 rounded text-sm font-medium text-accent-cyan transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
            >
              Book a Free Consultation
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-muted-fg/70 sm:flex-row">
          <p>© 2026 Nexora. All rights reserved.</p>
          <p>SOC-aligned practices · End-to-end encryption · 24/7 support</p>
        </div>
      </div>
    </footer>
  );
}
