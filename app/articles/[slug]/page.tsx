import { notFound } from "next/navigation";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getArticleBySlug } from "@/lib/queries";
import { formatDate } from "@/lib/format";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) notFound();

  return (
    <article className="fade-in mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-soft">
        <span>{article.author}</span>
        <span aria-hidden>·</span>
        <time>{formatDate(article.published_at)}</time>
      </div>
      <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
        {article.title}
      </h1>
      {article.dek && (
        <p className="mt-5 text-xl text-ink-soft leading-relaxed">
          {article.dek}
        </p>
      )}
      {article.tags && article.tags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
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
      {article.cover_image_url && (
        <div className="mt-10 aspect-[16/9] overflow-hidden rounded-sm bg-paper-raised">
          <Image
            src={article.cover_image_url}
            alt=""
            width={900}
            height={506}
            className="h-full w-full object-cover"
            priority
          />
        </div>
      )}
      <div className="prose-daimon mt-10">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {article.body}
        </ReactMarkdown>
      </div>
    </article>
  );
}
