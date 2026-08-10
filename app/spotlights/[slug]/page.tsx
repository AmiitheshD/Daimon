import { notFound } from "next/navigation";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getSpotlightBySlug } from "@/lib/queries";
import { formatDate } from "@/lib/format";

export default async function SpotlightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spotlight = await getSpotlightBySlug(slug);

  if (!spotlight) notFound();

  return (
    <article className="fade-in mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <div className="flex flex-col items-center text-center">
        <div className="mb-6 h-32 w-32 overflow-hidden rounded-full bg-paper-raised ring-1 ring-line">
          {spotlight.photo_url ? (
            <Image
              src={spotlight.photo_url}
              alt=""
              width={128}
              height={128}
              className="h-full w-full object-cover"
              priority
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-display text-3xl text-ink-soft">
              {spotlight.name.charAt(0)}
            </div>
          )}
        </div>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">
          {spotlight.name}
        </h1>
        {spotlight.role && (
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-clay">
            {spotlight.role}
          </p>
        )}
        <div className="mt-4 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-soft">
          <span>Written by {spotlight.author}</span>
          <span aria-hidden>·</span>
          <time>{formatDate(spotlight.published_at)}</time>
        </div>
      </div>
      <div className="prose-daimon mx-auto mt-12 max-w-2xl">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {spotlight.body}
        </ReactMarkdown>
      </div>
    </article>
  );
}
