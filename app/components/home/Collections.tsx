import Image from 'next/image';
import Link from 'next/link';
import SectionHeader from './SectionHeader';
import { COLLECTIONS } from '../../data/home-content';

export default function Collections() {
  return (
    <section id="collections" aria-labelledby="collections-title" className="scroll-mt-16 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="collections-title"
          title="Fine Art Collections"
          subtitle="Curated narrative realism collections painted in acrylic."
        />
        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 md:grid md grid-cols-2 md:gap-8 md:overflow-visible md:overflow-visible md:pb-0">
          {COLLECTIONS.map((c) => (
            <article key={c.title} className="flex min-w-[85%] shrink-0 snap-center flex-col overflow-hidden rounded-lg border border-line bg-surface">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                <Image
                  src={c.image}
                  alt={c.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6 md:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">{c.meta}</p>
                <h3 className="text-balance text-2xl font-light tracking-tight text-ink md:text-3xl">{c.title}</h3>
                <p className="text-pretty flex-1 leading-relaxed text-muted">{c.description}</p>
                <Link
                  href={c.href}
                  className="mt-3 inline-flex w-fit items-center gap-2 rounded-md border border-ink px-5 py-2.5 text-sm text-ink transition-colors hover:bg-ink hover:text-charcoal"
                >
                  {c.cta}
                  <span aria-hidden="true">{'→'}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
