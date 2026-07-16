"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const BackdropScene = dynamic(() => import("./backdrop-scene"), { ssr: false });

/* Fixed full-viewport WebGL layer behind the whole site, mounted once in the
   root layout so the environment persists across page navigations. The AI
   core only appears on the home hero. Desktop only — mobile keeps the
   lighter CSS ambience. */
export default function PageBackdrop() {
  const reduced = useReducedMotion() ?? false;
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setShow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      {show && <BackdropScene reduced={reduced} core={pathname === "/"} />}
    </div>
  );
}
