import type { Snippet } from "@/lib/types";
import { formatDate } from "@/lib/format";

export default function SnippetCard({ snippet }: { snippet: Snippet }) {
  return (
    <div className="border-b border-line py-8 first:pt-0 last:border-none">
      <p className="font-display text-xl italic leading-relaxed text-ink">
        “{snippet.body}”
      </p>
      <div className="mt-4 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-soft">
        <span>{snippet.author}</span>
        <span aria-hidden>·</span>
        <time>{formatDate(snippet.published_at)}</time>
      </div>
    </div>
  );
}
