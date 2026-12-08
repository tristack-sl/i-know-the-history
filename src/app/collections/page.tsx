"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { STARTER_BRIEFS, type StoryBrief } from "@/lib/starterBriefs";

export default function CollectionsPage() {
  const [selectedCollection, setSelectedCollection] = useState<string>("ALL");

  const grouped = useMemo(() => {
    const map = new Map<string, StoryBrief[]>();
    for (const brief of STARTER_BRIEFS) {
      const bucket = brief.collection || "Geopolitical Backstories";
      const current = map.get(bucket) ?? [];
      current.push(brief);
      map.set(bucket, current);
    }
    return Array.from(map.entries());
  }, []);

  const visibleGroups =
    selectedCollection === "ALL"
      ? grouped
      : grouped.filter(([name]) => name === selectedCollection);

  return (
    <main className="mx-auto max-w-6xl px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E293B] pb-6">
        <div className="space-y-1.5">
          <Link
            href="/"
            className="text-xs font-medium text-[#94A3B8] hover:text-[#D4AF6A] transition-colors"
          >
            ← Back to Interactive Map
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C59B5F] pt-1">
            Curated Tracks
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#F1F5F9]">
            Thematic Collections
          </h1>
          <p className="max-w-2xl text-sm text-[#94A3B8]">
            Explore briefs grouped by strategic theme—from maritime trade chokepoints to sovereignty
            and regional flashpoints.
          </p>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#121826] px-4 py-2.5 text-xs">
          <span className="text-[#94A3B8]">Total Briefs: </span>
          <span className="font-semibold text-[#D4AF6A]">{STARTER_BRIEFS.length}</span>
        </div>
      </div>

      {/* Collection Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCollection("ALL")}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
            selectedCollection === "ALL"
              ? "bg-[#C59B5F] text-[#0B101B]"
              : "border border-[#1E293B] bg-[#121826] text-[#94A3B8] hover:text-[#F1F5F9]"
          }`}
        >
          All Collections ({STARTER_BRIEFS.length})
        </button>
        {grouped.map(([name, items]) => (
          <button
            key={name}
            type="button"
            onClick={() => setSelectedCollection(name)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              selectedCollection === name
                ? "bg-[#C59B5F] text-[#0B101B] font-semibold"
                : "border border-[#1E293B] bg-[#121826] text-[#CBD5E1] hover:border-[#C59B5F]"
            }`}
          >
            {name} ({items.length})
          </button>
        ))}
      </div>

      {/* Collection Sections */}
      <div className="space-y-8">
        {visibleGroups.map(([collectionName, briefs]) => (
          <section key={collectionName} className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
              <h2 className="font-serif text-2xl text-[#F1F5F9]">{collectionName}</h2>
              <span className="text-xs font-semibold text-[#C59B5F]">
                {briefs.length} {briefs.length === 1 ? "Brief" : "Briefs"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {briefs.map((brief) => (
                <Link
                  key={brief.slug}
                  href={`/briefs/${brief.slug}`}
                  className="flex flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#121826] p-5 hover:border-[#C59B5F] transition-colors space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C59B5F]">
                        {brief.geo_label}
                      </span>
                      <span className="rounded-full border border-[#334155] bg-[#0B101B] px-2 py-0.5 text-[10px] text-[#94A3B8]">
                        {brief.source_mode === "pdf_backed" ? "PDF Cited" : "Fallback"}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg text-[#F1F5F9]">{brief.story_title}</h3>
                    <p className="text-xs leading-relaxed text-[#94A3B8]">{brief.one_line_hook}</p>
                  </div>

                  <span className="text-xs font-semibold text-[#D4AF6A]">Open Brief →</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}