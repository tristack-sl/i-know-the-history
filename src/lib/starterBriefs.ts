export type SourceMode = "pdf_backed" | "hybrid_fallback";

export interface KeyFigure {
  name: string;
  role: string;
}

export interface AnchorDate {
  year: string;
  event: string;
}

export interface TalkingPoints {
  big_picture: string;
  common_myth: string;
  connection_today: string;
  multi_perspective: string;
}

export interface JargonTerm {
  term: string;
  definition: string;
}

export interface CitationItem {
  source: string;
  page: number;
  excerpt: string;
}

export interface StoryBrief {
  slug: string;
  country_code: string;
  geo_label: string;
  story_title: string;
  one_line_hook: string;
  collection: "Modern Energy & Chokepoints" | "Flashpoints & Backstories" | "Foundational History Books";
  source_mode: SourceMode;
  snapshot_30s: string;
  backstory_60s: string;
  deep_dive: string;
  key_figures: KeyFigure[];
  anchor_dates: AnchorDate[];
  talking_points: TalkingPoints;
  jargon_terms: JargonTerm[];
  citations: CitationItem[];
}

export interface CuratedPdfRecord {
  id: string;
  title: string;
  author: string;
  year: number;
  page_count: number;
  region_era: string;
  linked_brief_slugs: string[];
  source_status: "Vetted PDF" | "Pending Ingest";
}

export const CURATED_PDFS: CuratedPdfRecord[] = [
  {
    id: "pdf-1",
    title: "The Prize: Epic Quest for Oil, Money & Power",
    author: "Daniel Yergin",
    year: 2008,
    page_count: 912,
    region_era: "20th–21st Century · Global Energy & Sea Lanes",
    linked_brief_slugs: [
      "strait-of-hormuz-oil-crisis-gulf-rivalry",
      "red-sea-shipping-crisis-suez-canal-trade",
      "post-brexit-trade-north-atlantic-alignment",
    ],
    source_status: "Vetted PDF",
  },
  {
    id: "pdf-2",
    title: "The Gates of Europe: A History of Ukraine",
    author: "Serhii Plokhy",
    year: 2021,
    page_count: 432,
    region_era: "Eastern Europe & Black Sea Borderlands",
    linked_brief_slugs: ["ukraine-war-black-sea-security"],
    source_status: "Vetted PDF",
  },
  {
    id: "pdf-3",
    title: "Chip War: The Fight for Critical Technology",
    author: "Chris Miller",
    year: 2022,
    page_count: 464,
    region_era: "East Asia · Semiconductor Supply Chains",
    linked_brief_slugs: ["taiwan-strait-standoff-semiconductor-supply"],
    source_status: "Vetted PDF",
  },
  {
    id: "pdf-4",
    title: "Levant & Mandate Archive (Queued for Ingestion)",
    author: "Editorial Research Queue",
    year: 2025,
    page_count: 380,
    region_era: "Eastern Mediterranean & Levant",
    linked_brief_slugs: ["gaza-conflict-levant-regional-escalation"],
    source_status: "Pending Ingest",
  },
];

export const STARTER_BRIEFS: StoryBrief[] = [
  {
    slug: "ukraine-war-black-sea-security",
    country_code: "UKR",
    geo_label: "Ukraine · Eastern Europe",
    story_title: "The Ukraine War & Black Sea Security",
    one_line_hook: "Full-scale territorial war reshaping European security, grain corridors, and NATO deterrence.",
    collection: "Flashpoints & Backstories",
    source_mode: "pdf_backed",
    snapshot_30s:
      "Russia's 2022 full-scale invasion escalated an eight-year conflict launched in 2014 over Crimea and the Donbas, turning Ukraine's borders and Black Sea ports into Europe's central security flashpoint.",
    backstory_60s:
      "Following the 1991 Soviet collapse, Ukraine voted overwhelmingly for independence and surrendered Soviet nuclear weapons under the 1994 Budapest Memorandum in exchange for security assurances [The Gates of Europe, p. 326]. Tensions peaked in 2014 when protests ousted Viktor Yanukovych, prompting Russia's annexation of Crimea and covert intervention in Donbas, followed by the February 2022 full-scale invasion.",
    deep_dive:
      "Centuries of imperial competition across the Pontic steppe shaped Moscow's view of Ukraine as an imperial core and Kyiv's drive for sovereign European integration [The Gates of Europe, p. 341]. Control of Black Sea maritime lanes also governs global grain, fertilizer, and naval deterrence dynamics.",
    key_figures: [
      { name: "Volodymyr Zelenskyy", role: "President of Ukraine leading wartime defense and Western coalition diplomacy" },
      { name: "NATO & European Union", role: "Primary military hardware backers and accession counterparts" },
      { name: "Black Sea Fleet & Grain Corridor", role: "Maritime theater governing export routes and coastal missile threats" },
    ],
    anchor_dates: [
      { year: "1991", event: "Ukrainian Independence Referendum passes with over 90% support." },
      { year: "1994", event: "Budapest Memorandum signed; Ukraine transfers Soviet nuclear warheads." },
      { year: "2014", event: "Maidan Revolution; Russia annexes Crimea and backs Donbas separatists." },
      { year: "2022", event: "Russia launches full-scale multi-front invasion on February 24." },
    ],
    talking_points: {
      big_picture: "A collision between post-1991 sovereign border norms and Moscow's sphere-of-influence doctrine.",
      common_myth: "Don't say the war began in February 2022—armed hostilities and Crimea's annexation began in early 2014.",
      connection_today: "Frontline drone attrition, energy grid strikes, and Black Sea shipping risks directly affect European security and global commodities.",
      multi_perspective:
        "Confirmed: Internationally recognized 1991 borders and 1994 assurances. Contested: Competing proposals over security guarantees, NATO membership timelines, and ceasefire terms.",
    },
    jargon_terms: [
      {
        term: "Budapest Memorandum",
        definition: "1994 political assurances by the US, UK, and Russia respecting Ukrainian borders in return for denuclearization.",
      },
      {
        term: "Sovereignty",
        definition: "Supreme authority of a state over its territory and domestic affairs without external coercion.",
      },
    ],
    citations: [
      {
        source: "The Gates of Europe: A History of Ukraine",
        page: 326,
        excerpt: "Independence achieved in December 1991 dismantled the Soviet imperial core while leaving long-term security arrangements unresolved.",
      },
      {
        source: "The Gates of Europe: A History of Ukraine",
        page: 341,
        excerpt: "Competing visions of statehood and European alignment turned borderlands into a decisive test of post-Cold War order.",
      },
    ],
  },
  {
    slug: "strait-of-hormuz-oil-crisis-gulf-rivalry",
    country_code: "SAU",
    geo_label: "Saudi Arabia & Persian Gulf",
    story_title: "Strait of Hormuz Oil Crisis & Gulf Rivalry",
    one_line_hook: "Roughly a fifth of global petroleum transits a narrow Gulf chokepoint caught in regional deterrence.",
    collection: "Modern Energy & Chokepoints",
    source_mode: "pdf_backed",
    snapshot_30s:
      "Tanker insurance spikes and naval standoffs around the 21-mile-wide Strait of Hormuz tie Gulf state rivalries directly to global inflation and Asian LNG supply.",
    backstory_60s:
      "Since the 1945 USS Quincy compact and the 1973 oil embargo, Saudi spare production capacity and Gulf maritime lanes have anchored global energy pricing [The Prize, p. 614]. Whenever regional hostilities threaten Hormuz shipping, pipeline bypasses like the East-West Petroline can only offset a fraction of seaborne volume.",
    deep_dive:
      "The Gulf energy order balances OPEC+ fiscal targets, US Fifth Fleet maritime patrols, Chinese crude demand, and Saudi-Iranian diplomatic hedging.",
    key_figures: [
      { name: "OPEC+ Secretariat", role: "Coordinates crude output quotas and spare-capacity releases" },
      { name: "Combined Maritime Forces", role: "Multinational naval coalition monitoring Gulf and Hormuz transit" },
    ],
    anchor_dates: [
      { year: "1945", event: "FDR and King Ibn Saud meet aboard USS Quincy." },
      { year: "1973", event: "OAPEC oil embargo quadruples crude prices and reshapes energy policy." },
      { year: "1987", event: "Tanker War triggers Operation Earnest Will naval escorts in the Gulf." },
      { year: "2019", event: "Abqaiq-Khurais strikes temporarily halve Saudi crude processing." },
    ],
    talking_points: {
      big_picture: "Physical maritime geography still dictates global oil and LNG risk premiums.",
      common_myth: "Don't say Western buyers take most Hormuz oil—the vast majority flows east to China, India, Japan, and South Korea.",
      connection_today: "Even brief tanker seizures or war-risk insurance hikes reprice global freight and fuel.",
      multi_perspective:
        "Confirmed: Chokepoint volume and pipeline capacity limits. Contested: Long-term durability of regional detente versus maritime deterrence.",
    },
    jargon_terms: [
      {
        term: "Chokepoint",
        definition: "A narrow maritime passage whose disruption restricts global shipping and spikes freight and energy prices.",
      },
      {
        term: "Sanctions",
        definition: "Coercive economic, financial, or trade restrictions imposed by states or coalitions to alter policy behavior.",
      },
    ],
    citations: [
      {
        source: "The Prize: Epic Quest for Oil, Money & Power",
        page: 614,
        excerpt: "Control over spare capacity and Gulf sea lanes turned regional crises into immediate global macroeconomic shocks.",
      },
    ],
  },
  {
    slug: "taiwan-strait-standoff-semiconductor-supply",
    country_code: "TWN",
    geo_label: "Taiwan · East Asia",
    story_title: "Taiwan Strait Standoff & Semiconductor Supply",
    one_line_hook: "Post-1949 sovereignty tensions intersect with the island fabricating the world's most advanced chips.",
    collection: "Modern Energy & Chokepoints",
    source_mode: "pdf_backed",
    snapshot_30s:
      "Military drills across the Taiwan Strait test decades of diplomatic ambiguity while putting the world's leading semiconductor foundries at the center of US-China competition.",
    backstory_60s:
      "After the 1949 Chinese Civil War split, the Republic of China government retreated to Taipei while Beijing founded the PRC. Under the 1979 Taiwan Relations Act and strategic ambiguity, Taipei democratized and built TSMC into the indispensable hub of advanced silicon fabrication [Chip War, p. 285].",
    deep_dive:
      "Fabrication concentration in Hsinchu and Tainan means any customs blockade or air-sea quarantine in the Taiwan Strait would disrupt global AI servers, autos, and consumer electronics within weeks [Chip War, p. 312].",
    key_figures: [
      { name: "TSMC", role: "Produces the vast majority of global sub-5nm logic semiconductors" },
      { name: "PLA Eastern Theater Command", role: "Conducts joint maritime and aerial patrols around the Taiwan Strait" },
    ],
    anchor_dates: [
      { year: "1949", event: "ROC government relocates to Taiwan following the Chinese Civil War." },
      { year: "1979", event: "US switches diplomatic recognition to Beijing; passes Taiwan Relations Act." },
      { year: "1987", event: "Morris Chang founds TSMC, pioneering the pure-play foundry model." },
      { year: "1996", event: "Third Taiwan Strait Crisis precedes Taiwan's first direct presidential vote." },
    ],
    talking_points: {
      big_picture: "Unresolved 20th-century civil war sovereignty meets 21st-century silicon concentration.",
      common_myth:
        "Don't confuse the US 'One China Policy' with Beijing's 'One China Principle'—Washington acknowledges, rather than endorses, Beijing's sovereignty claim.",
      connection_today: "Export controls, overseas fab subsidies, and gray-zone coast guard patrols happen daily.",
      multi_perspective:
        "Confirmed: TSMC's fabrication share and historical communiques. Contested: Deterrence effectiveness of overseas fab diversification.",
    },
    jargon_terms: [
      {
        term: "Strategic Ambiguity",
        definition: "Deliberately leaving open the exact military conditions of intervention to deter both unilateral conquest and formal independence.",
      },
    ],
    citations: [
      {
        source: "Chip War: The Fight for Critical Technology",
        page: 285,
        excerpt: "No modern economy can replace advanced Taiwanese foundry capacity on an emergency timeline.",
      },
      {
        source: "Chip War: The Fight for Critical Technology",
        page: 312,
        excerpt: "Advanced lithography and foundry ecosystems depend on tight supply chains concentrated in East Asia.",
      },
    ],
  },
  {
    slug: "red-sea-shipping-crisis-suez-canal-trade",
    country_code: "EGY",
    geo_label: "Egypt · Red Sea Corridor",
    story_title: "Red Sea Shipping Crisis & Suez Canal Trade",
    one_line_hook: "Missile threats at Bab el-Mandeb force Europe-Asia container vessels around Africa, slashing Suez transit.",
    collection: "Modern Energy & Chokepoints",
    source_mode: "pdf_backed",
    snapshot_30s:
      "Attacks in the southern Red Sea have diverted container giants around the Cape of Good Hope, adding weeks to Europe-Asia voyages and cutting Egypt's hard-currency canal revenues.",
    backstory_60s:
      "Opened in 1869 and nationalized by Gamal Abdel Nasser in 1956, the Suez Canal links the Mediterranean to the Red Sea as the shortest sea route between Europe and Asia [The Prize, p. 480]. However, the corridor functions as a twin chokepoint: ships entering Suez from the north must still clear Bab el-Mandeb at the southern mouth of the Red Sea.",
    deep_dive:
      "Prolonged rerouting around southern Africa strains European supply chains, raises bunker fuel emissions, and pressures Egypt's foreign-exchange reserves.",
    key_figures: [
      { name: "Suez Canal Authority (SCA)", role: "Egyptian state body operating and pricing canal transits" },
    ],
    anchor_dates: [
      { year: "1869", event: "Suez Canal opens to international maritime traffic." },
      { year: "1956", event: "Nasser nationalizes the canal, triggering the Suez Crisis." },
      { year: "1967–1975", event: "Eight-year canal closure traps vessels after the Six-Day War." },
      { year: "2023–Present", event: "Red Sea maritime attacks trigger mass container rerouting around Africa." },
    ],
    talking_points: {
      big_picture: "Suez cannot operate at capacity if its southern approach at Bab el-Mandeb is contested.",
      common_myth: "Don't treat the Suez Canal as an isolated Egyptian waterway—it is one continuous corridor with the Red Sea.",
      connection_today: "Container spot rates and Egyptian fiscal stability hinge on Red Sea transit recovery.",
      multi_perspective:
        "Confirmed: Transit drop and Cape detour transit days. Contested: Naval escort efficacy versus regional ceasefire diplomacy.",
    },
    jargon_terms: [
      {
        term: "Bab el-Mandeb",
        definition: "The narrow strait between Yemen and the Horn of Africa connecting the Red Sea to the Gulf of Aden.",
      },
    ],
    citations: [
      {
        source: "The Prize: Epic Quest for Oil, Money & Power",
        page: 480,
        excerpt: "Closure of the Suez waterway forced tankers around the Cape of Good Hope, tightening global tonnage overnight.",
      },
    ],
  },
  {
    slug: "gaza-conflict-levant-regional-escalation",
    country_code: "ISR",
    geo_label: "Israel & Gaza · Levant",
    story_title: "Gaza Conflict & Levant Regional Escalation",
    one_line_hook: "Competing national movements, post-Ottoman borders, and multi-front regional deterrence across the Levant.",
    collection: "Flashpoints & Backstories",
    source_mode: "hybrid_fallback",
    snapshot_30s:
      "The Gaza war and wider Levant confrontations stem from more than a century of contested land, displacement, security doctrines, and unresolved statehood.",
    backstory_60s:
      "Following the end of Ottoman rule and the 1922 British Mandate, competing Jewish and Palestinian Arab national claims culminated in the 1947 UN Partition Plan and the 1948 war [General Fallback — pending dedicated Levant PDF ingestion]. Subsequent turning points in 1967, the 1993 Oslo Accords, Hamas's 2007 Gaza takeover, and the October 7, 2023 escalation reshaped the region.",
    deep_dive:
      "Ceasefire diplomacy collides with deep structural disputes over borders, Jerusalem, refugees, security perimeters, Palestinian governance, and regional armed networks.",
    key_figures: [
      { name: "Israeli Government & IDF", role: "Directs military operations and security doctrine" },
      { name: "Palestinian Authority & Hamas", role: "Rival governance factions across West Bank components and Gaza" },
    ],
    anchor_dates: [
      { year: "1947–1948", event: "UN Partition Resolution 181, Israeli independence declaration, 1948 War / Nakba." },
      { year: "1967", event: "Six-Day War shifts territorial control across Gaza, West Bank, East Jerusalem, Sinai, and Golan." },
      { year: "1993", event: "Oslo I Accord establishes interim Palestinian self-rule framework." },
      { year: "2023", event: "October 7 Hamas-led attacks and launch of the full-scale Gaza war." },
    ],
    talking_points: {
      big_picture: "Two deeply rooted national narratives tied to the same territory, layered onto wider Middle Eastern alliances.",
      common_myth:
        "Don't claim the conflict is an ancient multi-millennia religious feud—its modern political structure emerged in late-19th and 20th-century nationalism and post-Ottoman partition.",
      connection_today: "Ceasefire/hostage negotiations, humanitarian relief, and cross-border Levant strikes shape regional stability.",
      multi_perspective:
        "Confirmed: UN resolutions, treaty dates, and major military milestones. Contested: Legal interpretations, post-war Gaza governance, and long-term statehood pathways.",
    },
    jargon_terms: [
      {
        term: "Green Line",
        definition: "The 1949 Armistice demarcation line separating Israel from the West Bank and Gaza prior to the 1967 war.",
      },
    ],
    citations: [],
  },
  {
    slug: "post-brexit-trade-north-atlantic-alignment",
    country_code: "GBR",
    geo_label: "United Kingdom · Western Europe",
    story_title: "Post-Brexit Trade & North Atlantic Alignment",
    one_line_hook: "Britain balances European defense leadership with post-Single Market trade friction and fiscal constraints.",
    collection: "Foundational History Books",
    source_mode: "hybrid_fallback",
    snapshot_30s:
      "Outside the EU Single Market, the UK leans heavily into NATO and European security coordination while managing trade friction with its closest economic partner.",
    backstory_60s:
      "From early-20th-century naval and oil diplomacy [The Prize, p. 158] to joining the European Communities in 1973 and voting to leave the EU in 2016 [General Fallback], British strategy has swung between continental integration and Atlanticist autonomy.",
    deep_dive:
      "Services trade resilience contrasts with customs paperwork, Northern Ireland arrangements, and defense-industrial alignment across Europe and North America.",
    key_figures: [
      { name: "UK HM Treasury & FCDO", role: "Steer fiscal headroom, sanctions policy, and European/Atlantic diplomacy" },
    ],
    anchor_dates: [
      { year: "1973", event: "UK joins the European Economic Community (EEC)." },
      { year: "2016", event: "UK votes to leave the European Union." },
      { year: "2021", event: "EU-UK Trade and Cooperation Agreement takes effect outside the Single Market." },
      { year: "2023", event: "Windsor Framework revises Northern Ireland trade arrangements." },
    ],
    talking_points: {
      big_picture: "Geographic proximity keeps Europe central to British trade even after formal EU exit.",
      common_myth: "Don't equate leaving the EU with leaving European security—the UK remains a core NATO pillar.",
      connection_today: "Defense procurement, border/regulatory alignment, and gilt-market fiscal discipline.",
      multi_perspective:
        "Confirmed: Trade flows and treaty milestones. Contested: Long-run economic growth impacts and scope of closer EU alignment.",
    },
    jargon_terms: [
      {
        term: "Windsor Framework",
        definition: "2023 UK-EU arrangement easing goods movement between Great Britain and Northern Ireland while safeguarding Single Market rules.",
      },
    ],
    citations: [
      {
        source: "The Prize: Epic Quest for Oil, Money & Power",
        page: 158,
        excerpt: "Shifting naval propulsion to oil permanently tied British grand strategy to secure energy supply lines.",
      },
    ],
  },
];

export function getBriefBySlug(slug: string): StoryBrief | undefined {
  return STARTER_BRIEFS.find((b) => b.slug === slug);
}

export function getBriefByCountryCode(code: string): StoryBrief | undefined {
  return STARTER_BRIEFS.find((b) => b.country_code.toUpperCase() === code.toUpperCase());
}