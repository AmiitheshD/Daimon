import Link from "next/link";
import {
  getArticles,
  getSnippets,
  getSpotlights,
  getResources,
} from "@/lib/queries";
import ArticleCard from "@/components/ArticleCard";
import SnippetCard from "@/components/SnippetCard";
import SpotlightCard from "@/components/SpotlightCard";
import ResourceCard from "@/components/ResourceCard";
import EmptyState from "@/components/EmptyState";

export default async function Home() {
  const [articles, snippets, spotlights, resources] = await Promise.all([
    getArticles(),
    getSnippets(),
    getSpotlights(),
    getResources(),
  ]);

  const hasAnyContent =
    articles.length || snippets.length || spotlights.length || resources.length;

  return (
    <div className="fade-in">
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-28">
        <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-moss-deep">
          <span aria-hidden>◆</span>
          <span>A running record</span>
        </div>
        <h1 className="max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-6xl">
          What we&apos;re writing,
          <br />
          <span className="italic text-moss-deep">reading, and noticing.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-ink-soft leading-relaxed">
          Daimon is a shared journal — essays, short notes, people worth
          knowing, and the things we&apos;re reading elsewhere.
        </p>
      </section>

      {!hasAnyContent && (
        <section className="mx-auto max-w-5xl px-6 pb-24">
          <EmptyState message="The journal is empty for now — the first post will show up right here." />
        </section>
      )}

      {/* Latest articles */}
      {articles.length > 0 && (
        <section className="mx-auto max-w-5xl px-6 py-16">
          <FeedHeading eyebrow="Writing" title="Latest articles" href="/articles" />
          <div>
            {articles.slice(0, 3).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      <div className="daemon-rule mx-auto max-w-5xl px-6" />

      {/* Spotlight + snippets side by side */}
      <section className="mx-auto grid max-w-5xl gap-16 px-6 py-16 lg:grid-cols-[1fr_1fr]">
        {spotlights.length > 0 && (
          <div>
            <FeedHeading
              eyebrow="People"
              title="Recent spotlight"
              href="/spotlights"
            />
            <SpotlightCard spotlight={spotlights[0]} />
          </div>
        )}
        {snippets.length > 0 && (
          <div>
            <FeedHeading eyebrow="Notes" title="Snippets" href="/snippets" />
            {snippets.slice(0, 3).map((snippet) => (
              <SnippetCard key={snippet.id} snippet={snippet} />
            ))}
          </div>
        )}
      </section>

      {/* Resources */}
      {resources.length > 0 && (
        <section className="mx-auto max-w-5xl px-6 py-16">
          <FeedHeading
            eyebrow="Elsewhere"
            title="What we're reading"
            href="/resources"
          />
          <div>
            {resources.slice(0, 4).map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function FeedHeading({
  eyebrow,
  title,
  href,
}: {
  eyebrow: string;
  title: string;
  href: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between">
      <div>
        <div className="mb-2 font-mono text-xs uppercase tracking-widest text-clay">
          {eyebrow}
        </div>
        <h2 className="font-display text-2xl font-semibold text-ink">
          {title}
        </h2>
      </div>
      <Link
        href={href}
        className="font-mono text-xs uppercase tracking-widest text-ink-soft transition-colors hover:text-moss-deep"
      >
        View all →
      </Link>
    </div>
  );
}
