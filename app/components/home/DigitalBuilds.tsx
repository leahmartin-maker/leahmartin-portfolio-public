import Image from 'next/image';
import Link from 'next/link';
import SectionHeader from './SectionHeader';
import { DIGITAL_BUILDS } from '../../data/home-content';

export default function DigitalBuilds() {
  return (
    <section id="digital" aria-labelledby="digital-title" className="scroll-mt-16 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="digital-title"
          title="Digital & AR Builds"
          subtitle="Interactive web experiences and augmented reality that bring physical art to life."
        />
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {DIGITAL_BUILDS.map((b) => (
            <Link
              key={b.title}
              href={b.href}
              className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-muted"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                <Image
                  src={b.image}
                  alt={b.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col gap-2 p-6">
                <h3 className="flex items-center justify-between text-xl font-light tracking-tight text-ink">
                  {b.title}
                  <span aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-1">
                    {'→'}
                  </span>
                </h3>
                <p className="text-pretty leading-relaxed text-muted">{b.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
