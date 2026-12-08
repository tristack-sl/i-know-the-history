"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { STARTER_BRIEFS, type StoryBrief } from "@/lib/starterBriefs";

interface LibrarySourceItem {
  source: string;
  pages: number[];
  excerpts: { page: number; excerpt: string; briefSlug: string; briefTitle: string }[];
  citedByBriefs: StoryBrief[];
}

export default function LibraryPage() {
  const [selectedSource, setSelectedSource] = useState<string>("ALL");

  const sources = useMemo<LibrarySourceItem[]>(() => {
    const map = new Map<string, LibrarySourceItem>();

    for (const brief of STARTER_BRIEFS) {
      for (const cit of brief.citations) {
        const existing = map.get(cit.source);
        if (!existing) {
          map.set(cit.source, {
            source: cit.source,
            pages: [cit.page],
            excerpts: [
              {
                page: cit.page,
                excerpt: cit.excerpt,
                briefSlug: brief.slug,
                briefTitle: brief.story_title,
              },
            ],
            citedByBriefs: [brief],
          });
        } else {
          if (!existing.pages.includes(cit.page)) {
            existing.pages.push(cit.page);
            existing.pages.sort((a, b) => a - b);
          }
          existing.excerpts.push({
            page: cit.page,
            excerpt: cit.excerpt,
            briefSlug: brief.slug,
            briefTitle: brief.story_title,
          });
          if (!existing.citedByBriefs.some((b) => b.slug === brief.slug)) {
            existing.citedByBriefs.push(brief);
          }
        }
      }
    }

    return Array.from(map.values()).sort((a, b) => a.source.localeCompare(b.source));
  }, []);

  const fallbackBriefs = useMemo(
    () => STARTER_BRIEFS.filter((b) => b.citations.length === 0 || b.source_mode !== "pdf_backed"),
    []
  );

  const visibleSources =
    selectedSource === "ALL"
      ? sources
      : sources.filter((item) => item.source === selectedSource);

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
            Source Verification &amp; Provenance
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#F1F5F9]">
            Curated PDF Library
          </h1>
          <p className="max-w-2xl text-sm text-[#94A3B8]">
            Every claim in a PDF-backed brief maps to an indexed source document and page number so
            you can verify historical context directly.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="rounded-xl border border-[#1E293B] bg-[#121826] px-4 py-2.5">
            <span className="text-[#94A3B8]">Indexed Sources: </span>
            <span className="font-semibold text-[#D4AF6A]">{sources.length}</span>
          </div>
          <div className="rounded-xl border border-[#1E293B] bg-[#121826] px-4 py-2.5">
            <span className="text-[#94A3B8]">Awaiting PDF: </span>
            <span className="font-semibold text-[#F1F5F9]">{fallbackBriefs.length}</span>
          </div>
        </div>
      </div>

      {/* Source Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedSource("ALL")}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
            selectedSource === "ALL"
              ? "bg-[#C59B5F] text-[#0B101B]"
              : "border border-[#1E293B] bg-[#121826] text-[#94A3B8] hover:text-[#F1F5F9]"
          }`}
        >
          All Sources ({sources.length})
        </button>
        {sources.map((item) => (
          <button
            key={item.source}
            type="button"
            onClick={() => setSelectedSource(item.source)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              selectedSource === item.source
                ? "bg-[#C59B5F] text-[#0B101B] font-semibold"
                : "border border-[#1E293B] bg-[#121826] text-[#CBD5E1] hover:border-[#C59B5F]"
            }`}
          >
            {item.source}
          </button>
        ))}
      </div>

      {/* Indexed Sources List */}
      <section className="space-y-4">
        {visibleSources.map((item) => (
          <article
            key={item.source}
            className="rounded-2xl border border-[#1E293B] bg-[#121826] p-6 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-block rounded-full border border-[#C59B5F]/40 bg-[#1A2234] px-2.5 py-0.5 text-[11px] font-medium text-[#D4AF6A]">
                  Curated PDF Cited
                </span>
                <h2 className="font-serif text-xl text-[#F1F5F9] pt-1">{item.source}</h2>
                <p className="text-xs text-[#94A3B8]">
                  Cited pages: {item.pages.map((p) => `p. ${p}`).join(", ")}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {item.citedByBriefs.map((brief) => (
                  <Link
                    key={brief.slug}
                    href={`/briefs/${brief.slug}`}
                    className="rounded-lg border border-[#334155] bg-[#0B101B] px-3 py-1.5 text-xs font-medium text-[#D4AF6A] hover:border-[#C59B5F] transition-colors"
                  >
                    Read: {brief.story_title} →
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {item.excerpts.map((ex, idx) => (
                <div
                  key={`${item.source}-${ex.page}-${idx}`}
                  className="rounded-xl border border-[#1E293B] bg-[#0B101B] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#D4AF6A]">[p. {ex.page}]</span>
                    <Link
                      href={`/briefs/${ex.briefSlug}`}
                      className="text-[#94A3B8] hover:text-[#F1F5F9]"
                    >
                      {ex.briefTitle}
                    </Link>
                  </div>
                  <blockquote className="border-l-2 border-[#C59B5F] pl-3 text-xs italic leading-relaxed text-[#CBD5E1]">
                    &ldquo;{ex.excerpt}&rdquo;
                  </blockquote>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* Briefs Currently Using Fallback */}
      {fallbackBriefs.length > 0 && (
        <section className="rounded-2xl border border-[#1E293B] bg-[#121826] p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#C59B5F]">
              Briefs Currently Using General Fallback
            </h2>
            <p className="text-xs text-[#94A3B8]">
              These briefs are live on the map and reader now, and will gain page-level PDF
              citations as additional source PDFs are ingested.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {fallbackBriefs.map((brief) => (
              <Link
                key={brief.slug}
                href={`/briefs/${brief.slug}`}
                className="rounded-xl border border-[#1E293B] bg-[#0B101B] p-4 hover:border-[#C59B5F] transition-colors space-y-1"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  {brief.geo_label}
                </p>
                <p className="text-sm font-semibold text-[#F1F5F9]">{brief.story_title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}