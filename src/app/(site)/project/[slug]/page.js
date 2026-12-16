import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ShareButtons from "@/components/ShareButtons";
import CTA from "@/components/CTA";
import { getProjects, getProject, getSettings } from "@/sanity/data";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return { title: "Project tidak ditemukan" };
  return {
    title: `${p.title} · ${p.category}`,
    description: p.description,
    alternates: { canonical: `/project/${p.slug}` },
    openGraph: { title: p.title, description: p.description, url: `/project/${p.slug}`, images: [{ url: p.image, width: 1200, height: 630, alt: p.title }], type: "website", locale: "id_ID" },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [p.image] },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const [p, settings] = await Promise.all([getProject(slug), getSettings()]);
  if (!p) notFound();

  const meta = [
    ["Kategori", p.category],
    ["Tipe", p.type === "client" ? "Client project" : "Konsep"],
    ["Layanan", p.services.join(", ") || "-"],
  ];

  return (
    <>
      <article className="pb-20 pt-10 md:pb-28">
        <div className="wrap">
          <Link href="/portfolio" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink2 transition hover:text-brand"><ArrowLeft size={14} /> Semua project</Link>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="h-display lg:col-span-8">{p.title}</h1>
            <p className="lead lg:col-span-4 lg:pb-3">{p.description}</p>
          </div>
          <dl className="mt-12 grid gap-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map(([k, v]) => (
              <div key={k}><dt className="label text-mute">{k}</dt><dd className="mt-2 text-sm font-medium text-navy">{v}</dd></div>
            ))}
            {p.liveUrl && (
              <div><dt className="label text-mute">Website</dt><dd className="mt-2"><a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-navy">Buka website <ArrowUpRight size={15} /></a></dd></div>
            )}
          </dl>
        </div>

        <div className="wrap-wide mt-10">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-line bg-canvas">
            <Image src={p.image} alt={`${p.title} - ${p.category}`} fill priority sizes="(min-width: 1320px) 1240px, 100vw" className="object-cover" />
          </div>
        </div>

        {p.studiKasus && (
          <div className="wrap mt-20 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="label">Studi kasus</p>
              {p.caseHeadline && <h2 className="mt-4 text-2xl font-semibold leading-snug tracking-[-0.02em] text-navy">{p.caseHeadline}</h2>}
              <div className="mt-6"><ShareButtons url={`https://www.dev-oz.com/project/${p.slug}`} title={`${p.title} - ${p.category} oleh DevOz`} description={p.description} /></div>
            </div>
            <p className="whitespace-pre-line text-lg leading-relaxed text-ink2 lg:col-span-8">{p.studiKasus}</p>
          </div>
        )}

        {p.gallery.length > 0 && (
          <div className="wrap-wide mt-20 grid gap-5 sm:grid-cols-2">
            {p.gallery.map((src, i) => (
              <div key={src} className={`relative overflow-hidden rounded-2xl border border-line bg-canvas ${i === 0 ? "aspect-[16/9] sm:col-span-2" : "aspect-[4/3]"}`}>
                <Image src={src} alt={`${p.title} - tampilan ${i + 1}`} fill sizes={i === 0 ? "100vw" : "(min-width: 640px) 50vw, 100vw"} className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </article>
      <CTA title="Mau website kayak gini buat bisnismu?" desc="Ceritain kebutuhanmu, nanti kita cari bentuk yang paling pas." settings={settings} />
    </>
  );
}
