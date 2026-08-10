import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/types";
import { formatDate } from "@/lib/format";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group grid grid-cols-1 gap-6 border-b border-line py-8 first:pt-0 last:border-none sm:grid-cols-[1fr_220px]"
    >
      <div className="order-2 sm:order-1">
        <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-soft">
          <span>{article.author}</span>
          <span aria-hidden>·</span>
          <time>{formatDate(article.published_at)}</time>
        </div>
        <h2 className="font-display text-2xl font-semibold text-ink transition-colors group-hover:text-moss-deep">
          {article.title}
        </h2>
        {article.dek && (
          <p className="mt-3 text-ink-soft leading-relaxed">{article.dek}</p>
        )}
        {article.tags && article.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-clay"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      {article.cover_image_url && (
        <div className="order-1 aspect-[4/3] overflow-hidden rounded-sm bg-paper-raised sm:order-2">
          <Image
            src={article.cover_image_url}
            alt=""
            width={440}
            height={330}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      )}
    </Link>
  );
}
