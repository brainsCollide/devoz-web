import { Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import Rich from "@/components/Rich";

const Stars = ({ n = 5 }) => (
  <div className="flex gap-1">{Array.from({ length: n }).map((_, i) => <Star key={i} size={13} className="fill-brand text-brand" />)}</div>
);
const Who = ({ t }) => (
  <p className="mt-5 text-sm"><span className="font-semibold text-navy">{t.name}</span> <span className="font-mono text-xs text-mute">— {t.location}</span></p>
);

export default function Testimonials({ testimonials }) {
  const [first, ...rest] = testimonials.slice(0, 3);
  if (!first) return null;
  return (
    <section className="section-y bg-canvas">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label">( 03 ) Kata klien</p>
          <h2 className="h-section mt-4"><Rich text="Mereka udah ngerasain *bedanya*." /></h2>
        </div>
        <Reveal className="lg:col-span-8">
          <span aria-hidden className="font-mono text-7xl leading-none text-brand/30">“</span>
          <blockquote className="-mt-4 text-2xl font-medium leading-snug tracking-[-0.02em] text-navy md:text-[1.9rem]">{first.text}</blockquote>
          <div className="mt-6"><Stars n={first.rating || 5} /><Who t={first} /></div>
          {rest.length > 0 && (
            <div className="mt-12 grid gap-10 border-t border-softblue pt-10 sm:grid-cols-2">
              {rest.map((t) => (
                <figure key={t.name}>
                  <Stars n={t.rating || 5} />
                  <blockquote className="mt-4 leading-relaxed text-ink2">“{t.text}”</blockquote>
                  <Who t={t} />
                </figure>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
