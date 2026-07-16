import Image from "next/image";

/* The brand lockup: official emblem PNG on the left, wordmark text beside it
   — like a browser tab's favicon + site name. Used in navbar and footer so
   branding stays identical everywhere. */
export default function Brand({ priority = false }: { priority?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src="/nexora-emblem.png"
        alt=""
        aria-hidden="true"
        width={36}
        height={36}
        priority={priority}
        className="h-9 w-9 shrink-0 mix-blend-screen"
      />
      <span className="flex flex-col justify-center text-left leading-none">
        <span className="font-heading text-[15px] font-bold tracking-[0.14em] text-foreground">
          NEXORA
        </span>
        <span className="mt-1 bg-gradient-to-r from-accent-cyan to-accent-blue bg-clip-text text-[9px] font-semibold uppercase tracking-[0.3em] text-transparent">
          Cyber Tech
        </span>
      </span>
    </span>
  );
}
