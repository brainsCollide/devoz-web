export const metadata = {
  title: "Paket & Harga",
  description: "Paket pembuatan website DevOz dengan harga transparan: landing page, company profile, dan travel website.",
  alternates: { canonical: "/paket" },
};

import PageHero from "@/components/PageHero";
import Packages from "@/components/Packages";
import CTA from "@/components/CTA";
import { getHeading, getPackageCategories, getPackageNotes, getHome, getSettings } from "@/sanity/data";

export default async function Page() {
  const [h, categories, notes, home, settings] = await Promise.all([getHeading("paket"), getPackageCategories(), getPackageNotes(), getHome(), getSettings()]);
  return (
    <>
      <PageHero {...h} />
      <Packages categories={categories} settings={settings} />
      <section className="wrap pb-16 md:pb-24">
        <details className="rounded-2xl border border-line bg-surface p-6 md:p-8">
          <summary className="cursor-pointer text-sm font-semibold text-navy">Syarat & catatan paket</summary>
          <p className="mt-4 text-sm leading-relaxed text-ink2">{notes.hostingNote}</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink2">{(notes.terms || []).map((t) => <li key={t}>{t}</li>)}</ul>
        </details>
      </section>
      <CTA title={home.ctaTitle} desc={home.ctaDesc} settings={settings} />
    </>
  );
}
