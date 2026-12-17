import Rich from "@/components/Rich";

export default function PageHero({ eyebrow, title, desc }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-brand/10 blur-[110px]" />
      <div className="wrap pb-14 pt-16 md:pb-20 md:pt-24">
        <p className="rise label flex items-center gap-2"><span className="h-1.5 w-1.5 bg-brand" /> {eyebrow}</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="rise h-display [animation-delay:120ms] lg:col-span-8"><Rich text={title} /></h1>
          {desc && <p className="rise lead [animation-delay:260ms] lg:col-span-4 lg:pb-3">{desc}</p>}
        </div>
      </div>
    </section>
  );
}