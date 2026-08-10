"use client";

import { useState } from "react";
import type { Resource, ResourceType } from "@/lib/types";
import ResourceCard from "@/components/ResourceCard";
import EmptyState from "@/components/EmptyState";

const filters: { label: string; value: ResourceType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Articles", value: "article" },
  { label: "Videos", value: "video" },
  { label: "Podcasts", value: "podcast" },
];

export default function ResourceList({ resources }: { resources: Resource[] }) {
  const [active, setActive] = useState<ResourceType | "all">("all");

  const visible =
    active === "all" ? resources : resources.filter((r) => r.type === active);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setActive(f.value)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors ${
              active === f.value
                ? "border-moss-deep bg-moss-deep text-paper"
                : "border-line text-ink-soft hover:border-moss-deep hover:text-moss-deep"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <EmptyState message="No resources in this category yet." />
      ) : (
        <div>
          {visible.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  );
}
