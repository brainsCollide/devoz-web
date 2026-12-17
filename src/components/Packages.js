"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import WaLink from "@/components/WaLink";
import { waUrl } from "@/lib/wa";

export default function Packages({ categories, settings }) {
  const [active, setActive] = useState(categories[0]?.name);
  const cat = categories.find((c) => c.name === active) || categories[0];

  return (
    <section className="section-y">
      <div className="wrap">
        <div className="mb-12 flex gap-8 overflow-x-auto border-b border-line">
          {categories.map((c) => (
            <button key={c.name} onClick={() => setActive(c.name)} className={`relative shrink-0 pb-4 font-mono text-xs uppercase tracking-wider transition ${cat.name === c.name ? "text-brand after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-brand" : "text-mute hover:text-navy"}`}>{c.name}</button>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {cat.packages.map((pkg, i) => {
            const hl = pkg.highlight;
            const head = pkg.features.slice(0, 6);
            const rest = pkg.features.slice(6);
            const li = (f) => (
              <li key={f} className="flex items-start gap-3">
                <Check size={16} className={`mt-0.5 shrink-0 ${hl ? "text-softblue" : "text-brand"}`} />
                <span className={hl ? "text-softblue/85" : "text-ink"}>{f}</span>
              </li>
            );
            return (
              <div key={`${cat.name}-${pkg.name}`} style={{ animationDelay: `${i * 100}ms` }} className={`rise transition-shadow duration-500 hover:shadow-xl relative flex flex-col overflow-hidden rounded-[20px] p-8 ${hl ? "bg-navy text-white" : "border border-line bg-white"}`}>
                {hl && <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/50 blur-[70px]" />}
                <div className="relative flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{pkg.name}</h3>
                  {hl && <span className="rounded-md bg-brand px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">Paling laris</span>}
                </div>
                <p className={`relative mt-2 min-h-[3.5rem] text-sm leading-relaxed ${hl ? "text-softblue/70" : "text-ink2"}`}>{pkg.desc}</p>
                <p className="relative mt-6 text-4xl font-semibold tracking-[-0.03em]">{pkg.price}</p>
                <WaLink
                  href={waUrl(settings, `Halo DevOz, aku tertarik paket ${pkg.name} (${cat.name}) ${pkg.price}. Bisa jelasin lebih detail?`)}
                  label={`CTA Paket ${pkg.name}`} category="CTA Packages"
                  className={`relative mt-6 inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold transition active:scale-[0.98] ${hl ? "bg-white text-navy hover:bg-softblue" : "bg-brand text-white hover:bg-navy"}`}
                >
                  Tanya paket ini
                </WaLink>
                <ul className="relative mt-8 space-y-3 text-sm">{head.map(li)}</ul>
                {rest.length > 0 && (
                  <details className="relative mt-3 text-sm">
                    <summary className={`cursor-pointer list-none font-semibold [&::-webkit-details-marker]:hidden ${hl ? "text-softblue" : "text-brand"}`}>+ {rest.length} fitur lainnya</summary>
                    <ul className="mt-3 space-y-3">{rest.map(li)}</ul>
                  </details>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}