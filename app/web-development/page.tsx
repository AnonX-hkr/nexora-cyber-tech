import type { Metadata } from "next";
import {
  Accessibility,
  Gauge,
  Globe,
  Rocket,
  ShoppingCart,
  Webhook,
  Zap,
} from "lucide-react";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "Web Development",
  description:
    "High-performance web platforms, portals, and applications — fast, accessible, SEO-ready, and secure from the first line of code.",
};

export default function WebDevelopmentPage() {
  return (
    <ServicePage
      eyebrow="Web Development"
      titleLead="Platforms built to"
      titleGrad="perform."
      sub="Websites, portals, and applications engineered like products — fast on every device, accessible to every user, and secure against everything the internet throws at them."
      capabilitiesTitle="Engineering for the modern web"
      capabilitiesSub="From marketing sites to complex platforms, built on the stack powering the world's best products."
      capabilities={[
        {
          icon: Globe,
          title: "Web Platforms & Portals",
          desc: "Customer portals, internal tools, and content platforms — architected for scale and integrated with your existing systems.",
        },
        {
          icon: Rocket,
          title: "SaaS Product Engineering",
          desc: "Full product builds from MVP to scale: authentication, billing, multi-tenancy, and the operational plumbing done properly.",
        },
        {
          icon: ShoppingCart,
          title: "E-commerce",
          desc: "Storefronts that convert — fast pages, clean checkout flows, and payment integrations hardened against fraud.",
        },
        {
          icon: Webhook,
          title: "APIs & Integrations",
          desc: "Well-designed APIs and third-party integrations that make your platform a good citizen of your wider ecosystem.",
        },
        {
          icon: Gauge,
          title: "Performance Optimization",
          desc: "Core Web Vitals, load-time budgets, and rendering strategy — because every hundred milliseconds shows up in your revenue.",
        },
        {
          icon: Accessibility,
          title: "Accessibility & SEO",
          desc: "WCAG-minded interfaces and technically sound SEO, so your product works for everyone and gets found.",
        },
      ]}
      banner={{
        icon: Zap,
        title: "Performance is a feature",
        desc: "We treat speed, accessibility, and search visibility as requirements, not afterthoughts.",
        chips: [
          "Core Web Vitals",
          "WCAG-minded",
          "SEO-ready",
          "Secure by design",
        ],
      }}
    />
  );
}
