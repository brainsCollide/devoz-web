"use client";

import { useMemo, useState } from "react";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";

const types = [{ l: "Semua", v: "all" }, { l: "Client", v: "client" }, { l: "Konsep", v: "concept" }];

export default function PortfolioGrid({ projects }) {
  const [type, setType] = useState("all");
  const [cat, setCat] = useState("Semua");
  const cats = useMemo(() => ["Semua", ...new Set(projects.map((p) => p.category))], [projects]);
  const shown = projects.filter((p) => (type === "all" || p.type === type) && (cat === "Semua" || p.category === cat));

  return (
    <section className="section-y">
      <div className="wrap-wide">
        <div className="mb-14 flex flex-col gap-5 border-b border-line pb-5 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-6">
            {types.map((t) => (
              <button key={t.v} onClick={() => setType(t.v)} className={`relative pb-1 font-mono text-xs uppercase tracking-wider transition ${type === t.v ? "text-brand after:absolute after:inset-x-0 after:-bottom-[21px] after:h-0.5 after:bg-brand" : "text-mute hover:text-navy"}`}>{t.l}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`rounded-lg border px-3.5 py-1.5 text-[13px] font-medium transition ${cat === c ? "border-navy bg-navy text-white" : "border-line text-ink2 hover:border-navy"}`}>{c}</button>
            ))}
          </div>
        </div>

        {shown.length ? (
          <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.1} className={i % 3 === 1 ? "lg:mt-16" : i % 3 === 2 ? "lg:mt-8" : ""}><ProjectCard project={p} n={i + 1} /></Reveal>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="font-semibold text-navy">Belum ada project di kategori ini.</p>
            <p className="mt-1 text-sm text-ink2">Coba pilih kategori lain.</p>
          </div>
        )}
      </div>
    </section>
  );
}