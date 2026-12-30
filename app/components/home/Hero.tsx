import Image from 'next/image';
import { HERO_IMAGE } from '../../data/home-content';

export default function Hero() {
  return (
    <section
      aria-label="The Art of Leah Grundhauser"
      className="flex w-full flex-col items-center gap-10 bg-charcoal px-4 pb-10 pt-6 md:px-10 md:pt-10"
    >
      <div className="w-full max-w-3xl">
        <Image
          src={HERO_IMAGE}
          alt="The Art of Leah Grundhauser — collage of paintings and murals"
          width={756}
          height={1344}
          priority
          sizes="(min-width: 768px) 768px, 100vw"
          className="h-auto w-full"
        />
      </div>

      <a
        href="#collections"
        className="group flex flex-col items-center gap-2 text-muted transition-colors hover:text-ink"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span aria-hidden="true" className="relative h-8 w-px overflow-hidden bg-line">
          <span className="absolute left-0 top-0 h-3 w-px animate-[scroll-cue_1.8s_ease-in-out_infinite] bg-ink" />
        </span>
      </a>
    </section>
  );
}
