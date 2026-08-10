import Image from "next/image";
import type { Resource } from "@/lib/types";

const typeLabel: Record<Resource["type"], string> = {
  podcast: "Podcast",
  video: "Video",
  article: "Article",
};

export default function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-5 border-b border-line py-6 first:pt-0 last:border-none"
    >
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-sm bg-paper-raised">
        {resource.thumbnail_url ? (
          <Image
            src={resource.thumbnail_url}
            alt=""
            width={80}
            height={80}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-mono text-[10px] uppercase text-ink-soft">
            {typeLabel[resource.type]}
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-clay">
          <span>{typeLabel[resource.type]}</span>
          {resource.source && (
            <>
              <span aria-hidden>·</span>
              <span className="text-ink-soft">{resource.source}</span>
            </>
          )}
        </div>
        <h3 className="truncate font-display text-lg font-semibold text-ink transition-colors group-hover:text-moss-deep">
          {resource.title}
        </h3>
        {resource.description && (
          <p className="mt-1 line-clamp-2 text-sm text-ink-soft leading-relaxed">
            {resource.description}
          </p>
        )}
      </div>
    </a>
  );
}
