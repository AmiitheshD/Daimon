import { getSpotlights } from "@/lib/queries";
import SpotlightCard from "@/components/SpotlightCard";
import SectionHeader from "@/components/SectionHeader";
import EmptyState from "@/components/EmptyState";

export default async function SpotlightsPage() {
  const spotlights = await getSpotlights();

  return (
    <div className="fade-in mx-auto max-w-2xl px-6 py-16 sm:py-20">
      <SectionHeader
        eyebrow="People"
        title="Spotlights"
        description="People worth knowing, in their own words and ours."
      />
      {spotlights.length === 0 ? (
        <EmptyState message="No spotlights posted yet." />
      ) : (
        <div>
          {spotlights.map((spotlight) => (
            <SpotlightCard key={spotlight.id} spotlight={spotlight} />
          ))}
        </div>
      )}
    </div>
  );
}
