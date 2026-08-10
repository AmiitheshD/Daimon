import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-32 text-center">
      <div className="mb-4 font-mono text-xs uppercase tracking-widest text-moss-deep">
        ◆ Not found
      </div>
      <h1 className="font-display text-3xl font-semibold text-ink">
        This page hasn&apos;t been written yet.
      </h1>
      <Link
        href="/"
        className="mt-6 font-mono text-xs uppercase tracking-widest text-ink-soft hover:text-moss-deep"
      >
        ← Back home
      </Link>
    </div>
  );
}
