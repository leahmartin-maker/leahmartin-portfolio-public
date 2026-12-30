import Navbar from '../components/Navbar';
import MuralMap from '../components/MuralMap';

export default function MuralsPage() {
  return (
    <div className="min-h-screen bg-charcoal text-ink">
      <Navbar />
      <header className="border-b border-line px-5 py-10 md:px-8">
        <h1 className="text-balance text-4xl font-light tracking-tight text-ink md:text-5xl">Mural Map</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          Explore public murals across South Texas. Select a sea turtle to see details and photos.
        </p>
      </header>
      <MuralMap />
    </div>
  );
}
