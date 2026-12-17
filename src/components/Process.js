import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

export default function Process({ steps }) {
  return (
    <section className="section-y bg-canvas">
      <div className="wrap">
        <SectionHeader eyebrow="Cara kerja" title="Alurnya simpel, nggak pake *drama*." desc="Dari chat pertama sampai website live, kamu selalu tau lagi sampai mana." />
        <Reveal>
          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-8">
            <div aria-hidden className="absolute left-0 right-0 top-[5px] hidden h-px origin-left bg-softblue lg:block draw" />
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="relative block h-3 w-3 rounded-full bg-brand ring-4 ring-canvas" />
                <span className="mt-5 block font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink2">{s.desc}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}