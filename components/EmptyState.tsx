export default function EmptyState({
  message = "Nothing here yet — check back soon.",
}: {
  message?: string;
}) {
  return (
    <div className="rounded-sm border border-dashed border-line px-8 py-16 text-center">
      <p className="font-display text-lg italic text-ink-soft">{message}</p>
    </div>
  );
}
