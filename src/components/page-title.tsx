export function PageTitle({ title, lead }: { title: string; lead?: string }) {
  return (
    <section className="border-b border-line bg-gradient-to-br from-brand-soft/70 to-ground">
      <div className="wrap py-9 md:py-14">
        <h1 className="text-[clamp(2rem,6vw,4rem)] font-semibold text-navy">{title}</h1>
        {lead && <p className="mt-3 max-w-xl text-base leading-relaxed text-muted md:text-lg">{lead}</p>}
      </div>
    </section>
  );
}
