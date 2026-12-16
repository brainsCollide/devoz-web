"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { FaWhatsapp } from "react-icons/fa";
import WaLink from "@/components/WaLink";
import { waUrl } from "@/lib/wa";

const fallback = ["klinik", "kafe", "kontraktor", "toko"];

export default function Hero({ home, settings }) {
  const businesses = home.heroBusinesses?.length ? home.heroBusinesses : fallback;
  const total = businesses.length;
  const [active, setActive] = useState(0);
  const title = useRef(null);

  useEffect(() => {
    if (total < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % total), 2500);
    return () => clearInterval(id);
  }, [total]);

  useLenis(({ scroll }) => {
    const y = window.innerWidth >= 1024 ? Math.min(scroll, 700) : 0;
    title.current?.style.setProperty("--shift", `${y * 0.12}px`);
  });

  return (
    <section className="wrap overflow-x-clip pb-20 pt-16 lg:pb-28 lg:pt-28">
      <h1 ref={title} className="text-[clamp(2.5rem,9vw,8rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-navy">
        <span className="block translate-x-[calc(var(--shift,0px)*-0.5)]">{home.heroPrefix}</span>

        <span className="block translate-x-[var(--shift,0px)] text-brand lg:pl-[12%]">
          {/* semua kata ditumpuk, hanya yang aktif terlihat */}
          <span className="-mb-[0.15em] grid overflow-hidden pb-[0.15em]">
            {businesses.map((b, i) => {
              const isActive = i === active % total;
              const isPrevious = i === (active - 1 + total) % total;
              return (
                <span
                  key={`${b}-${i}`}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 ${
                    isActive
                      ? "translate-y-0 opacity-100 blur-0 transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
                      : isPrevious
                        ? "-translate-y-full opacity-0 blur-md transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
                        : "translate-y-full opacity-0 blur-md"
                  }`}
                >
                  {b} {home.heroOwner}
                </span>
              );
            })}
          </span>
        </span>

        <span className="block translate-x-[calc(var(--shift,0px)*0.35)]">{home.heroSuffix}</span>
      </h1>

      <div className="mt-14 flex flex-col gap-8 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
        <p className="lead max-w-xl">{home.heroSubtitle}</p>
        <div className="flex flex-wrap items-center gap-6">
          <WaLink
            href={waUrl(settings, "Halo DevOz! Aku mau konsultasi website untuk bisnisku.")}
            label="Hero WA Button"
            className="btn-primary"
          >
            <FaWhatsapp size={18} /> {home.primaryCta}
          </WaLink>
          <Link href="/portfolio" className="font-medium text-brand underline underline-offset-4">
            {home.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}