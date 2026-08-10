export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-1 px-6 py-10 text-center">
        <span className="font-display text-sm italic text-ink-soft">
          Daimon — a guiding voice, kept in writing.
        </span>
        <span className="font-mono text-[11px] uppercase tracking-widest text-ink-soft/70">
          © {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
