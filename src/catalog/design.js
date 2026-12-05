import {pack} from './build.js';
export const designPacks = [
 [
  "anti-slop",
  "Anti-AI UI & design critique",
  "Research-grounded design audits, remediation and genuine product identity.",
  [
   "https://github.com/erkamyaman/unslop-anything",
   "https://github.com/pbakaus/impeccable",
   "https://github.com/anthropics/skills/tree/main/skills/frontend-design",
   "https://www.w3.org/TR/wcag/"
  ],
  [
   [
    "Unslop Anything — master remediation",
    "unslop-anything,anti-slop,review",
    "Inspect the actual running experience and common UI primitives. Identify generic card grids, meaningless ornaments, fictional statistics, stock hero sections, broken controls and desktop assumptions on mobile. Decide whether the scope needs targeted repair or a new visual direction. Use the installed Unslop Anything skill if available; otherwise manually diagnose and treat.",
    "Severity-ranked findings with route/component evidence, chosen direction, shared-component fixes, before/after checks, detector output if actually run."
   ],
   [
    "Unslop Anything — review only",
    "unslop-anything,audit,no-edits",
    "Inspect the top user tasks, rendered pages, navigation, typography, copy, mobile behavior and source. Use review mode if installed; do not edit any files.",
    "Diagnosis, evidence, task impact, suggested remedies, preserved strengths and limitations."
   ],
   [
    "Unslop Anything — targeted treatment",
    "unslop-anything,treat,redesign",
    "Treat the requested screen, not the entire product. Preserve existing brand and action placement unless task evidence justifies change. Correct shared tokens and components first.",
    "Before/after decisions, narrow implementation, regression results and deliberate exceptions."
   ],
   [
    "Unslop Anything — brand chart",
    "unslop-anything,brand,chart",
    "Record product purpose, audience, top three tasks, visual assets, type/color/motion conventions and deliberate exceptions. Use the skill chart workflow if installed.",
    "Durable project design reference and product-specific review rules."
   ],
   [
    "Unslop Anything — detector follow-up",
    "unslop-anything,ci,detector",
    "Check installed version and supported flags; run source detection, compare against a recorded baseline, investigate false positives, and separately inspect screens.",
    "Reproducible commands, new/resolved findings, justified exceptions, rendered review."
   ],
   [
    "Impeccable — shape the product",
    "impeccable,design,planning",
    "Use shape or an equivalent design planning process to identify users, tasks, content hierarchy and brand vocabulary. Compare two contrasting visual directions before implementation.",
    "Product brief, selected direction, information architecture, component/state inventory and sequence."
   ],
   [
    "Impeccable — critique and audit",
    "impeccable,accessibility,audit",
    "Separate subjective visual critique from measurable accessibility, responsive, performance and interaction-integrity defects. Use the installed skill when possible.",
    "Evidence-linked findings by severity, preserved strengths, remediation priorities and testable criteria."
   ],
   [
    "Impeccable — polish and harden",
    "impeccable,polish,edge-cases",
    "Refine incumbent design, rather than hiding a redesign. Audit spacing, typography, language expansion, slow loads, long content, focus and mobile keyboard.",
    "Narrow patch, improved components, edge-case matrix and regression evidence."
   ],
   [
    "Impeccable — distill complexity",
    "impeccable,ux,simplify",
    "Trace the most frequent workflow. Remove redundant navigation, repeated labels, premature decisions, competing actions and unnecessary interruptions while retaining advanced functionality.",
    "Before/after task steps, simplified flow and accessible implementation."
   ],
   [
    "Impeccable — typeset and colorize",
    "impeccable,typography,color",
    "Choose type roles, weights, line lengths, semantic colors and contrast from actual content and brand. Add expressive color only where it conveys meaning.",
    "Type/color specimens, tokens, light/dark mapping and representative screen checks."
   ],
   [
    "Frontend design skill — distinctive art direction",
    "frontend-design,art-direction,creative",
    "Read the installed frontend-design skill when available. Derive a concept from the product's actual subject, audience, materials and culture; reject interchangeable compositions.",
    "Two distinct concepts, selected vocabulary, production implementation identifiable without its logo."
   ],
   [
    "Stop generic SaaS landing pages",
    "anti-slop,landing-page,marketing",
    "Replace an interchangeable headline-stat-card composition with a product-specific opening, real proof, useful demonstration and editorial content sequence.",
    "Page narrative, section wireframes, grounded copy, functional conversion path."
   ],
   [
    "No fake metrics, clients or testimonials",
    "anti-slop,trust,copy",
    "Audit every statistic, logo, rating, testimonial, usage counter and award. Remove unsupported claims or label demonstration data explicitly.",
    "Claim inventory, sources, corrected text and checks preventing sample/live confusion."
   ],
   [
    "Remove nested dashboard cards",
    "anti-slop,dashboard,layout",
    "Separate actual editable objects from decorative containers. Use hierarchy, alignment, dividers and meaningful group boundaries instead of card-on-card shells.",
    "Hierarchy map, shared component changes, density comparison and task validation."
   ],
   [
    "Remove decorative icon clutter",
    "anti-slop,icons,hierarchy",
    "Audit every icon, colored tile and status dot. Retain indicators only when they communicate a category, action or verified state. Normalize size and stroke; name icon-only controls.",
    "Icon usage guide, cleaned screens, accessibility checks."
   ],
   [
    "Replace generic AI marketing copy",
    "anti-slop,ux-writing,content",
    "Replace vague superlatives and filler with domain-specific language, concrete value, recoverable errors and direct actions. Keep actual product claims accurate.",
    "Before/after copy, final interface strings, glossary and factual review."
   ],
   [
    "Design without default gradients",
    "anti-slop,brand,color",
    "Determine whether blur, glow and gradients serve a real design concept. Derive a palette from assets and use composition/type for hierarchy; preserve justified branded effects.",
    "Semantic palette, examples, contrast evidence and effect rationale."
   ],
   [
    "Human-made editorial composition",
    "anti-slop,editorial,grid",
    "Create reading rhythm with content-driven image placement, intentional alignment, differing scales and whitespace. Avoid identical cards and centered headings everywhere.",
    "Desktop/mobile grid, reading order, image treatment and reflow checks."
   ],
   [
    "Real screenshots instead of fake product art",
    "anti-slop,assets,demo",
    "Use actual product screens to demonstrate primary benefits; crop for legibility, provide alt text and distinguish mockups from shipped functions.",
    "Asset inventory, image placements, accurate captions and performance checks."
   ],
   [
    "Native mobile anti-slop audit",
    "anti-slop,mobile,android,ios",
    "Review system back, safe areas, keyboard, touch targets, scroll restoration, lifecycle and permissions. Remove desktop-only hover and fake native navigation assumptions.",
    "Platform findings, corrected patterns, device test plan."
   ],
   [
    "All buttons must actually work",
    "anti-slop,interaction,testing",
    "Inventory controls and trace each to a real action. Verify disabled, loading, success, error and retry behavior. Remove inert decorative actions and unsupported status.",
    "Control-to-action matrix, fixes and automated tests for critical flows."
   ],
   [
    "Accessibility-first redesign",
    "anti-slop,wcag,accessibility",
    "Audit semantic elements, labels, focus, reflow, contrast, form errors, motion and assistive technology against WCAG 2.2 AA. Fix primitives rather than sprinkling ARIA.",
    "Criterion-linked findings, remediation and explicit manual/automated verification."
   ],
   [
    "Visual identity stress test",
    "anti-slop,branding,review",
    "Compare three appropriate public references; identify common industry conventions versus brand-specific identity. Remove the logo mentally and test whether the interface still feels product-specific.",
    "Comparison matrix, differentiated principles and targeted fixes."
   ],
   [
    "Responsive anti-slop review",
    "anti-slop,responsive,layout",
    "Walk at 320, 390, 768, 1024 and 1440 CSS pixels and 200% zoom. Check overflow, hidden actions, long content, reading width, touch and keyboard.",
    "Viewport findings, patches, screenshots when available."
   ],
   [
    "Final human quality gate",
    "anti-slop,release,design-qa",
    "Review real first-time and returning tasks end to end. Prioritize broken tasks, confusion, inconsistency and polish in that order. Judge screenshots alongside function and accessibility.",
    "Release verdict, priority backlog, actual tests and gaps."
   ]
  ],
  "design"
 ],
 [
  "websites",
  "Complete website blueprints",
  "Full-site prompts with domain-specific pages, content, behavior and design direction.",
  [
   "https://github.com/anthropics/skills/tree/main/skills/frontend-design",
   "https://github.com/erkamyaman/unslop-anything",
   "https://www.w3.org/TR/wcag/"
  ],
  [
   [
    "Game studio — cinematic portfolio",
    "website,gaming,studio",
    "Build a studio homepage led by supplied game artwork/trailer, owned game catalog with platforms and release status, game detail routes, studio mission/values, news archive, careers and contact. Use restrained editorial navigation.",
    "Route tree, game/news CMS schema, publishing tools, responsive media, real platform links and verified navigation."
   ],
   [
    "MMORPG official website",
    "website,mmorpg,game",
    "Create lore, classes, factions/schools, screenshots/trailer, patch notes, download/system requirements, account entry and real rankings/server status integrations. Let game artwork anchor identity.",
    "Site map, CMS, account/download boundaries, loading/error states and mobile layouts.",
    "Do not invent server populations or claim payment support without real backend."
   ],
   [
    "Game prelaunch campaign",
    "website,game,prelaunch",
    "Create a reveal anchored in real gameplay material: premise, gameplay pillars, trailer/gallery, platforms, wishlist/opt-in and FAQ.",
    "Story sections, real CTA integration, accessible media and social metadata."
   ],
   [
    "Indie game devlog and portfolio",
    "website,game,portfolio",
    "Feature projects, downloadable builds, dev diaries, roadmap, screenshots, press kit and contact. Reflect the game art style without sacrificing readability.",
    "Project and diary templates, build links, content model, accessible gallery and deployment."
   ],
   [
    "SaaS product website",
    "website,saas,marketing",
    "Use an authentic demo, workflow-specific benefits, use-case routes, integrations, verified customer stories, actual pricing and FAQ. Make the conversion journey clear.",
    "Public routes, CMS content, pricing config, demo/contact integration and conversion tests."
   ],
   [
    "Developer tool homepage",
    "website,developer,docs",
    "Lead with a copyable quickstart and real terminal/product demo. Include compatibility, docs, changelog, downloads, license and support channels.",
    "Home/docs/release routes, syntax-highlighted examples, source links, mobile code scroll."
   ],
   [
    "Open-source project website",
    "website,open-source,community",
    "Present problem, install, runnable example, architecture, supported environments, contribution, governance, license and releases.",
    "Content routes, versioned releases, docs search and validated examples."
   ],
   [
    "Developer personal portfolio",
    "website,portfolio,developer",
    "Show selected projects and evidence-based outcomes, case studies, role/skills, resume, technical writing and contact. Avoid fictional skill percentages.",
    "Project model, case study templates, accessible gallery and real contact links."
   ],
   [
    "Creative agency portfolio",
    "website,agency,design",
    "Use supplied work as the visual lead, editorial grids, case-study narratives, services, team, journal and inquiry.",
    "Project detail system, image art direction, content editor, inquiry form and image performance."
   ],
   [
    "Software engineering agency",
    "website,agency,software",
    "Explain services, technical expertise, engagement process, real case studies, team and inquiry. Clearly distinguish illustration from actual results.",
    "Service/case study templates, CMS, inquiry workflow and SEO."
   ],
   [
    "Corporate company website",
    "website,corporate,brand",
    "Create company profile, leadership, mission, products/services, news, governance when relevant, careers and contact. Use authoritative typography and consistent navigation.",
    "Routes, publishing roles, multilingual-ready content, accessible documents and forms."
   ],
   [
    "Government services portal",
    "website,government,public-service",
    "Organize around citizen tasks: services, eligibility, applications, forms, announcements, directories, locations, transparency and contact. Optimize for accessibility and low bandwidth.",
    "Service templates, search, publishing roles, accessible downloads, official references and feedback."
   ],
   [
    "University website",
    "website,education,university",
    "Build admissions, programs, academic units, student services, campus life, faculty, news/events and contact. Offer direct current-student and prospective-student journeys.",
    "Program schema, admissions routes, calendar, directories and CMS."
   ],
   [
    "School of law website",
    "website,law,education",
    "Include JD admissions, curriculum, faculty, student services, calendar, law library, publications and announcements. Prioritize accurate official deadlines and accessible long-form content.",
    "Academic content models, calendar, downloads, faculty profiles and publishing workflow."
   ],
   [
    "Online course marketplace",
    "website,education,marketplace",
    "Build course discovery, filters, instructor profile, curriculum preview, enrollment, learner dashboard and lessons. Reflect real pricing and progress.",
    "Course/enrollment models, access rules, mobile lesson player, payment contract and E2E tests."
   ],
   [
    "Documentation and knowledge base",
    "website,docs,knowledge-base",
    "Create versioned docs, searchable hierarchy, breadcrumbs, on-page TOC, code blocks, next/previous navigation, changelog and feedback.",
    "Content format, search index, versioning, deep links and example verification."
   ],
   [
    "API developer portal",
    "website,api,docs",
    "Include quickstart, auth, SDK installation, endpoint reference, schemas, rate limits, errors, webhooks and changelog. Separate test and production credentials.",
    "OpenAPI reference, code tabs, copy actions, fixtures, search and version consistency."
   ],
   [
    "News and editorial publication",
    "website,news,editorial",
    "Build lead story, topical sections, author/archive pages, article layout, search and subscription. Keep provenance, dates, correction policy and readability central.",
    "Editorial content schema, publishing workflow, responsive article and metadata."
   ],
   [
    "Technical blog",
    "website,blog,technical",
    "Design readable articles, chronological archive, tags, RSS, TOC, code samples, citations and author profile.",
    "Content-driven routes, RSS, tag/search index, accessible code and social previews."
   ],
   [
    "E-commerce storefront",
    "website,ecommerce,retail",
    "Create search/categories, filters, variant/product details, real inventory, cart, checkout, orders, returns and support. Show actual charges and delivery terms.",
    "Product/cart models, payment integration boundary, checkout states and mobile tests."
   ],
   [
    "Digital goods marketplace",
    "website,marketplace,digital",
    "Build previews, categories, seller pages, licensing, cart, secure entitlements, download and purchase history. Avoid fake fulfillment.",
    "Catalog/entitlement models, signed downloads, payment contract and moderation."
   ],
   [
    "Restaurant or cafe",
    "website,restaurant,food",
    "Use real menu, dietary information, supplied prices, hours, location, booking/ordering links and licensed food photos.",
    "Menu schema, mobile layout, real booking/ordering link, accessible imagery and contact."
   ],
   [
    "Hotel or resort booking website",
    "website,travel,hospitality",
    "Show rooms, actual photographs, amenities, policies, location and booking availability. Clarify occupancy, rates, dates and cancellation terms.",
    "Room/rate schema, date search, booking contract, gallery and error states."
   ],
   [
    "Travel destination guide",
    "website,travel,editorial",
    "Build destination guides, itineraries, transport, map when supported, seasonal advice and accessible practical information. Separate editorial advice from live availability.",
    "Destination templates, tagged search, source/date fields and image credits."
   ],
   [
    "Healthcare clinic website",
    "website,healthcare,clinic",
    "Organize services, verified clinicians, appointment information, insurance if supplied, location, patient resources and urgent-care guidance. Minimize sensitive intake.",
    "Public pages, secure booking boundary, accessible forms and privacy checklist."
   ],
   [
    "Law firm website",
    "website,legal,professional",
    "Build practice areas, attorney profiles, publications, contact and consultation intake. Use jurisdiction-appropriate copy; no guaranteed outcomes or invented credentials.",
    "Practice/attorney schema, minimal secure intake, accessibility and factual review."
   ],
   [
    "Real estate listings",
    "website,real-estate,listing",
    "Create filters, listing detail, gallery, actual prices/attributes, map, agent contact and saved properties. Handle stale/unavailable listings.",
    "Listing schema, filter URL state, contact path, freshness indicators and mobile tests."
   ],
   [
    "Architecture and interiors studio",
    "website,architecture,portfolio",
    "Use an image-led portfolio, project detail with materials and context, studio philosophy and inquiry. Build measured spatial editorial grids.",
    "Project model, responsive images, accessible gallery and inquiry."
   ],
   [
    "Event and conference website",
    "website,event,conference",
    "Build overview, real date/location, schedule, speakers, tracks, registration, travel/accessibility and FAQ. Handle time zones and updates.",
    "Event/session schema, schedule filters, registration integration and mobile agenda."
   ],
   [
    "Nonprofit community organization",
    "website,nonprofit,community",
    "Present mission, programs, documented impact, volunteering, events, donation and reports. Respect donor privacy.",
    "Program/event models, volunteer form, donation boundary and publishing governance."
   ],
   [
    "Job board",
    "website,jobs,career",
    "Create searchable actual vacancies, filters, role details, employers, saved jobs, applications and moderation. Show closing dates.",
    "Job/company schema, filter routes, posting workflow, spam controls and accessible application."
   ],
   [
    "Professional directory",
    "website,directory,search",
    "Create structured profiles, categories, filters, contact and comparison. Make verification and freshness clear; do not expose private contact details.",
    "Profile schema, search index, moderation, accessible profiles and privacy checks."
   ],
   [
    "Community forum",
    "website,forum,community",
    "Create topics, threaded replies, reactions, notifications, moderation/reporting and profile settings. Prioritize conversation readability.",
    "Topic/post models, roles, rate limits, accessible editor and contribution tests."
   ],
   [
    "Knowledge-sharing Q&A",
    "website,qa,community",
    "Build question discovery, tags, answers, accepted answers, voting, duplicates, profiles and moderation.",
    "Question model, ranking rules, contributor controls and E2E tests."
   ],
   [
    "Creator profile and link hub",
    "website,creator,profile",
    "Create compact identity-led bio, real links, featured work, socials and contact. Use accessible touch-friendly hierarchy, not generic gradient cards.",
    "Editable link config, responsive page, metadata and broken-link checks."
   ],
   [
    "Podcast and audio publication",
    "website,podcast,media",
    "Create show home, episode archive, transcripts, audio player, guests, subscription and search. Provide clear playback state.",
    "Episode model, player, transcripts, RSS, accessible media and loading checks."
   ],
   [
    "Photography portfolio",
    "website,photography,portfolio",
    "Sequence selected images and collections with captions, bio, services and inquiry. Make navigation predictable and images fast.",
    "Collection templates, alt text/credits, optimized images and accessible lightbox."
   ],
   [
    "Music artist website",
    "website,music,artist",
    "Present discography, listening links, supplied tour dates, videos, merch, bio and press kit. Derive style from artwork and genre.",
    "Release/event models, accessible media, responsive layouts and metadata."
   ],
   [
    "Product comparison and reviews",
    "website,comparison,reviews",
    "Build evidence-based spec comparisons, filters, details, dated sources, methodology and relevant affiliate disclosures.",
    "Comparison schema, accessible tables, source freshness, mobile alternatives and tests."
   ],
   [
    "Financial services information",
    "website,finance,trust",
    "Explain services, eligibility, fees, risks, contact and secure account access only if integrated. Avoid invented returns or regulatory claims.",
    "Disclosure model, secure form boundaries, accessible routes and fact review."
   ],
   [
    "Insurance quote funnel",
    "website,insurance,forms",
    "Explain supplied coverage/exclusions, qualification questions, quote request and follow-up. Distinguish estimates from binding offers.",
    "Coverage/quote schema, accessible steps, validation and privacy tests."
   ],
   [
    "Local service business",
    "website,local-business,services",
    "Build service pages, service areas, hours, estimate approach, real contact and booking/request. Prioritize mobile call/request actions.",
    "Service model, contact integration, map/link fallback and conversion checks."
   ],
   [
    "Construction contractor",
    "website,construction,portfolio",
    "Show services, completed projects, actual credentials, safety/quality approach, request estimate and contact.",
    "Project/service templates, inquiry, responsive media and factual claims review."
   ],
   [
    "Logistics shipment portal",
    "website,logistics,tracking",
    "Create service pages, quote, tracking lookup, event timeline, account and support. Never invent shipment events.",
    "Tracking/quote API contract, error and missing states, auth and responsive tests."
   ],
   [
    "Help center and customer support",
    "website,support,help-center",
    "Create search-first articles, top tasks, service status, escalation and ticket history where integrated. Avoid intrusive chatbot prompts.",
    "Article schema, search relevance, ticket boundary and no-results recovery."
   ],
   [
    "Product waitlist and launch",
    "website,waitlist,launch",
    "Explain real product, audience, stage, opt-in and FAQ. Avoid fake scarcity, queue positions or unsupported launch promises.",
    "Accessible form, consent, storage/provider integration, error/success and metadata."
   ],
   [
    "Multi-tenant SaaS workspace",
    "website,saas,admin",
    "Create authenticated navigation, tenant switcher, real dashboard, roles, settings, billing status and primary CRUD. Optimize repeat tasks.",
    "Route/permission matrix, tenant isolation, actual contracts and E2E role tests."
   ],
   [
    "Design system and UI catalog",
    "website,design-system,components",
    "Build searchable component registry with interactive previews, variants, guidance, copyable code, tokens, themes and changelog. Label static vs runnable examples.",
    "Registry, safe preview sandbox, export, accessible docs, themes and visual tests."
   ],
   [
    "Administrative CMS",
    "website,cms,admin",
    "Build content inventory, drafts, publishing workflow, roles, revisions, media, preview, schedule and audit log. Focus on editing/search/recovery.",
    "Content schema, state machine, permission checks, editor and publishing tests."
   ],
   [
    "AI chatbot workspace",
    "website,chatbot,ai",
    "Create conversations, streaming/cancel, citations when grounded, data sources, prompt manager, history, retry and settings. Make user tasks primary, not AI decoration.",
    "Conversation/source models, provider contracts, RAG/eval boundaries and security tests."
   ],
   [
    "Offline personal productivity app",
    "website,pwa,local-first",
    "Build fast local CRUD workspace, shortcuts, offline indicator, backup, restore, optional sync and conflict handling. No mandatory account.",
    "Storage adapters, PWA shell, backup format, responsive UI and offline recovery tests."
   ],
   [
    "Interactive educational simulator",
    "website,education,simulation",
    "Create lessons with actual interactive model, inputs, explanations, resets, accessible alternatives and explicit assumptions.",
    "Model validation, controls, lesson content, mobile and regression tests."
   ],
   [
    "Enterprise analytics dashboard",
    "website,analytics,dashboard",
    "Start from real decisions; define metric sources/units, date filters, comparisons, drill-down, tables, exports and permissions.",
    "Metric dictionary, data contracts, charts/tables, accuracy tests and states."
   ],
   [
    "Appointment booking application",
    "website,booking,scheduling",
    "Build real availability, date/timezone, service details, confirmation, cancellation and rescheduling. Show only authoritative slots.",
    "Availability/booking state, race safeguards, accessible calendar and integration tests."
   ],
   [
    "Multilingual international website",
    "website,i18n,localization",
    "Implement locale routes, translations, dates/numbers, language switch, RTL, regional metadata and fallback. Test text expansion.",
    "Translation schema, locale routing, hreflang strategy, accessible switcher and screenshot matrix."
   ]
  ],
  "website"
 ],
 [
  "design-styles",
  "Visual directions & design systems",
  "Specific design approaches, style vocabularies, and reusable foundations.",
  [
   "https://github.com/pbakaus/impeccable",
   "https://github.com/anthropics/skills/tree/main/skills/frontend-design",
   "https://www.w3.org/TR/wcag/"
  ],
  [
   [
    "Swiss modernist grid",
    "design-style,swiss,typography",
    "Use disciplined modular grid, typographic alignment, controlled asymmetry and legibility. Let content scale and whitespace establish hierarchy.",
    "Grid rules, type specimen, palette, page compositions and responsive implementation."
   ],
   [
    "Editorial magazine",
    "design-style,editorial,layout",
    "Create varied article scales, image crops and reading rhythm instead of identical cards.",
    "Cover composition, articles, type scale and mobile reading checks."
   ],
   [
    "Warm humanist minimalism",
    "design-style,minimalism",
    "Choose warm neutrals, quiet texture, readable typography and clear controls; retain meaningful human content.",
    "Palette, component family and representative screens."
   ],
   [
    "Technical developer aesthetic",
    "design-style,developer",
    "Use code-first clarity, monospace for technical content, compact controls, meaningful examples and precise labels.",
    "Workspace, code rendering, tokens and keyboard workflow."
   ],
   [
    "Industrial utilitarian design",
    "design-style,industrial",
    "Use functional geometry, compact instrumentation, meaningful state and durable spacing; avoid fake machinery decoration.",
    "Status system, data/control grid, density variants and offline/error states."
   ],
   [
    "Neo-brutalist product design",
    "design-style,brutalism",
    "Explore bold type, outlines, sharp geometry and intentional asymmetry without harming readability.",
    "Tokens, component examples, compositions and contrast/motion checks."
   ],
   [
    "Luxury editorial design",
    "design-style,luxury",
    "Use quality assets, deliberate margins, weighted typography and selective accents; avoid tiny illegible type.",
    "Art direction, image system, responsive layouts and contrast checks."
   ],
   [
    "Cinematic game design",
    "design-style,gaming,cinematic",
    "Make actual art and narrative primary; layer title, story, trailer and controls with clear navigation and readable overlays.",
    "Media composition, tokens, asset checklist, reduced-motion fallback."
   ],
   [
    "Retro pixel game UI",
    "design-style,pixel,game",
    "Use integer scaling, consistent pixel geometry, accessible text alternatives and readable HUD; avoid difficult pixel body text.",
    "Pixel scale, atlas, HUD/menu components and viewport checks."
   ],
   [
    "Modern fantasy RPG interface",
    "design-style,rpg,game",
    "Use thematic materials and icons tied to world lore while keeping inventory, combat and objectives readable.",
    "HUD/menu hierarchy, states, scaled controls and touch/controller layouts."
   ],
   [
    "High-density enterprise workspace",
    "design-style,enterprise",
    "Design tables, split views, keyboard actions, inline edits, filters and density preferences for repeat users.",
    "Workspace layouts, table/form primitives, states and performance criteria."
   ],
   [
    "Bauhaus composition",
    "design-style,bauhaus",
    "Use purposeful geometry, restrained primary accents and functional type/shape composition.",
    "Composition guide, palette roles, components and responsive layouts."
   ],
   [
    "Collage and tactile editorial",
    "design-style,collage",
    "Layer supplied assets and distinctive typography with clear reading order and independent text contrast.",
    "Art-directed sections, layering, assets and mobile reflow."
   ],
   [
    "Calm monochrome workspace",
    "design-style,monochrome",
    "Use tonal hierarchy, borders, type and one meaningful action/state accent with sufficient contrast.",
    "Light/dark tokens, state examples and navigation specimen."
   ],
   [
    "Restrained glass materials",
    "design-style,glass",
    "Apply translucency only to genuine layered surfaces with opaque alternatives, contrast over backgrounds and performance limits.",
    "Layer hierarchy, material tokens, fallbacks and verification."
   ],
   [
    "Data visualization system",
    "design-style,charts,data",
    "Choose charts by analytical question; define scales, units, reference lines, annotations, accessible table alternatives and non-color cues.",
    "Chart grammar, sample fixtures, palette and accuracy/accessibility tests."
   ],
   [
    "Accessible dark mode",
    "design-style,dark-mode",
    "Define semantic dark surfaces, text hierarchy, contrast-aware accents, focus and media treatment.",
    "Token map, state matrix, persistence and contrast tests."
   ],
   [
    "System light and dark tokens",
    "design-system,tokens,theme",
    "Separate primitives from semantic and component roles; map themes, high-contrast and motion preferences consistently.",
    "Token files, theme provider, naming and component tests."
   ],
   [
    "Responsive typography scale",
    "design-system,typography,responsive",
    "Define display/body/labels/code roles, scale, line height, measure, fluid sizing and fallback; test zoom and text expansion.",
    "Type specimens, tokens, examples and readability checks."
   ],
   [
    "Component spacing and density",
    "design-system,spacing,layout",
    "Create inline/stack/inset/section spacing and dense/comfortable variants for actual tasks.",
    "Spacing tokens, variants, screens and reflow checks."
   ],
   [
    "Icon system from scratch",
    "design-system,icons,accessibility",
    "Define icon grid, stroke, optical size, semantics and labels; avoid unrelated families.",
    "Icon inventory, naming, size tokens and accessible examples."
   ],
   [
    "Motion with purpose",
    "design-system,motion,animation",
    "Define feedback and spatial continuity, durations, easing, interruption and reduced-motion variants; no perpetual attention effects.",
    "Motion tokens, navigation/dialog/list examples and motion tests."
   ],
   [
    "Brand assets to tokens",
    "design-system,brand,assets",
    "Map supplied logo, imagery and guidelines to color/type/material vocabulary without altering assets; validate fallbacks and accessibility.",
    "Brand-token mapping, inventory and representative screens."
   ],
   [
    "Design system governance",
    "design-system,governance",
    "Define ownership, contribution, versioning, deprecation, accessibility, visual regression and duplicate primitive migration.",
    "Registry, docs template, migration and review checklist."
   ],
   [
    "Figma-to-code contract",
    "design-system,figma,frontend",
    "Inspect authorized frames, variants and tokens; map to existing components, identify missing states and avoid brittle absolute positioning.",
    "Component/token mapping, implementation plan, responsive deviations and visual checks."
   ]
  ],
  "design"
 ],
 [
  "ui-patterns",
  "UI components & interaction",
  "Complete patterns with keyboard, touch, data and edge-case behavior.",
  [
   "https://www.w3.org/TR/wcag/",
   "https://developer.apple.com/design/human-interface-guidelines/",
   "https://developer.android.com/design/ui/mobile",
   "https://playwright.dev/docs/best-practices"
  ],
  [
   [
    "Primary and secondary buttons",
    "ui,button,component",
    "Define action hierarchy, sizes, semantic variants, loading/disabled/focus/pressed states, accessible names and duplicate-submit protection.",
    "Button primitives, state matrix and keyboard/touch tests."
   ],
   [
    "Navigation and breadcrumbs",
    "ui,navigation",
    "Build around route hierarchy, active state, mobile adaptation, back behavior and deep links.",
    "Components, route mapping, focus and navigation tests."
   ],
   [
    "Sidebar and command palette",
    "ui,sidebar,search",
    "Create grouped routes, persistent selection and keyboard-triggered searchable actions with safe navigation.",
    "Sidebar/palette, keyboard/screen reader flow, mobile alternative."
   ],
   [
    "Accessible dialog and drawer",
    "ui,dialog,modal",
    "Handle semantics, initial focus, containment when modal, dismissal, scroll lock and unsaved changes.",
    "Reusable dialog/drawer and accessibility/responsive tests."
   ],
   [
    "Form and validation system",
    "ui,forms,validation",
    "Use explicit labels, help, errors, server validation, input types and retained values; avoid premature interruptions.",
    "Field primitives, schema integration, error summaries and tests."
   ],
   [
    "Multi-step onboarding",
    "ui,onboarding,wizard",
    "Optimize for first success; minimum inputs, back/resume, optional steps, progress and recoverable errors.",
    "Flow map, persisted state, steps and completion tests."
   ],
   [
    "Search autocomplete and filters",
    "ui,search,filters",
    "Implement debounce/cancel, keyboard selection, filters and URL state; support empty/error states.",
    "Search components, query contract, race and accessibility tests."
   ],
   [
    "Accessible data table",
    "ui,table,data",
    "Use semantic headers, sort/filter, page/select, row actions and mobile priority or labeled horizontal scroll.",
    "Table, loading/error states, large-list plan and keyboard tests."
   ],
   [
    "Virtualized or paginated list",
    "ui,list,performance",
    "Choose by dataset/task; preserve scroll, stable keys, focus and retry behavior.",
    "List implementation, paging contract, performance and interaction tests."
   ],
   [
    "Empty, loading and error states",
    "ui,states,ux",
    "Map initial-empty, filtered-empty, loading, partial failure, offline, permission and success for every critical task.",
    "State matrix, components and fixture tests."
   ],
   [
    "Toast and inline feedback",
    "ui,feedback,toast",
    "Separate transient notices from actionable errors; avoid blocking controls or relying on disappearing messages. Use live announcements and safe undo.",
    "Feedback primitives, dismissal rules and tests."
   ],
   [
    "File upload and media library",
    "ui,upload,files",
    "Support picker, desktop drag/drop, validation, progress, cancellation/retry and file size/type safeguards.",
    "UI/backend contract, metadata, upload states and security tests."
   ],
   [
    "Responsive pricing comparison",
    "ui,pricing,table",
    "Show actual plans, periods, limits and exclusions; avoid fabricated urgency; adapt comparisons on mobile.",
    "Pricing model, comparison, CTA and edge-case tests."
   ],
   [
    "Settings and preferences",
    "ui,settings",
    "Group by intent; explain effects, persist appropriately, separate destructive operations and support reset/export.",
    "Settings schema, components, persistence and deletion tests."
   ],
   [
    "Account registration and sign-in",
    "ui,auth,forms",
    "Design login/register/recovery/verification/MFA with minimal data, clear errors and no account enumeration.",
    "Flow diagram, contracts, states and auth tests."
   ],
   [
    "Dashboard with real metrics",
    "ui,dashboard,analytics",
    "Identify decisions, metric definitions and sources; use suitable charts/tables, filters and drill-down instead of vanity cards.",
    "Metric dictionary, layout, data contracts and accuracy tests."
   ],
   [
    "Calendar and date range",
    "ui,calendar,dates",
    "Handle locale, zones, keyboard, unavailable dates, date-only versus timestamps and range semantics.",
    "Components, range contract and boundary/accessibility tests."
   ],
   [
    "Kanban board",
    "ui,kanban,drag-drop",
    "Implement ordering, move actions, keyboard alternatives, optimistic rollback and concurrent conflicts.",
    "Board model, transitions, keyboard/touch and persistence tests."
   ],
   [
    "Master-detail workspace",
    "ui,split-view,responsive",
    "Support selection, deep link, back, empty state, responsive panes and scroll restoration.",
    "Layouts, route/state design and viewport tests."
   ],
   [
    "Keyboard-first editor",
    "ui,editor,keyboard",
    "Create tabs, unsaved guards, save state, search/replace, shortcuts, accessible focus and command menu.",
    "Editor contract, key map, recovery and regressions."
   ],
   [
    "Mobile bottom navigation",
    "ui,mobile,navigation",
    "Choose stable primary destinations, native back, tablet adaptation, keyboard and safe area. Keep key actions reachable.",
    "Navigation graph, tab/back state and device tests."
   ],
   [
    "Mobile gesture review",
    "ui,mobile,gesture",
    "Check touch targets, scroll conflicts, keyboard occlusion, gesture alternatives and accidental destructive actions.",
    "Gesture inventory, corrected controls and device checks."
   ],
   [
    "Accessible charts and drill-down",
    "ui,charts,accessibility",
    "Use meaningful charts, units, labels, non-color cues, accessible alternatives and transparent missing data.",
    "Chart components, accessible summary/table and accuracy tests."
   ],
   [
    "Internationalization and RTL UI",
    "ui,i18n,rtl",
    "Externalize messages, pluralize, format locale values, support bidi and logical properties without fixed-width text.",
    "Translations, RTL, pseudo-localization and layout tests."
   ],
   [
    "Design QA screenshot matrix",
    "ui,visual-regression,testing",
    "Capture representative workflows and states on phone/tablet/desktop in light/dark; validate function and accessibility before accepting diffs.",
    "Screenshot matrix, baselines, review rules and defect report."
   ],
   [
    "Skeleton loading without deception",
    "ui,loading,performance",
    "Match final layout, stabilize geometry, reduce gratuitous animation and provide timeout/error recovery.",
    "Skeleton primitives, timing logic and slow-network tests."
   ]
  ],
  "design"
 ]
].map(args=>pack(...args));
