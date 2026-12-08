"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getBriefBySlug, STARTER_BRIEFS } from "@/lib/starterBriefs";

type ReadingDepth = "snapshot" | "standard" | "deep";

const SAVED_STORAGE_KEY = "ikth_saved_brief_slugs";

function BriefDetailContent() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params?.slug === "string" ? params.slug : "";

  const brief = useMemo(() => getBriefBySlug(slug), [slug]);

  const [depth, setDepth] = useState<ReadingDepth>("standard");
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [openCitationIdx, setOpenCitationIdx] = useState<number | null>(0);
  const [activeJargonIdx, setActiveJargonIdx] = useState<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedSlugs(parsed.filter((item): item is string => typeof item === "string"));
        }
      }
    } catch {
      // Ignore storage access errors in restricted browser contexts
    }
  }, []);

  const isSaved = brief ? savedSlugs.includes(brief.slug) : false;

  const toggleSaveBrief = () => {
    if (!brief) return;
    setSavedSlugs((prev) => {
      const next = prev.includes(brief.slug)
        ? prev.filter((item) => item !== brief.slug)
        : [...prev, brief.slug];
      try {
        window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  if (!brief) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-16 space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C59B5F]">
          Brief Not Found
        </p>
        <h1 className="font-serif text-3xl text-[#F1F5F9]">
          We couldn&apos;t find a brief matching &ldquo;{slug}&rdquo;.
        </h1>
        <p className="text-sm text-[#94A3B8]">
          Choose one of the active starter briefs below or return to the interactive world map.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className="rounded-lg bg-[#C59B5F] px-4 py-2.5 text-sm font-semibold text-[#0B101B] hover:bg-[#D4AF6A] transition-colors"
          >
            Back to World Map
          </Link>
          {STARTER_BRIEFS.map((item) => (
            <Link
              key={item.slug}
              href={`/briefs/${item.slug}`}
              className="rounded-lg border border-[#334155] bg-[#121826] px-3.5 py-2 text-xs text-[#CBD5E1] hover:border-[#C59B5F] transition-colors"
            >
              {item.story_title}
            </Link>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E293B] pb-5">
        <div className="space-y-1">
          <Link
            href="/"
            className="text-xs font-medium text-[#94A3B8] hover:text-[#D4AF6A] transition-colors"
          >
            ← Back to Interactive Map
          </Link>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#C59B5F]">
              {brief.geo_label}
            </span>
            <span className="text-[#334155]">·</span>
            <span className="text-xs text-[#94A3B8]">{brief.collection}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`rounded-full border px-3 py-1 text-xs font-medium ${
              brief.source_mode === "pdf_backed"
                ? "border-[#C59B5F]/50 bg-[#1A2234] text-[#D4AF6A]"
                : "border-[#334155] bg-[#121826] text-[#94A3B8]"
            }`}
          >
            {brief.source_mode === "pdf_backed" ? "Curated PDF Cited" : "General Fallback"}
          </span>

          <button
            type="button"
            onClick={toggleSaveBrief}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
              isSaved
                ? "border-[#D4AF6A] bg-[#C59B5F] text-[#0B101B]"
                : "border-[#334155] bg-[#121826] text-[#F1F5F9] hover:border-[#C59B5F]"
            }`}
          >
            {isSaved ? "Saved Brief ✓" : "Save Brief"}
          </button>
        </div>
      </div>

      <section className="space-y-5">
        <div className="space-y-2">
          <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#F1F5F9]">
            {brief.story_title}
          </h1>
          <p className="text-base text-[#CBD5E1]">{brief.one_line_hook}</p>
        </div>

        <div className="inline-flex flex-wrap rounded-xl border border-[#1E293B] bg-[#121826] p-1">
          {(
            [
              { id: "snapshot", label: "30-Sec Snapshot" },
              { id: "standard", label: "Standard Brief" },
              { id: "deep", label: "Deep Dive" },
            ] as const
          ).map((mode) => {
            const active = depth === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setDepth(mode.id)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#C59B5F] text-[#0B101B]"
                    : "text-[#94A3B8] hover:text-[#F1F5F9]"
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        <article className="rounded-2xl border border-[#1E293B] bg-[#121826] p-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C59B5F]">
            {depth === "snapshot"
              ? "30-Second Snapshot"
              : depth === "standard"
              ? "60-Second Backstory"
              : "Deep Historical & Geopolitical Context"}
          </p>

          {depth === "snapshot" && (
            <p className="text-sm md:text-base leading-relaxed text-[#F1F5F9]">
              {brief.snapshot_30s}
            </p>
          )}

          {depth === "standard" && (
            <div className="space-y-3">
              <p className="text-sm md:text-base leading-relaxed text-[#F1F5F9]">
                {brief.backstory_60s}
              </p>
              <p className="text-xs leading-relaxed text-[#94A3B8]">
                Snapshot: {brief.snapshot_30s}
              </p>
            </div>
          )}

          {depth === "deep" && (
            <div className="space-y-4">
              <p className="text-sm md:text-base leading-relaxed text-[#F1F5F9]">
                {brief.backstory_60s}
              </p>
              <p className="text-sm md:text-base leading-relaxed text-[#CBD5E1]">
                {brief.deep_dive}
              </p>
            </div>
          )}
        </article>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#1E293B] bg-[#121826] p-6 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#C59B5F]">
            Key Figures &amp; Institutions
          </h2>
          <ul className="space-y-3">
            {brief.key_figures.map((fig) => (
              <li
                key={fig.name}
                className="rounded-xl border border-[#1E293B] bg-[#0B101B] p-3.5"
              >
                <p className="text-sm font-semibold text-[#F1F5F9]">{fig.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{fig.role}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#1E293B] bg-[#121826] p-6 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#C59B5F]">
            Anchor Dates
          </h2>
          <ol className="space-y-3">
            {brief.anchor_dates.map((item) => (
              <li
                key={`${item.year}-${item.event}`}
                className="flex gap-3 rounded-xl border border-[#1E293B] bg-[#0B101B] p-3.5"
              >
                <span className="shrink-0 font-mono text-xs font-semibold text-[#D4AF6A]">
                  {item.year}
                </span>
                <span className="text-xs leading-relaxed text-[#CBD5E1]">{item.event}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rounded-2xl border border-[#1E293B] bg-[#121826] p-6 space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#C59B5F]">
          Talking Points &amp; Framing
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#1E293B] bg-[#0B101B] p-4 space-y-1.5">
            <p className="text-xs font-semibold text-[#D4AF6A]">Big Picture</p>
            <p className="text-xs leading-relaxed text-[#CBD5E1]">
              {brief.talking_points.big_picture}
            </p>
          </div>
          <div className="rounded-xl border border-[#1E293B] bg-[#0B101B] p-4 space-y-1.5">
            <p className="text-xs font-semibold text-[#D4AF6A]">Common Myth</p>
            <p className="text-xs leading-relaxed text-[#CBD5E1]">
              {brief.talking_points.common_myth}
            </p>
          </div>
          <div className="rounded-xl border border-[#1E293B] bg-[#0B101B] p-4 space-y-1.5">
            <p className="text-xs font-semibold text-[#D4AF6A]">Connection to Today</p>
            <p className="text-xs leading-relaxed text-[#CBD5E1]">
              {brief.talking_points.connection_today}
            </p>
          </div>
          <div className="rounded-xl border border-[#1E293B] bg-[#0B101B] p-4 space-y-1.5">
            <p className="text-xs font-semibold text-[#D4AF6A]">Multi-Perspective Framing</p>
            <p className="text-xs leading-relaxed text-[#CBD5E1]">
              {brief.talking_points.multi_perspective}
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#1E293B] bg-[#121826] p-6 space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#C59B5F]">
            Key Terms &amp; Jargon
          </h2>
          <div className="space-y-2.5">
            {brief.jargon_terms.map((jargon, idx) => {
              const isOpen = activeJargonIdx === idx;
              return (
                <div
                  key={jargon.term}
                  className="rounded-xl border border-[#1E293B] bg-[#0B101B] p-3.5"
                >
                  <button
                    type="button"
                    onClick={() => setActiveJargonIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between text-left text-xs font-semibold text-[#F1F5F9]"
                  >
                    <span>{jargon.term}</span>
                    <span className="text-[#C59B5F]">{isOpen ? "Hide" : "Define"}</span>
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                      {jargon.definition}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#1E293B] bg-[#121826] p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#C59B5F]">
              Source Citations
            </h2>
            <Link href="/library" className="text-xs text-[#D4AF6A] hover:underline">
              View PDF Library →
            </Link>
          </div>

          {brief.citations.length === 0 ? (
            <p className="rounded-xl border border-[#1E293B] bg-[#0B101B] p-4 text-xs leading-relaxed text-[#94A3B8]">
              No vetted PDF passages attached yet. This brief currently uses editorial fallback context
              until a dedicated source PDF is ingested.
            </p>
          ) : (
            <div className="space-y-2.5">
              {brief.citations.map((cit, idx) => {
                const isOpen = openCitationIdx === idx;
                return (
                  <div
                    key={`${cit.source}-${cit.page}-${idx}`}
                    className="rounded-xl border border-[#1E293B] bg-[#0B101B] p-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenCitationIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-2 text-left text-xs font-semibold text-[#D4AF6A]"
                    >
                      <span>
                        [{cit.source}, p. {cit.page}]
                      </span>
                      <span className="text-[#94A3B8]">{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <blockquote className="mt-2 border-l-2 border-[#C59B5F] pl-3 text-xs italic leading-relaxed text-[#CBD5E1]">
                        &ldquo;{cit.excerpt}&rdquo;
                      </blockquote>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default function BriefDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-5xl px-6 py-16">
          <p className="text-sm text-[#94A3B8]">Loading story brief...</p>
        </main>
      }
    >
      <BriefDetailContent />
    </Suspense>
  );
}