"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { STARTER_BRIEFS } from "@/lib/starterBriefs";

interface TimelineEntry {
  id: string;
  yearLabel: string;
  sortYear: number;
  event: string;
  briefSlug: string;
  briefTitle: string;
  geoLabel: string;
}

function parseSortYear(yearStr: string): number {
  const match = yearStr.match(/-?\d{1,4}/);
  if (!match) return 9999;
  const num = parseInt(match[0], 10);
  if (/bce|bc/i.test(yearStr) && num > 0) {
    return -num;
  }
  return num;
}

export default function TimelinesPage() {
  const [selectedBriefSlug, setSelectedBriefSlug] = useState<string>("ALL");

  const entries = useMemo<TimelineEntry[]>(() => {
    const list: TimelineEntry[] = [];
    for (const brief of STARTER_BRIEFS) {
      brief.anchor_dates.forEach((item, index) => {
        list.push({
          id: `${brief.slug}-${item.year}-${index}`,
          yearLabel: item.year,
          sortYear: parseSortYear(item.year),
          event: item.event,
          briefSlug: brief.slug,
          briefTitle: brief.story_title,
          geoLabel: brief.geo_label,
        });
      });
    }
    return list.sort((a, b) => a.sortYear - b.sortYear);
  }, []);

  const visibleEntries =
    selectedBriefSlug === "ALL"
      ? entries
      : entries.filter((item) => item.briefSlug === selectedBriefSlug);

  return (
    <main className="mx-auto max-w-5xl px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E293B] pb-6">
        <div className="space-y-1.5">
          <Link
            href="/"
            className="text-xs font-medium text-[#94A3B8] hover:text-[#D4AF6A] transition-colors"
          >
            ← Back to Interactive Map
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C59B5F] pt-1">
            Historical Sequence
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#F1F5F9]">
            Chronological Timelines
          </h1>
          <p className="max-w-2xl text-sm text-[#94A3B8]">
            Trace the treaties, chokepoints, and turning points that shaped today&apos;s headlines
            across regions.
          </p>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#121826] px-4 py-2.5 text-xs">
          <span className="text-[#94A3B8]">Anchor Milestones: </span>
          <span className="font-semibold text-[#D4AF6A]">{visibleEntries.length}</span>
        </div>
      </div>

      {/* Filter by Story */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedBriefSlug("ALL")}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
            selectedBriefSlug === "ALL"
              ? "bg-[#C59B5F] text-[#0B101B]"
              : "border border-[#1E293B] bg-[#121826] text-[#94A3B8] hover:text-[#F1F5F9]"
          }`}
        >
          All Stories
        </button>
        {STARTER_BRIEFS.map((brief) => (
          <button
            key={brief.slug}
            type="button"
            onClick={() => setSelectedBriefSlug(brief.slug)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              selectedBriefSlug === brief.slug
                ? "bg-[#C59B5F] text-[#0B101B] font-semibold"
                : "border border-[#1E293B] bg-[#121826] text-[#CBD5E1] hover:border-[#C59B5F]"
            }`}
          >
            {brief.story_title}
          </button>
        ))}
      </div>

      {/* Chronological Feed */}
      <ol className="space-y-3 border-l border-[#1E293B] pl-5 ml-2">
        {visibleEntries.map((entry) => (
          <li
            key={entry.id}
            className="relative rounded-2xl border border-[#1E293B] bg-[#121826] p-4 space-y-2"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[25px] top-5 h-2.5 w-2.5 rounded-full bg-[#C59B5F]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-[#D4AF6A]">
                {entry.yearLabel}
              </span>
              <Link
                href={`/briefs/${entry.briefSlug}`}
                className="text-xs font-medium text-[#94A3B8] hover:text-[#D4AF6A] transition-colors"
              >
                {entry.briefTitle} ({entry.geoLabel}) →
              </Link>
            </div>
            <p className="text-sm leading-relaxed text-[#F1F5F9]">{entry.event}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}