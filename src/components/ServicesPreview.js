import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import Rich from "@/components/Rich";

export default function ServicesPreview({ services, categories }) {
  return (
    <section className="section-y">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="label">( 01 ) Layanan</p>
            <h2 className="h-section mt-4"><Rich text="Pilih jalur yang pas sama *bisnismu*." /></h2>
            <p className="lead mt-5">Dari yang baru mulai sampai bisnis yang udah jalan, ada formatnya.</p>
            <Link href="/layanan" className="btn-ghost mt-8">Semua layanan →</Link>
          </div>
        </div>
        <Reveal className="lg:col-span-8">
          <ol className="border-t border-line">
            {services.map((s, i) => {
              const price = categories.find((c) => c.name === s.packageCategory)?.packages?.[0]?.price;
              return (
                <li key={s.title}>
                  <Link href="/layanan" className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 border-b border-line py-8 md:gap-8">
                    <span className="pt-2 font-mono text-sm text-mute">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-navy transition group-hover:text-brand md:text-3xl">{s.title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink2 md:text-base">{s.description}</p>
                    </div>
                    <div className="flex items-start gap-5 text-right">
                      {price && <div className="hidden sm:block"><p className="font-mono text-[11px] uppercase tracking-wider text-mute">Mulai dari</p><p className="mt-1 font-semibold text-navy">{price}</p></div>}
                      <ArrowUpRight className="mt-1.5 text-mute transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
