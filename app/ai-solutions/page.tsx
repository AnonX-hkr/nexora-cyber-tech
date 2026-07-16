import type { Metadata } from "next";
import {
  Blocks,
  Bot,
  Database,
  FlaskConical,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "AI Solutions",
  description:
    "Custom AI integrations, intelligent automation, and machine-learning products that reach production — built with security and governance from day one.",
};

export default function AiSolutionsPage() {
  return (
    <ServicePage
      eyebrow="AI Solutions"
      titleLead="Intelligence that reaches"
      titleGrad="production."
      sub="We build AI that ships — practical systems that automate real work, answer real questions, and hold up under real-world load, privacy, and security requirements."
      capabilitiesTitle="From data to deployed intelligence"
      capabilitiesSub="Strategy, engineering, and governance for AI your organization can actually rely on."
      capabilities={[
        {
          icon: Blocks,
          title: "Custom AI Integration",
          desc: "Bring modern AI models into your existing products and workflows — designed around your data, your constraints, and your users.",
        },
        {
          icon: Bot,
          title: "Intelligent Automation",
          desc: "Automate document processing, triage, and repetitive operations with human-in-the-loop controls where it matters.",
        },
        {
          icon: FlaskConical,
          title: "ML Product Development",
          desc: "End-to-end machine-learning products: from problem framing and prototyping through evaluation, deployment, and monitoring.",
        },
        {
          icon: Database,
          title: "Data Engineering",
          desc: "The unglamorous work that makes AI possible — pipelines, storage, and quality controls that keep your data trustworthy.",
        },
        {
          icon: MessagesSquare,
          title: "AI Assistants",
          desc: "Retrieval-backed assistants and copilots grounded in your organization's knowledge — with access controls built in.",
        },
        {
          icon: ShieldCheck,
          title: "AI Security & Governance",
          desc: "Threat modeling for AI systems, data privacy, evaluation, and guardrails — so your AI is an asset, not a liability.",
        },
      ]}
      banner={{
        icon: Sparkles,
        title: "AI with guardrails",
        desc: "Every AI system we build ships with evaluation, monitoring, and clear human oversight.",
        chips: [
          "Human-in-the-loop",
          "Data privacy",
          "Model evaluation",
          "Governance & auditability",
        ],
      }}
    />
  );
}
