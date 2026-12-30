import SectionHeader from './SectionHeader';
import MuralMap from '../MuralMap';

export default function MapSection() {
  return (
    <section id="mural-map" aria-labelledby="mural-map-title" className="scroll-mt-16 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="mural-map-title" title="Mural Map" subtitle="Explore public murals across South Texas." />
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <MuralMap className="h-[70svh] min-h-[480px]" />
        </div>
      </div>
    </section>
  );
}
