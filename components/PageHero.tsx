export default function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="pattern-bg bg-brand py-10 text-center text-white sm:py-20">
      <div className="mx-auto max-w-3xl px-4">
        <h1 className="text-2xl font-bold sm:text-4xl">{title}</h1>
        <div className="mx-auto mt-4 h-1 w-16 rounded bg-gold" />
        <p className="mt-4 text-white/80">{subtitle}</p>
      </div>
    </section>
  );
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-8 text-center sm:mb-10">
      <h2 className="text-2xl font-bold text-brand-dark sm:text-3xl">{title}</h2>
      <div className="mx-auto mt-3 h-1 w-14 rounded bg-gold" />
      {subtitle && <p className="mt-3 text-gray-600">{subtitle}</p>}
    </div>
  );
}
