import Rich from "@/components/Rich";

export default function SectionHeader({ eyebrow, title, desc }) {
  return (
    <div className="mb-12 max-w-2xl md:mb-16">
      {eyebrow && <p className="label">{eyebrow}</p>}
      <h2 className="h-section mt-4"><Rich text={title} /></h2>
      {desc && <p className="lead mt-5">{desc}</p>}
    </div>
  );
}
