import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import WaLink from "@/components/WaLink";
import Rich from "@/components/Rich";
import { waUrl } from "@/lib/wa";

export default function CTA({ title, desc, settings }) {
  return (
    <section className="wrap-wide pb-20 md:pb-28">
      <div className="relative overflow-hidden rounded-[20px] bg-navy">
        <div aria-hidden className="bg-grid-dark absolute inset-0" />
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/40 blur-[110px]" />
        <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-12 lg:items-end lg:p-20">
          <div className="lg:col-span-8">
            <p className="label text-softblue/70">Mulai dari sini</p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white md:text-6xl"><Rich text={title} className="text-softblue" /></h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-softblue/70 md:text-lg">{desc}</p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
            <WaLink
              href={waUrl(settings, "Halo DevOz, aku mau konsultasi soal website nih.")}
              label="CTA Banner WA" category="CTA Banner"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-navy transition hover:bg-softblue sm:w-auto"
            >
              <FaWhatsapp size={18} /> Chat via WhatsApp
            </WaLink>
            <Link href="/paket" className="text-sm font-medium text-softblue/80 transition hover:text-white">Lihat paket & harga →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
