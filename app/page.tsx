import Hero from "@/components/hero";
import TrustBar from "@/components/sections/trust-bar";
import Services from "@/components/sections/services";
import WhyNexora from "@/components/sections/why-nexora";
import Process from "@/components/sections/process";
import Audiences from "@/components/sections/audiences";
import Testimonial from "@/components/sections/testimonial";
import CtaBand from "@/components/sections/cta-band";

export default function Home() {
  return (
    <main className="relative overflow-x-clip">
      {/* Page-length connective tissue: a light spine between sections and
          ambient glows that drift past while scrolling */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="light-spine absolute bottom-40 left-1/2 top-[110vh] hidden w-px lg:block" />
        <div className="absolute left-[-10%] top-[30%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.05),transparent_60%)] blur-3xl" />
        <div className="absolute right-[-12%] top-[55%] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05),transparent_60%)] blur-3xl" />
        <div className="absolute left-[-8%] top-[80%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.04),transparent_60%)] blur-3xl" />
      </div>

      <Hero />
      <TrustBar />
      <Services />
      <WhyNexora />
      <Process />
      <Audiences />
      <Testimonial />
      <CtaBand />
    </main>
  );
}
