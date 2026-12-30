export default function SectionHeader({ id, title, subtitle }: { id: string; title: string; subtitle: string }) {
  return (
    <div className="mb-10 flex flex-col gap-3 border-b border-line pb-6 md:mb-14">
      <h2 id={id} className="text-balance text-3xl font-light tracking-tight text-ink md:text-5xl">
        {title}
      </h2>
      <p className="text-pretty max-w-xl leading-relaxed text-muted">{subtitle}</p>
    </div>
  );
}
