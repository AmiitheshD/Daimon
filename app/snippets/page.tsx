import { getSnippets } from "@/lib/queries";
import SnippetCard from "@/components/SnippetCard";
import SectionHeader from "@/components/SectionHeader";
import EmptyState from "@/components/EmptyState";

export default async function SnippetsPage() {
  const snippets = await getSnippets();

  return (
    <div className="fade-in mx-auto max-w-2xl px-6 py-16 sm:py-20">
      <SectionHeader
        eyebrow="Notes"
        title="Snippets"
        description="Short, unfinished thoughts — not every idea needs a full article."
      />
      {snippets.length === 0 ? (
        <EmptyState message="No snippets posted yet." />
      ) : (
        <div>
          {snippets.map((snippet) => (
            <SnippetCard key={snippet.id} snippet={snippet} />
          ))}
        </div>
      )}
    </div>
  );
}
