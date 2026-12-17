import Reveal from "@/components/Reveal";
import Rich from "@/components/Rich";

export default function SectionHeader({ eyebrow, title, desc }) {
  return (
    <div className="mb-12 max-w-2xl md:mb-16">
      <Reveal>
        {eyebrow && <p className="label">{eyebrow}</p>}
        <h2 className="h-section mt-4"><Rich text={title} /></h2>
      </Reveal>
      {desc && <Reveal delay={0.12}><p className="lead mt-5">{desc}</p></Reveal>}
    </div>
  );
}