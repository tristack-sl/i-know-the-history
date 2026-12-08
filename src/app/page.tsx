"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import countriesAtlas from "world-atlas/countries-110m.json";
import { STARTER_BRIEFS, getBriefByCountryCode, type StoryBrief } from "@/lib/starterBriefs";

// Map numeric ISO-3166 codes in world-atlas to 3-letter codes used in our briefs
const NUMERIC_TO_ALPHA3: Record<string, string> = {
  "643": "UKR", // Highlighted on map in Eastern Europe/Black Sea context if clicked, or keep distinct below
  "804": "UKR",
  "682": "SAU",
  "158": "TWN",
  "818": "EGY",
  "376": "ISR",
  "826": "GBR",
};

interface HoverState {
  x: number;
  y: number;
  countryName: string;
  brief?: StoryBrief;
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [hover, setHover] = useState<HoverState | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<string>(STARTER_BRIEFS[0].slug);

  const filteredBriefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STARTER_BRIEFS;
    return STARTER_BRIEFS.filter(
      (b) =>
        b.story_title.toLowerCase().includes(q) ||
        b.geo_label.toLowerCase().includes(q) ||
        b.one_line_hook.toLowerCase().includes(q) ||
        b.country_code.toLowerCase().includes(q)
    );
  }, [query]);

  const activeBrief = useMemo(
    () => STARTER_BRIEFS.find((b) => b.slug === selectedSlug) || STARTER_BRIEFS[0],
    [selectedSlug]
  );

  const { countries, pathGenerator } = useMemo(() => {
    const topology = countriesAtlas as unknown as Topology<{
      countries: GeometryCollection<{ name?: string }>;
    }>;
    const geoJson = feature(topology, topology.objects.countries);
    const projection = geoNaturalEarth1().scale(175).translate([480, 250]);
    const pathGen = geoPath().projection(projection);
    return {
      countries: geoJson.features,
      pathGenerator: pathGen,
    };
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-6 py-8 space-y-8">
      {/* Top Search & Story Strip */}
      <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C59B5F]">
            Interactive Geopolitical & Historical Map
          </p>
          <h1 className="mt-1 font-serif text-3xl font-normal text-[#F1F5F9]">
            Every country on the map ties a live news story to its history.
          </h1>
        </div>

        <div className="w-full md:w-80">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search story, country, or crisis..."
            aria-label="Search stories and countries"
            className="w-full rounded-lg border border-[#334155] bg-[#121826] px-4 py-2.5 text-sm text-[#F1F5F9] placeholder-[#94A3B8] focus:border-[#C59B5F] focus:outline-none"
          />
        </div>
      </section>

      {/* Story-Specific Quick Pills */}
      <section className="flex flex-wrap gap-2">
        {filteredBriefs.map((brief) => {
          const isActive = brief.slug === activeBrief.slug;
          return (
            <button
              key={brief.slug}
              type="button"
              onClick={() => setSelectedSlug(brief.slug)}
              className={`rounded-lg border px-3.5 py-2 text-left text-xs transition-colors ${
                isActive
                  ? "border-[#D4AF6A] bg-[#1A2234] text-[#F1F5F9]"
                  : "border-[#1E293B] bg-[#121826] text-[#94A3B8] hover:border-[#334155] hover:text-[#F1F5F9]"
              }`}
            >
              <span className="block text-[10px] uppercase tracking-wider text-[#C59B5F]">
                {brief.geo_label}
              </span>
              <span className="font-medium">{brief.story_title}</span>
            </button>
          );
        })}
      </section>

      {/* Hero World Map + Selected Story Card */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div
          className="relative lg:col-span-8 overflow-hidden rounded-2xl border border-[#1E293B] bg-[#121826] p-3"
          onMouseLeave={() => setHover(null)}
        >
          <div className="mb-2 flex items-center justify-between px-2 text-xs text-[#94A3B8]">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm border border-[#D4AF6A] bg-[#2A2218]" />
                Covered Story Brief
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm border border-[#334155] bg-[#1E293B]" />
                Uncovered Region
              </span>
            </div>
            <span>Hover a shaded country · Click to open brief</span>
          </div>

          <svg
            viewBox="0 0 960 490"
            className="h-auto w-full select-none"
            role="img"
            aria-label="World map highlighting covered geopolitical stories"
          >
            <g>
              {countries.map((geo, idx) => {
                const numericId = String(geo.id ?? "");
                // Avoid coloring Russia under UKR unless matched explicitly
                const mappedCode = numericId === "643" ? undefined : NUMERIC_TO_ALPHA3[numericId];
                const brief = mappedCode ? getBriefByCountryCode(mappedCode) : undefined;
                const isCovered = Boolean(brief);
                const isSelected = brief && brief.slug === activeBrief.slug;
                const d = pathGenerator(geo) || "";

                return (
                  <path
                    key={`${numericId}-${idx}`}
                    d={d}
                    fill={isSelected ? "#3A2D1A" : isCovered ? "#251E15" : "#1B2434"}
                    stroke={isSelected ? "#D4AF6A" : isCovered ? "#C59B5F" : "#2D3B52"}
                    strokeWidth={isSelected ? 1.5 : isCovered ? 1.1 : 0.6}
                    className={isCovered ? "cursor-pointer transition-colors hover:fill-[#3A2D1A]" : ""}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                      if (!rect) return;
                      setHover({
                        x: e.clientX - rect.left + 12,
                        y: e.clientY - rect.top + 12,
                        countryName: geo.properties?.name || mappedCode || "Region",
                        brief,
                      });
                    }}
                    onClick={() => {
                      if (brief) setSelectedSlug(brief.slug);
                    }}
                  />
                );
              })}
            </g>
          </svg>

          {hover && (
            <div
              style={{ left: Math.min(hover.x, 520), top: Math.max(hover.y, 12) }}
              className="pointer-events-none absolute z-20 max-w-xs rounded-xl border border-[#C59B5F]/60 bg-[#0B101B]/95 p-3.5 shadow-xl"
            >
              {hover.brief ? (
                <>
                  <p className="text-[11px] uppercase tracking-wider text-[#C59B5F]">
                    {hover.brief.geo_label}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F1F5F9]">
                    {hover.brief.story_title}
                  </p>
                  <p className="mt-1 text-xs text-[#CBD5E1]">{hover.brief.one_line_hook}</p>
                  <p className="mt-2 text-[11px] font-medium text-[#D4AF6A]">
                    Click to open brief →
                  </p>
                </>
              ) : (
                <>
                  <p className="text-xs font-medium text-[#F1F5F9]">{hover.countryName}</p>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    No brief yet — View library or suggest topic.
                  </p>
                </>
              )}
            </div>
          )}
        </div>

        {/* Selected Story Preview Panel */}
        <aside className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#121826] p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#C59B5F]">
                {activeBrief.geo_label}
              </span>
              <span className="rounded bg-[#1E293B] px-2.5 py-0.5 text-[11px] text-[#D4AF6A]">
                {activeBrief.source_mode === "pdf_backed"
                  ? "Curated PDF Cited"
                  : "General Fallback"}
              </span>
            </div>

            <h2 className="font-serif text-2xl text-[#F1F5F9]">{activeBrief.story_title}</h2>
            <p className="text-sm leading-relaxed text-[#CBD5E1]">{activeBrief.snapshot_30s}</p>

            <div className="rounded-xl border border-[#1E293B] bg-[#0B101B] p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C59B5F]">
                60-Second Backstory
              </p>
              <p className="text-xs leading-relaxed text-[#94A3B8]">{activeBrief.backstory_60s}</p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-[#1E293B]">
            <Link
              href={`/briefs/${activeBrief.slug}`}
              className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#C59B5F] px-4 py-2.5 text-sm font-semibold text-[#0B101B] hover:bg-[#D4AF6A] transition-colors"
            >
              Open Full Brief
            </Link>
            <Link
              href="/library"
              className="rounded-lg border border-[#334155] px-3.5 py-2.5 text-xs text-[#CBD5E1] hover:border-[#C59B5F] transition-colors"
            >
              Sources
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
}