import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import Rich from "@/components/Rich";

export default function FeaturedWork({ projects }) {
  const picks = [...projects].sort((a, b) => (a.type === "client" ? -1 : 1) - (b.type === "client" ? -1 : 1)).slice(0, 3);
  return (
    <section className="section-y bg-surface">
      <div className="wrap-wide">
        <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label">( 02 ) Karya pilihan</p>
            <h2 className="h-section mt-4"><Rich text="Hasil kerja yang *ngomong sendiri*." /></h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="lead">Sebagian project yang pernah kami bangun, dari klien beneran sampai eksplorasi desain.</p>
            <Link href="/portfolio" className="mt-4 inline-block text-sm font-semibold text-brand hover:text-navy">Semua project →</Link>
          </div>
        </div>
        <Reveal>{picks[0] && <ProjectCard project={picks[0]} n={1} feature />}</Reveal>
        {picks.length > 1 && (
          <div className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-24">
            {picks.slice(1).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08} className={i === 1 ? "md:mt-20" : ""}>
                <ProjectCard project={p} n={i + 2} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
