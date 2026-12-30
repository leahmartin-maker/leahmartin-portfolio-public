import Image from 'next/image';
import { HERO_IMAGE } from '../../data/home-content';

export default function Hero() {
  return (
    <section aria-label="The Art of Leah Grundhauser" className="relative h-[calc(100svh-4rem)] w-full bg-charcoal">
      <div className="relative h-full w-full px-4 pb-24 pt-6 md:px-10 md:pt-10">
        <div className="relative h-full w-full">
          <Image
            src={HERO_IMAGE}
            alt="The Art of Leah Grundhauser — collage of paintings and murals"
            fill
            priority
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-contain"
          />
        </div>
      </div>

      <a
        href="#collections"
        className="group absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-ink"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span aria-hidden="true" className="relative h-8 w-px overflow-hidden bg-line">
          <span className="absolute left-0 top-0 h-3 w-px animate-[scroll-cue_1.8s_ease-in-out_infinite] bg-ink" />
        </span>
      </a>
    </section>
  );
}
