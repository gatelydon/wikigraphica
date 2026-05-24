export type SectionStyleType =
  | "origin"
  | "history"
  | "chronology"
  | "biography"
  | "geography"
  | "demographics"
  | "structure"
  | "mechanism"
  | "classification"
  | "components"
  | "process"
  | "data"
  | "comparison"
  | "applications"
  | "culture"
  | "works"
  | "reception"
  | "legacy"
  | "controversy"
  | "governance"
  | "economy"
  | "ecology"
  | "medicine"
  | "sports"
  | "media"
  | "misc";

export type SectionStylePick = {
  type: SectionStyleType;
  key: string;
  structure: string;
  wiggleKey: string;
  wiggle: string;
  prompt: string;
};

type SectionStyleVariant = {
  key: string;
  style: string;
};

const SECTION_STYLE_LIBRARY: Record<SectionStyleType, SectionStyleVariant[]> = {
  origin: [
    { key: "origin-archive-card", style: "Archive discovery card. A large torn-paper title slip, an etymology/origin word ladder, three source-fragment clippings, red pencil circles, accession-number stamp, warm newsprint palette." },
    { key: "origin-linguistic-tree", style: "Linguistic root-map. Central wordmark with branching cognate stems, phonetic glyph chips, map-pin mini inset for language/place of origin, ivory and oxblood scholarly palette." },
    { key: "origin-mythic-prologue", style: "Mythic prologue panel. Illuminated drop cap, symbolic origin vignette, ribbon timeline from first mention to modern use, gold-leaf accents on vellum." },
    { key: "origin-forensic-board", style: "Forensic evidence board. Index cards for earliest records, thread lines between dates/places, magnified quote snippets, kraft paper, graphite, and red-string accents." },
  ],
  history: [
    { key: "history-museum-wall", style: "Museum history wall. Long horizontal epoch band with artifact silhouettes above each era, curator-label captions, brass date plaques, charcoal-on-stone palette." },
    { key: "history-newspaper-chronicle", style: "Newspaper chronicle spread. Stacked front-page mini mastheads for eras, halftone historical vignette, bold deck headlines, ink-black and aged-paper palette." },
    { key: "history-stratigraphy", style: "Historical stratigraphy. Layered sediment cross-section where each layer is a period; embedded artifact icons and date fossils; ochre, umber, slate palette." },
    { key: "history-scroll-frieze", style: "Continuous scroll frieze. A left-to-right illustrated procession of milestones with small caption cartouches and ornamental separators, muted fresco colors." },
  ],
  chronology: [
    { key: "chronology-subway-line", style: "Subway-line timeline. Colored route line with station stops as milestones, transfer nodes for turning points, compact transit-map labels, cream background." },
    { key: "chronology-calendar-grid", style: "Calendar-grid chronicle. Key dates occupy oversized calendar cells with tiny event glyphs and diagonal annotation arrows; restrained red/blue office-stationery palette." },
    { key: "chronology-clockwork", style: "Clockwork timeline. Concentric rings for years/periods, gear teeth marking events, central date hub, brass and deep-blue horological palette." },
    { key: "chronology-filmstrip", style: "Filmstrip sequence. Each milestone is a cinematic frame with caption slate below, sprocket-hole borders, monochrome plus one saturated accent." },
  ],
  biography: [
    { key: "bio-life-map", style: "Life-map dossier. Portrait cameo at center, radial branches for roles/places/achievements, stamped dates, typed labels, manila-folder palette." },
    { key: "bio-cv-infographic", style: "Elegant CV infographic. Vertical career ladder, role badges, signature quote pullout, restrained serif typography, navy, cream, and copper palette." },
    { key: "bio-constellation", style: "Influence constellation. Person as central star, orbiting collaborators/works/events as labeled planets, fine celestial grid, midnight and gold palette." },
    { key: "bio-scrapbook", style: "Biographical scrapbook. Photo-booth placeholder frames, handwritten date tags, ticket-stub milestones, soft paper shadows, warm personal archive palette." },
  ],
  geography: [
    { key: "geo-atlas-plate", style: "Atlas plate. Main map silhouette, latitude-longitude grid, locator inset, terrain hachures, compass rose, muted sea-blue and parchment palette." },
    { key: "geo-topographic-slice", style: "Topographic slice. Elevation bands and contour labels dominate, with small climate/region callouts and a panoramic horizon strip at bottom." },
    { key: "geo-travel-poster", style: "Vintage travel poster. Bold simplified landmark shapes, route ribbon, oversized place-name typography, sun-faded tourism palette." },
    { key: "geo-nautical-chart", style: "Nautical/geospatial chart. Sounding marks or grid ticks, scale bar, coordinate callouts, inset diagram for neighboring regions, navy and sand palette." },
  ],
  demographics: [
    { key: "demo-census-sheet", style: "Census bureau sheet. Population bars, age/identity icon rows, precise table rules, official form typography, pale blue-gray paper." },
    { key: "demo-dot-density", style: "Dot-density demographic map. Tiny dots grouped into labeled clusters, side histogram, legend chips, civic report palette." },
    { key: "demo-human-mosaic", style: "Human mosaic. Repeating small person glyphs form a large silhouette/map, percentage callouts in badges, friendly muted civic colors." },
    { key: "demo-dashboard", style: "Urban dashboard. KPI tiles, sparkline strips, compact choropleth inset, transit-signage typography, charcoal plus bright civic accents." },
  ],
  structure: [
    { key: "structure-exploded", style: "Exploded structural diagram. Components pulled apart along an axis with leader labels, shadowless technical drawing, blueprint/ivory palette." },
    { key: "structure-cutaway", style: "Cutaway section. Interior layers revealed with numbered pins, side legend, material swatches, architectural rendering style." },
    { key: "structure-blueprint", style: "Blueprint specification sheet. Orthographic views, measurement arrows, title block, white technical linework on deep Prussian blue." },
    { key: "structure-anatomy", style: "Anatomical labeling plate. Central object/specimen with numbered parts and a neat legend column, cream paper, red and ink-blue accents." },
  ],
  mechanism: [
    { key: "mechanism-flow-arrows", style: "Mechanism flow diagram. Inputs enter left, transformation stages in the center, outputs right; thick arrows, gear/process icons, clean lab palette." },
    { key: "mechanism-circuit", style: "Circuit-board metaphor. Nodes, traces, gates, signal labels, oscilloscopic mini graph, dark substrate with neon cyan/gold accents." },
    { key: "mechanism-cause-effect", style: "Cause-effect cascade. Domino-like stacked panels showing triggers and outcomes, numbered arrows, high-contrast editorial palette." },
    { key: "mechanism-machine-section", style: "Machine cross-section. The process drawn as a fantastical apparatus with labeled chambers and moving arrows, engraved linework, brass and cream." },
  ],
  classification: [
    { key: "class-taxonomy-tree", style: "Taxonomy tree. Hierarchical branching diagram with specimen/type icons at leaves, Latin-label typography, naturalist green and parchment palette." },
    { key: "class-periodic-grid", style: "Periodic-table grid. Related classes as tiles with symbols, small numeric badges, strong legend, crisp science-poster palette." },
    { key: "class-family-crest", style: "Family-tree/crest layout. Parent groups as heraldic shields, descendant ribbons, lineage connectors, jewel-tone archival palette." },
    { key: "class-specimen-drawer", style: "Museum specimen drawer. Compartments for each type, pinned labels, accession numbers, shadowed cream-card compartments." },
  ],
  components: [
    { key: "components-inventory", style: "Parts inventory board. Tidy grid of components with numbered tags, micro descriptions, ruler marks, workshop-paper palette." },
    { key: "components-bento", style: "Bento-box anatomy. Modular rounded panels, one hero component large and supporting parts nested around it, soft shadows, modern pastel palette." },
    { key: "components-knolling", style: "Knolling layout. Every element laid out top-down at right angles with callout labels, photographic-but-illustrated product-board look." },
    { key: "components-legend-wheel", style: "Radial legend wheel. Central whole object, wedge segments for parts/features, thin radial leader lines, restrained editorial colors." },
  ],
  process: [
    { key: "process-recipe", style: "Recipe/process card. Numbered steps in large circles, ingredient/input chips, hand-drawn arrows, warm kitchen/workbench palette." },
    { key: "process-factory-line", style: "Factory-line schematic. Conveyor belt running across the page with stations for each step, tiny operator/tool glyphs, industrial yellow-gray palette." },
    { key: "process-loop", style: "Closed-loop cycle diagram. Circular process arrows around central outcome, stage cards at compass points, clean systems-thinking palette." },
    { key: "process-swimlane", style: "Swimlane workflow. Parallel lanes for actors/stages, crisp arrows and decision diamonds, monochrome business-process style with one bright accent." },
  ],
  data: [
    { key: "data-stat-poster", style: "Big-number statistical poster. One dominant statistic, supporting mini bar charts and icon arrays, bold Swiss typography, two-color print palette." },
    { key: "data-ledger", style: "Data ledger sheet. Precise ruled rows, small multiples, margin notes, stamped totals, green accountant-paper tint." },
    { key: "data-radar", style: "Radar/spider chart centerpiece. Axes around the subject, labeled metric dots, side key for definitions, dark analytical palette." },
    { key: "data-infometer", style: "Instrument-panel infographic. Gauges, meters, counters, and warning lights summarize figures, aviation cockpit palette." },
  ],
  comparison: [
    { key: "compare-versus", style: "Versus comparison card. Split-screen halves, mirrored callout boxes, central scale/axis, strong contrasting palettes but balanced typography." },
    { key: "compare-spec-table", style: "Spec-table faceoff. Rows of attributes with icon headers, highlighted deltas, compact editorial comparison typography." },
    { key: "compare-spectrum", style: "Spectrum map. Items placed along one or two labeled axes, gradient backdrop, legend chips, minimalist analytical style." },
    { key: "compare-trading-card", style: "Trading-card comparison. Several collectible-card panels with stats and small hero art, playful but legible sports-card treatment." },
  ],
  applications: [
    { key: "apps-use-case-cards", style: "Use-case card wall. Grid of scenario cards with icons, each connected to the central concept by thin colored lines, product-strategy palette." },
    { key: "apps-field-map", style: "Application field map. Central hub with spokes to domains, each spoke ending in a tiny scene/icon and one factual label, bright modern palette." },
    { key: "apps-toolbox", style: "Toolbox layout. Open toolbox/drawer with labeled uses as tools, tags, and fasteners, workshop illustration style." },
    { key: "apps-city-systems", style: "City-systems metaphor. Applications embedded as labeled buildings in an isometric city map, crisp vector style, civic colors." },
  ],
  culture: [
    { key: "culture-moodboard", style: "Cultural-reference montage. Overlapping sourced references, poster fragments, motifs, symbols, quote strips, and small contextual labels arranged as a coherent collage inside the page-wide style." },
    { key: "culture-zine", style: "DIY reference-zine montage. Xerox-like collage structure with clipped references, annotation arrows, caption blocks, and torn-edge panels, all translated into the page-wide style." },
    { key: "culture-gallery-wall", style: "Gallery-wall montage. Framed mini-panels for cultural examples/references with concise museum labels underneath, all sharing the page-wide medium and palette." },
    { key: "culture-semiotic-map", style: "Semiotic montage-map. Central emblem decomposed into labeled meanings, with surrounding cultural reference fragments connected by arrows and captions in the page-wide style." },
  ],
  works: [
    { key: "works-library-shelf", style: "Library shelf. Works/items appear as book spines or catalog cards ordered by date, with highlighted canonical examples, warm leather and paper palette." },
    { key: "works-discography", style: "Discography/filmography grid. Album/poster-like squares, release-year badges, connecting era bands, entertainment-magazine style." },
    { key: "works-catalogue-raisonne", style: "Catalogue raisonné page. Elegant object thumbnails, accession numbers, provenance/date metadata, quiet museum typography." },
    { key: "works-playbill", style: "Playbill roster. Marquee-style title, stacked program entries, role/creator badges, theatrical black-gold palette." },
  ],
  reception: [
    { key: "reception-review-clips", style: "Review-clipping collage. Critic/public response as newspaper snippets, star/rating motifs only if source provides them, annotated sentiment arrows." },
    { key: "reception-thermometer", style: "Reception thermometer. Vertical sentiment scale, pull-quote bubbles, audience/critic lanes, restrained red-blue palette." },
    { key: "reception-forum-map", style: "Public-discourse map. Clusters of viewpoints around the subject, speech-bubble labels, neutral moderation-board design." },
    { key: "reception-awards-wall", style: "Accolades wall. Laurels, plaques, citations, and dated badges arranged as a ceremonial wall display, velvet and gold accents." },
  ],
  legacy: [
    { key: "legacy-ripples", style: "Legacy ripple map. Central event/person/work creates concentric rings of later influence, labeled examples on each ring, waterline blue/cream palette." },
    { key: "legacy-family-tree", style: "Influence family tree. Branches from source to descendants/schools/adaptations, leaf labels, botanical archival style." },
    { key: "legacy-monument", style: "Monument plaque. Central symbolic monument with engraved legacy statements and date markers, stone, bronze, and parchment palette." },
    { key: "legacy-network", style: "Citation/influence network. Nodes for later effects connected by weighted lines, small legend, clean academic graph style." },
  ],
  controversy: [
    { key: "controversy-casefile", style: "Case-file briefing. Neutral evidence folders, timeline of claims/responses, redacted-document texture, sober navy/gray palette. Avoid sensationalism." },
    { key: "controversy-balance-scale", style: "Balance-scale layout. Two or more positions weighed in separate columns with verified fact cards, judicial parchment palette, calm tone." },
    { key: "controversy-debate-stage", style: "Debate-stage map. Podiums/position cards connected to disputed points, moderator notes, muted civic palette. Neutral and non-inflammatory." },
    { key: "controversy-risk-register", style: "Risk-register chart. Issues as rows with impact/response/status labels, precise compliance-report visual language, restrained colors." },
  ],
  governance: [
    { key: "gov-org-chart", style: "Institutional org chart. Formal hierarchy boxes, seal-like header, statute/document sidebar, navy, cream, and muted gold palette." },
    { key: "gov-capitol-flow", style: "Civic process flow. Bill/decision path through chambers/offices, stamp marks, document arrows, official report typography." },
    { key: "gov-constitution-page", style: "Constitutional parchment page. Articles/roles as illuminated clauses, marginal section numbers, dignified serif typography." },
    { key: "gov-committee-board", style: "Committee board. Nameplates/roles around a table diagram with responsibilities as callouts, sober institutional palette." },
  ],
  economy: [
    { key: "econ-market-board", style: "Market board. Ticker-like metric strips, supply/demand mini chart, commodity tags, green/black financial palette." },
    { key: "econ-value-chain", style: "Value-chain map. Producer-to-consumer flow with cost/value nodes, warehouse/ship/store glyphs, clean consulting-deck style." },
    { key: "econ-ledger-coins", style: "Ledger and coinage plate. Accounting rows, currency/asset icons, stamped totals, warm banknote palette." },
    { key: "econ-industry-cluster", style: "Industry cluster map. Companies/sectors as blocks in an industrial district, arrows for flows, pragmatic gray-orange palette." },
  ],
  ecology: [
    { key: "eco-food-web", style: "Food-web diagram. Species/habitat nodes connected by energy arrows, trophic levels stacked vertically, field-guide greens and earth tones." },
    { key: "eco-habitat-layers", style: "Habitat layers. Cross-section from canopy/surface/depth to ground, organisms/processes pinned to strata, naturalist watercolor style." },
    { key: "eco-season-wheel", style: "Seasonal ecology wheel. Four-season ring around central organism/place, phenology markers, soft natural palette." },
    { key: "eco-conservation-map", style: "Conservation status map. Range silhouette, threat badges, protected-area markers, sober field-report palette." },
  ],
  medicine: [
    { key: "med-clinical-chart", style: "Clinical chart. Symptom/diagnosis/treatment blocks on a clipboard sheet, precise medical icons, blue-gray hospital palette." },
    { key: "med-body-map", style: "Body-system map. Affected anatomy highlighted with leader labels, small mechanism inset, clean anatomical atlas colors." },
    { key: "med-pathway", style: "Medical pathway. Patient journey or biological pathway as stepwise flow, decision nodes, safety-green/clinical-blue palette." },
    { key: "med-microscope", style: "Microscope field plate. Circular magnified view, scale bar, specimen labels, lab-note sidebar, sterile cream and teal palette." },
  ],
  sports: [
    { key: "sport-playbook", style: "Coach playbook. Field/court diagram with route arrows, player-number circles, chalkboard texture, team-color accents." },
    { key: "sport-scorecard", style: "Scorecard/stat sheet. Box-score rows, season timeline, trophy/medal badges, crisp sports-broadcast palette." },
    { key: "sport-card", style: "Vintage sports card. Hero action silhouette, stat strip, gum-card border, saturated team-inspired palette." },
    { key: "sport-bracket", style: "Tournament bracket. Progression tree, match/result nodes, champion highlight, arena-lighting palette." },
  ],
  media: [
    { key: "media-storyboard", style: "Storyboard sheet. Sequential panels with scene/action captions and production notes, pencil-blue animation-board aesthetic." },
    { key: "media-interface", style: "Interface teardown. Screen/mock frame with labeled UI/media elements, timeline scrubber, modern dark-mode product palette." },
    { key: "media-broadcast", style: "Broadcast graphics package. Lower-third bars, channel-guide grid, waveform/signal motifs, saturated TV-news palette." },
    { key: "media-poster-wall", style: "Poster wall. Key themes as pasted posters around a central title treatment, halftone print texture, era-matched colors." },
  ],
  misc: [
    { key: "misc-field-notes", style: "Field-notes page. Notebook grid, sketched icon, three labeled observation boxes, pencil arrows, cream paper with one vivid accent." },
    { key: "misc-explainer-cards", style: "Explainer card stack. Overlapping cards for definition, key facts, examples, and implications, clean modern editorial palette." },
    { key: "misc-poster-system", style: "Swiss poster system. Huge asymmetric headline, modular grid, geometric pictograms, strict two-color palette, plenty of negative space." },
    { key: "misc-museum-label", style: "Museum label plus object diagram. One restrained hero glyph, numbered facts, curator-caption typography, quiet gallery palette." },
  ],
};

const SECTION_STYLE_WIGGLES: Array<{ key: string; text: string }> = [
  { key: "micro-framing", text: "Allow a small variation in framing, margin ornaments, and label placement, but keep the page-wide medium, palette, typography family, texture, and overall art direction." },
  { key: "micro-density", text: "Adjust information density to the section: denser for data/history, airier for definitions, while preserving the same visual skin as the overview." },
  { key: "micro-accent", text: "Use one minor accent motif derived from this section's subject, translated into the overview's established style rather than introducing a new genre." },
  { key: "micro-composition", text: "Vary the composition geometry only: radial, vertical, split, grid, or sequence as appropriate. Do not change the global aesthetic language." },
  { key: "micro-icon-language", text: "Use section-specific icons/diagrams, but draw them in the same icon language and materials established by the page overview." },
  { key: "micro-scale", text: "Shift scale from macro overview to close-up detail when useful, but keep colors, surface texture, and typographic voice consistent with the page." },
  { key: "micro-captioning", text: "Let captions, labels, and callouts adapt to the section structure while remaining in the same typographic system as the article." },
  { key: "micro-rhythm", text: "Create a different visual rhythm from neighboring sections through panel count and hierarchy, not through a different art style." },
  { key: "micro-material", text: "If the structure mentions materials like paper, blueprint, neon, or parchment, reinterpret those as layout metaphors; the actual rendering must follow the page-wide style." },
  { key: "micro-background", text: "Background treatment may be lighter/darker or more/less textured than the overview, but must clearly belong to the same page family." },
  { key: "micro-ornament", text: "Use small section-specific ornaments at corners/dividers only; do not let ornament override the global style." },
  { key: "micro-perspective", text: "Choose the best perspective for the content — map, cutaway, board, chart, montage, or timeline — while maintaining the overview's visual DNA." },
  { key: "micro-hierarchy", text: "Change hierarchy emphasis — one big number, many small nodes, central diagram, or side legend — according to content, without changing the style genre." },
  { key: "micro-texture", text: "Texture intensity can vary subtly by section, but the texture type must match the overview (e.g. vaporwave glow stays vaporwave glow; engraving stays engraving)." },
  { key: "micro-panel-shape", text: "Panel shapes may vary — cards, ribbons, circles, strips, nested boxes — but use the same stroke weight and finish as the overview." },
  { key: "micro-camera", text: "Use a section-appropriate visual camera distance: close-up for components, wide shot for geography, sequence for timelines, same page art direction throughout." },
  { key: "micro-emphasis", text: "Emphasize the one strongest factual idea in the section, with supporting facts arranged around it in the same visual language as the page." },
  { key: "micro-divider", text: "Use dividers, rules, arrows, and leader lines suited to the section structure, but styled exactly like the overview's rules/arrows/lines." },
  { key: "micro-motif", text: "Introduce at most one new motif from the section content; it should feel like a chapter-specific variation inside the same designed book." },
  { key: "micro-legibility", text: "Prioritize readability over novelty: structural diversity should clarify the section, not create an unrelated poster." },
  { key: "micro-spatial", text: "For spatial subjects, lean into maps/cutaways; for abstract subjects, lean into diagrams; for cultural references, lean into montage — all inside the same style system." },
  { key: "micro-era", text: "If the section has an era, reflect it through content objects and layout choices, not by abandoning the page's chosen art style." },
  { key: "micro-symbols", text: "Symbols may vary per section, but icon stroke, fill, rendering medium, and color logic must match the overview." },
  { key: "micro-series", text: "Make the section feel like one plate in a coherent series: distinct structure, same publication/art-world." },
  { key: "micro-diagram", text: "Prefer a diagrammatic structure when the content explains relations or mechanisms; diagram styling must inherit from the overview." },
  { key: "micro-montage", text: "For cultural-reference or reception content, prefer a montage/collage of sourced references, adapted into the overview style." },
  { key: "micro-narrative", text: "For story/history content, use a sequential narrative structure with consistent page-wide style treatment." },
  { key: "micro-index", text: "For list/category content, use an index/catalog structure with consistent page-wide typography and color." },
];

export const SECTION_STYLE_PROMPT_SPACE = Object.values(SECTION_STYLE_LIBRARY).flat().length * SECTION_STYLE_WIGGLES.length;

const SECTION_TYPE_RULES: Array<{ type: SectionStyleType; patterns: RegExp[] }> = [
  { type: "origin", patterns: [/\betymolog/i, /\borigin/i, /\bname\b/i, /\bterminology\b/i, /\bdefinition\b/i] },
  { type: "chronology", patterns: [/\btimeline\b/i, /\bchronolog/i, /\bdates?\b/i] },
  { type: "history", patterns: [/\bhistory\b/i, /\bearly\b/i, /\bbackground\b/i, /\bdevelopment\b/i, /\bfounded\b/i] },
  { type: "biography", patterns: [/\blife\b/i, /\bcareer\b/i, /\bpersonal\b/i, /\bdeath\b/i, /\bfamily\b/i, /\beducation\b/i] },
  { type: "geography", patterns: [/\bgeograph/i, /\blocation\b/i, /\bclimate\b/i, /\btopograph/i, /\broute\b/i, /\bmap\b/i] },
  { type: "demographics", patterns: [/\bdemograph/i, /\bpopulation\b/i, /\bethnic/i, /\blanguage[s]?\b/i, /\breligion\b/i] },
  { type: "structure", patterns: [/\barchitecture\b/i, /\bstructure\b/i, /\bdesign\b/i, /\blayout\b/i, /\bconstruction\b/i] },
  { type: "mechanism", patterns: [/\bmechanism\b/i, /\bfunction\b/i, /\boperation\b/i, /\bhow it works\b/i, /\bphysics\b/i] },
  { type: "classification", patterns: [/\bclassification\b/i, /\btaxonom/i, /\btypes?\b/i, /\bvarieties\b/i, /\bspecies\b/i, /\bsubspecies\b/i] },
  { type: "components", patterns: [/\bcomponents?\b/i, /\bparts?\b/i, /\bfeatures?\b/i, /\bcharacteristics\b/i] },
  { type: "process", patterns: [/\bprocess\b/i, /\bproduction\b/i, /\bmanufactur/i, /\bmethod\b/i, /\bpreparation\b/i, /\bworkflow\b/i] },
  { type: "data", patterns: [/\bstats?\b/i, /\bstatistics\b/i, /\brecords?\b/i, /\bperformance\b/i, /\bresults?\b/i] },
  { type: "comparison", patterns: [/\bcomparison\b/i, /\bversus\b/i, /\bcompared\b/i, /\bdifferences\b/i] },
  { type: "applications", patterns: [/\buses?\b/i, /\bapplications?\b/i, /\bpractice\b/i, /\bimplementation\b/i] },
  { type: "culture", patterns: [/\bculture\b/i, /\bsociety\b/i, /\btraditions?\b/i, /\bsymbolism\b/i, /\bpopular culture\b/i] },
  { type: "works", patterns: [/\bworks?\b/i, /\bbibliography\b/i, /\bdiscography\b/i, /\bfilmography\b/i, /\bpublications?\b/i, /\bproducts?\b/i] },
  { type: "reception", patterns: [/\breception\b/i, /\bcriticism\b/i, /\breviews?\b/i, /\bawards?\b/i, /\bhonou?rs\b/i] },
  { type: "legacy", patterns: [/\blegacy\b/i, /\binfluence\b/i, /\bimpact\b/i, /\bcommemoration\b/i, /\bmemorials?\b/i] },
  { type: "controversy", patterns: [/\bcontrovers/i, /\bdispute\b/i, /\bcritique\b/i, /\bscandal\b/i, /\bconflict\b/i] },
  { type: "governance", patterns: [/\bgovernment\b/i, /\bpolitics\b/i, /\badministration\b/i, /\borganization\b/i, /\bmanagement\b/i, /\blaw\b/i] },
  { type: "economy", patterns: [/\beconom/i, /\bindustry\b/i, /\bfinance\b/i, /\bbusiness\b/i, /\bmarket\b/i] },
  { type: "ecology", patterns: [/\becolog/i, /\bhabitat\b/i, /\bconservation\b/i, /\benvironment\b/i, /\bdiet\b/i] },
  { type: "medicine", patterns: [/\bmedical\b/i, /\bhealth\b/i, /\bdisease\b/i, /\btreatment\b/i, /\bsymptoms?\b/i, /\bdiagnos/i] },
  { type: "sports", patterns: [/\bsport\b/i, /\bseason\b/i, /\bteam\b/i, /\bplayer\b/i, /\bcompetition\b/i] },
  { type: "media", patterns: [/\bmedia\b/i, /\bplot\b/i, /\bgameplay\b/i, /\bepisodes?\b/i, /\badaptations?\b/i] },
];

const CATEGORY_DEFAULT_SECTION_TYPE: Record<string, SectionStyleType> = {
  place: "geography",
  science: "mechanism",
  technology: "structure",
  nature: "classification",
  culture: "culture",
  sports: "sports",
  food: "process",
  math: "mechanism",
  medicine: "medicine",
  transport: "structure",
  astronomy: "data",
  architecture: "structure",
  person: "biography",
  event: "history",
};

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function inferSectionType(args: {
  sectionTitle: string;
  sectionText: string;
  pageCategoryKey?: string | null;
}): SectionStyleType {
  const haystack = `${args.sectionTitle}\n${args.sectionText.slice(0, 900)}`;
  for (const rule of SECTION_TYPE_RULES) {
    if (rule.patterns.some((p) => p.test(haystack))) return rule.type;
  }
  const key = args.pageCategoryKey ?? "";
  return CATEGORY_DEFAULT_SECTION_TYPE[key] ?? "misc";
}

export function selectSectionInfographicStyle(args: {
  pageTitle: string;
  sectionTitle: string;
  sectionLevel: number;
  sectionText: string;
  sectionIndex: number;
  pageCategoryKey?: string | null;
  usedKeys?: Set<string>;
}): SectionStylePick {
  const type = inferSectionType(args);
  const variants = SECTION_STYLE_LIBRARY[type] ?? SECTION_STYLE_LIBRARY.misc;
  const seed = hashString(`${args.pageTitle}|${args.sectionTitle}|${args.sectionLevel}|${args.sectionIndex}|${type}`);

  for (let attempt = 0; attempt < variants.length; attempt++) {
    const variant = variants[(seed + args.sectionIndex + attempt) % variants.length];
    if (!args.usedKeys?.has(variant.key)) {
      args.usedKeys?.add(variant.key);
      const wiggle = SECTION_STYLE_WIGGLES[(seed + args.sectionIndex + attempt) % SECTION_STYLE_WIGGLES.length];
      const prompt = `Content structure: ${variant.style} ${wiggle.text}`;
      return { type, key: variant.key, structure: variant.style, wiggleKey: wiggle.key, wiggle: wiggle.text, prompt };
    }
  }

  // Very long pages can exhaust a type's variants. Fall back across the whole library
  // so adjacent sections still get different visual systems whenever possible.
  const all = Object.values(SECTION_STYLE_LIBRARY).flat();
  for (let attempt = 0; attempt < all.length; attempt++) {
    const variant = all[(seed + args.sectionIndex + attempt) % all.length];
    if (!args.usedKeys?.has(variant.key)) {
      args.usedKeys?.add(variant.key);
      const wiggle = SECTION_STYLE_WIGGLES[(seed + args.sectionIndex + attempt) % SECTION_STYLE_WIGGLES.length];
      const prompt = `Content structure: ${variant.style} ${wiggle.text}`;
      return { type, key: variant.key, structure: variant.style, wiggleKey: wiggle.key, wiggle: wiggle.text, prompt };
    }
  }

  const variant = variants[seed % variants.length];
  const wiggle = SECTION_STYLE_WIGGLES[(seed + args.sectionIndex) % SECTION_STYLE_WIGGLES.length];
  const prompt = `Content structure: ${variant.style} ${wiggle.text}`;
  return { type, key: variant.key, structure: variant.style, wiggleKey: wiggle.key, wiggle: wiggle.text, prompt };
}
