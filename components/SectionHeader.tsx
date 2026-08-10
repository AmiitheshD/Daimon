export default function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12">
      <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-moss-deep">
        <span aria-hidden>◆</span>
        <span>{eyebrow}</span>
      </div>
      <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mt-4 max-w-xl font-body text-lg text-ink-soft">
          {description}
        </p>
      )}
    </div>
  );
}
