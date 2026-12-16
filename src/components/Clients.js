import Image from "next/image";

export default function Clients({ clients }) {
  if (!clients?.length) return null;
  return (
    <section className="border-y border-line">
      <div className="wrap flex flex-col gap-5 py-9 md:flex-row md:items-center md:gap-12">
        <p className="label shrink-0 text-ink2">Dipercaya oleh</p>
        <div aria-hidden className="hidden h-px w-16 bg-line md:block" />
        <div className="flex flex-wrap items-center gap-x-12 gap-y-4">
          {clients.map((c) => {
            const inner = c.logo ? (
              <Image src={c.logo} alt={c.name} width={160} height={40} className="h-9 w-auto object-contain opacity-80 transition hover:opacity-100" />
            ) : (
              <span className="text-2xl font-semibold tracking-tight text-navy/80 transition hover:text-brand">{c.name}</span>
            );
            return c.url ? <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer">{inner}</a> : <div key={c.name}>{inner}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
