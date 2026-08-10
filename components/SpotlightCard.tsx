import Link from "next/link";
import Image from "next/image";
import type { Spotlight } from "@/lib/types";
import { formatDate } from "@/lib/format";

export default function SpotlightCard({ spotlight }: { spotlight: Spotlight }) {
  return (
    <Link
      href={`/spotlights/${spotlight.slug}`}
      className="group flex flex-col items-center border-b border-line py-10 text-center first:pt-0 last:border-none"
    >
      <div className="mb-5 h-28 w-28 overflow-hidden rounded-full bg-paper-raised ring-1 ring-line">
        {spotlight.photo_url ? (
          <Image
            src={spotlight.photo_url}
            alt=""
            width={112}
            height={112}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display text-2xl text-ink-soft">
            {spotlight.name.charAt(0)}
          </div>
        )}
      </div>
      <h2 className="font-display text-2xl font-semibold text-ink transition-colors group-hover:text-moss-deep">
        {spotlight.name}
      </h2>
      {spotlight.role && (
        <p className="mt-1 font-mono text-xs uppercase tracking-widest text-clay">
          {spotlight.role}
        </p>
      )}
      {spotlight.intro && (
        <p className="mt-4 max-w-md text-ink-soft leading-relaxed">
          {spotlight.intro}
        </p>
      )}
      <time className="mt-4 font-mono text-[11px] uppercase tracking-widest text-ink-soft/70">
        {formatDate(spotlight.published_at)}
      </time>
    </Link>
  );
}
