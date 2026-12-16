import Reveal from "@/components/Reveal";
import Rich from "@/components/Rich";
import SectionHeader from "@/components/SectionHeader";

const num = (i) => String(i + 1).padStart(2, "0");

export default function AboutContent({ about }) {
  return (
    <>
      <section className="section-y">
        <Reveal className="wrap grid gap-10 lg:grid-cols-12">
          <p className="label lg:col-span-3">Cerita kami</p>
          <div className="lg:col-span-9">
            <h2 className="h-section max-w-3xl"><Rich text={about.storyTitle} /></h2>
            <div className="mt-10 gap-10 space-y-6 leading-relaxed text-ink2 md:columns-2 md:space-y-0 [&>p]:mb-6 [&>p]:break-inside-avoid">
              {about.story.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="wrap">
        <Reveal className="grid border-y border-line md:grid-cols-3">
          {about.pillars.map((p, i) => (
            <div key={p.title} className="border-b border-line p-8 last:border-b-0 md:border-b-0 md:border-l md:first:border-l-0 md:p-10">
              <span className="font-mono text-sm text-brand">{num(i)}</span>
              <h3 className="mt-8 text-xl font-semibold tracking-tight text-navy">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink2">{p.desc}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="wrap-wide section-y">
        <Reveal className="relative overflow-hidden rounded-[20px] bg-navy">
          <div aria-hidden className="bg-grid-dark absolute inset-0" />
          <div aria-hidden className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand/40 blur-[110px]" />
          <div className="relative grid gap-12 p-8 md:p-14 lg:grid-cols-12 lg:p-20">
            <div className="lg:col-span-6">
              <p className="label text-softblue/70">Visi</p>
              <h3 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-white md:text-5xl">{about.visionTitle}</h3>
              <p className="mt-6 leading-relaxed text-softblue/70">{about.visionText}</p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="label text-softblue/70">Misi</p>
              <ol className="mt-5 divide-y divide-white/10">
                {about.mission.map((m, i) => (
                  <li key={m} className="flex gap-4 py-4">
                    <span className="pt-0.5 font-mono text-xs text-softblue/60">{num(i)}</span>
                    <span className="text-sm leading-relaxed text-softblue/85">{m}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-canvas section-y">
        <div className="wrap">
          <SectionHeader eyebrow="Nilai kami" title="Yang kami pegang tiap ngerjain *project*." />
          <Reveal className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <div key={v.title} className="border-t-2 border-brand pt-6">
                <span className="font-mono text-xs text-mute">{num(i)}</span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-navy">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink2">{v.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
