import type { Metadata } from "next";
import {
  BadgeCheck,
  Bug,
  CloudCog,
  FileSearch,
  GraduationCap,
  Radar,
  Siren,
} from "lucide-react";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "Cyber Security",
  description:
    "Penetration testing, security audits, SOC-aligned monitoring, and incident response — security engineered in from the first line of code.",
};

export default function CyberSecurityPage() {
  return (
    <ServicePage
      eyebrow="Cyber Security"
      titleLead="Security that"
      titleGrad="holds the line."
      sub="From the first audit to around-the-clock monitoring, we help you find weaknesses before attackers do — and build systems that stay resilient as threats evolve."
      capabilitiesTitle="Defense across your entire surface"
      capabilitiesSub="Every engagement is scoped to your systems, your risk profile, and your compliance needs."
      capabilities={[
        {
          icon: Bug,
          title: "Penetration Testing",
          desc: "Controlled, authorized attacks against your applications and infrastructure that reveal how a real adversary would get in — and exactly how to close the gap.",
        },
        {
          icon: FileSearch,
          title: "Security Audits & Assessments",
          desc: "Deep review of your architecture, code, configurations, and processes, mapped against recognized security frameworks.",
        },
        {
          icon: Radar,
          title: "SOC-Aligned Monitoring",
          desc: "Continuous visibility over your systems with detection and alerting practices aligned to security operations standards.",
        },
        {
          icon: Siren,
          title: "Incident Response",
          desc: "When something happens, speed matters. We help you contain, investigate, recover, and harden so it doesn't happen twice.",
        },
        {
          icon: CloudCog,
          title: "Cloud & Infrastructure Security",
          desc: "Hardening for AWS and Azure environments — identity, network boundaries, secrets, and workload security done right.",
        },
        {
          icon: GraduationCap,
          title: "Security Training",
          desc: "Practical, engineering-focused training that turns your own team into the first layer of defense.",
        },
      ]}
      banner={{
        icon: BadgeCheck,
        title: "Compliance-aware by default",
        desc: "Security work that supports your regulatory obligations instead of fighting them.",
        chips: [
          "SOC-aligned practices",
          "Encryption in transit & at rest",
          "Least-privilege access",
          "Privacy by design",
        ],
      }}
    />
  );
}
