"use client";

import { useState } from "react";
import { motion, AnimatePresence, MotionConfig, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import WaLink from "@/components/WaLink";
import { waUrl } from "@/lib/wa";

const nav = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/tentang" },
  { label: "Layanan", href: "/layanan" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Paket", href: "/paket" },
  { label: "Kontak", href: "/kontak" },
];

const item = {
  hide: { opacity: 0, y: 24, filter: "blur(6px)", transition: { duration: 0.2 } },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Header({ settings }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  const active = (href) => pathname === href || pathname.startsWith(href + "/") || (href === "/portfolio" && pathname.startsWith("/project"));
  const cta = waUrl(settings, "Halo DevOz, aku mau konsultasi gratis soal website.");

  return (
    <header className={`sticky top-0 z-50 border-b bg-white/85 backdrop-blur-xl transition-shadow duration-500 ${scrolled ? "border-line shadow-[0_10px_30px_-18px_rgba(10,30,80,0.25)]" : "border-transparent"}`}>
      <div className={`wrap flex items-center justify-between transition-[height] duration-500 ${scrolled ? "h-[60px]" : "h-[76px]"}`}>
        <Link href="/" onClick={() => setOpen(false)} aria-label="DevOz, ke beranda" className="group flex items-center gap-2.5">
          {settings.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={settings.logo} alt="DevOz" className="h-9 w-auto max-w-[180px] object-contain" />
          ) : (
            <>
          <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-navy font-mono text-[13px] font-semibold text-white transition group-hover:bg-brand">D<span className="text-softblue">.</span></span>
          <span className="text-[17px] font-semibold tracking-tight text-navy">Dev<span className="text-brand">.Oz</span></span>
            </>
          )}
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((i) => (
            <Link key={i.href} href={i.href} className={`relative rounded-lg whitespace-nowrap px-2.5 py-2 text-[13.5px] lg:px-3.5 font-medium transition-colors ${active(i.href) ? "text-brand" : "text-ink2 hover:text-navy"}`}>
              {active(i.href) && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-lg bg-canvas" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{i.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <WaLink href={cta} label="Navbar WA Button" category="CTA Navbar" className="hidden items-center gap-1.5 rounded-[10px] bg-navy px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-brand md:inline-flex">
            Mulai project <ArrowUpRight size={15} />
          </WaLink>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-10 w-10 items-center justify-center rounded-lg text-navy md:hidden">
            {/* dua garis yang melipat jadi X */}
            <span aria-hidden className="relative block h-3 w-6">
              <span className={`absolute left-0 h-[2px] w-6 rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute right-0 h-[2px] rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${open ? "top-[5px] w-6 -rotate-45" : "top-[10px] w-4"}`} />
            </span>
          </button>
        </div>
      </div>

      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
              className="overflow-hidden border-t border-line bg-white md:hidden"
            >
              <motion.nav
                initial="hide"
                animate="show"
                exit="hide"
                variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } }, hide: { transition: { staggerChildren: 0.025, staggerDirection: -1 } } }}
                className="wrap flex max-h-[calc(100dvh-76px)] flex-col overflow-y-auto py-2"
              >
                {nav.map((i, n) => (
                  <motion.div key={i.href} variants={item} className="border-b border-line">
                    <Link href={i.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4">
                      <span className="font-mono text-xs text-mute">{String(n + 1).padStart(2, "0")}</span>
                      <span className={`text-2xl font-semibold tracking-tight ${active(i.href) ? "text-brand" : "text-navy"}`}>{i.label}</span>
                    </Link>
                  </motion.div>
                ))}
                <motion.div variants={item} className="pb-4 pt-5">
                  <WaLink href={cta} label="Navbar Mobile WA Button" category="CTA Navbar" className="btn-primary w-full">Mulai project</WaLink>
                </motion.div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </header>
  );
}