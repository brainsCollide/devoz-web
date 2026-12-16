import Link from "next/link";
import { FaWhatsapp, FaEnvelope, FaInstagram } from "react-icons/fa";
import { waUrl } from "@/lib/wa";

const nav = [
  { label: "Tentang", href: "/tentang" },
  { label: "Layanan", href: "/layanan" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Paket & harga", href: "/paket" },
  { label: "Kontak", href: "/kontak" },
];

export default function Footer({ settings }) {
  const link = "inline-flex items-center gap-2.5 text-sm text-ink2 transition hover:text-brand";
  return (
    <footer className="overflow-hidden border-t border-line bg-white">
      <div className="wrap grid gap-12 pt-16 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-5">
          <p className="text-xl font-semibold tracking-tight text-navy">Dev<span className="text-brand">.Oz</span></p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink2">{settings.tagline}</p>
          <p className="label mt-6 text-mute">Independent digital studio · Indonesia</p>
        </div>
        <div className="md:col-span-3 md:col-start-7">
          <p className="label text-mute">Halaman</p>
          <nav className="mt-5 flex flex-col gap-3">
            {nav.map((i) => <Link key={i.href} href={i.href} className="text-sm text-ink2 transition hover:text-brand">{i.label}</Link>)}
          </nav>
        </div>
        <div className="md:col-span-3">
          <p className="label text-mute">Kontak</p>
          <div className="mt-5 flex flex-col gap-3">
            <a href={waUrl(settings)} target="_blank" rel="noopener noreferrer" className={link}><FaWhatsapp /> +{settings.whatsapp}</a>
            <a href={`mailto:${settings.email}`} className={link}><FaEnvelope /> {settings.email}</a>
            {settings.instagram && <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className={link}><FaInstagram /> Instagram</a>}
          </div>
        </div>
      </div>
      <div aria-hidden className="mt-10 select-none whitespace-nowrap text-center text-[26vw] font-semibold leading-[0.8] tracking-[-0.06em] text-canvas md:text-[19rem]">Dev.Oz</div>
      <div className="border-t border-line py-5 text-center font-mono text-[11px] text-mute">© {new Date().getFullYear()} DevOz. All rights reserved.</div>
    </footer>
  );
}
