type SectionProps = {
  id: string;
  label: string;
  children: React.ReactNode;
};

export const Section = ({ id, label, children }: SectionProps) => (
  <section id={id} className="grid gap-6 md:grid-cols-[10rem_1fr] md:gap-10">
    <h2 className="font-mono text-[13px] text-text-muted md:pt-1">{label}</h2>
    <div className="min-w-0">{children}</div>
  </section>
);
