import { FaWhatsapp } from "react-icons/fa";
import WaLink from "@/components/WaLink";
import { waUrl } from "@/lib/wa";

export default function FloatingWA({ settings }) {
  return (
    <WaLink
      href={waUrl(settings, "Halo DevOz! Aku mau bikin website, bisa dibantu?")}
      label="Floating WA" category="CTA Floating" aria-label="Chat via WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-navy/20 transition hover:scale-105"
    >
      <FaWhatsapp size={24} />
    </WaLink>
  );
}
