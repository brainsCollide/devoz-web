"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import WaLink from "@/components/WaLink";
import { waUrl } from "@/lib/wa";

const nav = [
  { label: "Tentang", href: "/tentang" },
  { label: "Layanan", href: "/layanan" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Paket", href: "/paket" },
  { label: "Kontak", href: "/kontak" },
];

export default function Header({ settings }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href) => pathname === href || pathname.startsWith(href + "/") || (href === "/portfolio" && pathname.startsWith("/project"));
  const cta = waUrl(settings, "Halo DevOz, aku mau konsultasi gratis soal website.");

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/85 backdrop-blur-xl">
      <div className="wrap flex h-[68px] items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} aria-label="DevOz, ke beranda" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-navy font-mono text-[13px] font-semibold text-white transition group-hover:bg-brand">D<span className="text-softblue">.</span></span>
          <span className="text-[17px] font-semibold tracking-tight text-navy">Dev<span className="text-brand">.Oz</span></span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((i) => (
            <Link key={i.href} href={i.href} className={`rounded-lg px-3.5 py-2 text-[13.5px] font-medium transition ${active(i.href) ? "bg-canvas text-brand" : "text-ink2 hover:bg-surface hover:text-navy"}`}>
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <WaLink href={cta} label="Navbar WA Button" category="CTA Navbar" className="hidden items-center gap-1.5 rounded-[10px] bg-navy px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-brand md:inline-flex">
            Mulai project <ArrowUpRight size={15} />
          </WaLink>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-10 w-10 items-center justify-center rounded-lg text-navy md:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-white md:hidden">
          <nav className="wrap flex flex-col py-2">
            {nav.map((i, n) => (
              <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-line py-4">
                <span className="font-mono text-xs text-mute">{String(n + 1).padStart(2, "0")}</span>
                <span className={`text-xl font-semibold tracking-tight ${active(i.href) ? "text-brand" : "text-navy"}`}>{i.label}</span>
              </Link>
            ))}
            <WaLink href={cta} label="Navbar Mobile WA Button" category="CTA Navbar" className="btn-primary mt-5 mb-4 w-full">Mulai project</WaLink>
          </nav>
        </div>
      )}
    </header>
  );
}
