import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const meta = (p, n) => `${String(n).padStart(2, "0")} — ${p.type === "client" ? "Client project" : "Konsep"}`;

export default function ProjectCard({ project: p, n = 1, feature = false }) {
  const img = (sizes, ratio) => (
    <div className={`relative overflow-hidden rounded-2xl border border-line bg-canvas ${ratio}`}>
      <Image src={p.image} alt={`${p.title} - ${p.category}`} fill sizes={sizes} className="object-cover transition duration-700 group-hover:scale-[1.03]" />
    </div>
  );

  if (feature) {
    return (
      <Link href={`/project/${p.slug}`} className="group grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">{img("(min-width: 1024px) 66vw, 100vw", "aspect-[16/10]")}</div>
        <div className="lg:col-span-4 lg:pb-2">
          <p className="label text-ink2">{meta(p, n)}</p>
          <p className="mt-6 font-mono text-xs text-mute">{p.category}</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-navy transition group-hover:text-brand md:text-4xl">{p.title}</h3>
          <p className="mt-4 line-clamp-3 leading-relaxed text-ink2">{p.description}</p>
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">Lihat studi kasus <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/project/${p.slug}`} className="group block">
      {img("(min-width: 768px) 50vw, 100vw", "aspect-[4/3]")}
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="label text-ink2">{meta(p, n)} · <span className="text-mute">{p.category}</span></p>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-navy transition group-hover:text-brand">{p.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink2">{p.description}</p>
        </div>
        <ArrowUpRight className="mt-1 shrink-0 text-mute transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
      </div>
    </Link>
  );
}
