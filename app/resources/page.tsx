import { getResources } from "@/lib/queries";
import SectionHeader from "@/components/SectionHeader";
import ResourceList from "@/components/ResourceList";

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <div className="fade-in mx-auto max-w-2xl px-6 py-16 sm:py-20">
      <SectionHeader
        eyebrow="Elsewhere"
        title="Resources"
        description="Podcasts, videos, and articles worth your time."
      />
      <ResourceList resources={resources} />
    </div>
  );
}
