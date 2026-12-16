import Link from "next/link";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ServicesList({ services, categories }) {
  return (
    <section className="section-y">
      <div className="wrap divide-y divide-line border-y border-line">
        {services.map((s, i) => {
          const price = categories.find((c) => c.name === s.packageCategory)?.packages?.[0]?.price;
          return (
            <Reveal key={s.title}>
              <div className="grid gap-8 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
                <span className="font-mono text-sm text-mute lg:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <div className="lg:col-span-6">
                  <p className="label">{s.eyebrow}</p>
                  <h2 className="mt-3 text-4xl font-semibold tracking-[-0.035em] text-navy md:text-5xl">{s.title}</h2>
                  <p className="lead mt-5 max-w-lg">{s.description}</p>
                </div>
                <div className="flex flex-col justify-between gap-8 lg:col-span-4 lg:col-start-9">
                  <ul className="space-y-3.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-ink"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-canvas text-brand"><Check size={12} strokeWidth={3} /></span>{p}</li>
                    ))}
                  </ul>
                  {price && (
                    <div>
                      <p className="label text-mute">Mulai dari</p>
                      <p className="mt-1 text-3xl font-semibold tracking-tight text-navy">{price}</p>
                      <Link href="/paket" className="btn-ghost mt-4">Lihat paket →</Link>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
