"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

export default function SmoothScroll() {
  const path = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (!allowed || path.startsWith("/studio")) return null;
  // lerp makin kecil = terasa makin berat
  return <ReactLenis root options={{ lerp: 0.07, wheelMultiplier: 0.9 }} />;
}