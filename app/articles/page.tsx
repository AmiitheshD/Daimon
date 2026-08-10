import { getArticles } from "@/lib/queries";
import ArticleCard from "@/components/ArticleCard";
import SectionHeader from "@/components/SectionHeader";
import EmptyState from "@/components/EmptyState";

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <div className="fade-in mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <SectionHeader
        eyebrow="Writing"
        title="Articles"
        description="Longer pieces — essays, arguments, and things worth sitting with."
      />
      {articles.length === 0 ? (
        <EmptyState message="No articles published yet." />
      ) : (
        <div>
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
