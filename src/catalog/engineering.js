import {pack} from './build.js';
export const engineeringPacks=[
 [
  "planning",
  "Product planning & requirements",
  "Discover, scope, design and verify a real software product before implementation.",
  [
   "https://developers.openai.com/api/docs/guides/prompt-engineering",
   "https://csrc.nist.gov/Projects/ssdf"
  ],
  [
   [
    "Complete product requirements document",
    "prd,product,planning",
    "Translate the brief into personas, jobs-to-be-done, user journeys, functional and nonfunctional requirements, constraints, out-of-scope items and measurable success criteria.",
    "PRD with traceable requirements, priority, dependencies, acceptance criteria, assumptions and open questions."
   ],
   [
    "Research competing products",
    "research,competitive,product",
    "Investigate real alternatives, official docs, user pain points and pricing when relevant; compare capabilities and identify gaps without claiming unsupported superiority.",
    "Dated source matrix, differentiation, evidence, risks and candidate experiments."
   ],
   [
    "Feasibility and technology selection",
    "research,feasibility,stack",
    "Evaluate architecture and frameworks against platforms, offline needs, accessibility, maintainability, licensing, team skill, cost and operational constraints.",
    "Weighted comparison with explicit assumptions, prototype scope, decision record and rejection rationale."
   ],
   [
    "MVP and incremental release plan",
    "mvp,roadmap,release",
    "Define smallest complete user journey, then prioritize features by dependency, value and risk. Identify what is essential, later and explicitly excluded.",
    "Milestones, deliverables, acceptance gates, dependencies and measurable definition of done."
   ],
   [
    "User journey and service blueprint",
    "ux,journey,requirements",
    "Map user actions, visible interfaces, backend operations, supporting actors and failure/recovery paths for the critical task.",
    "Journey map, service blueprint, pain points, required data and validation scenarios."
   ],
   [
    "Complete architecture research brief",
    "architecture,research,planning",
    "Inspect relevant primary documentation and current source. Compare approaches with reproducible evidence; identify compatibility, hidden constraints and migration risk.",
    "Reference-linked research, ADRs, prototype plan, unresolved questions and implementation roadmap."
   ],
   [
    "Functional parity inventory",
    "migration,parity,inventory",
    "Inventory current screens, APIs, files, state machines, calculations, data formats, integrations and tools. Map each existing behavior to its future equivalent.",
    "Traceability matrix with source location, target, status, test and intentional retirement."
   ],
   [
    "Requirements-to-tests traceability",
    "requirements,qa,traceability",
    "Assign identifiers to requirements and map them to routes, modules, tests and release gates. Detect requirements without implementation or verification.",
    "Coverage matrix, missing cases, ownership and release-blocker list."
   ],
   [
    "Project risk register",
    "risk,planning,delivery",
    "Identify technical, product, security, operational, legal/license and dependency risks. Assign likelihood/impact, trigger, mitigation, contingency and owner.",
    "Prioritized risk register, review cadence, early validation steps."
   ],
   [
    "Technical estimation and work breakdown",
    "estimation,planning",
    "Decompose deliverables into dependency-ordered work packages; distinguish known tasks from discovery, avoid false precision and identify parallelizable streams.",
    "WBS, assumptions, relative complexity, critical path and acceptance criteria."
   ],
   [
    "Accessibility requirements specification",
    "accessibility,requirements,wcag",
    "Define accessibility targets for web and native platforms; include assistive tech, keyboard/touch, text scaling, localization, motion and evidence.",
    "Testable requirements, manual/automated coverage and known exclusions."
   ],
   [
    "Data lifecycle and privacy requirements",
    "privacy,data,requirements",
    "Map collected data, purpose, minimization, storage, retention, export/deletion and third-party transfers. Establish roles and consent boundaries.",
    "Data inventory, retention/deletion rules, privacy-by-design requirements and test cases."
   ],
   [
    "Design-to-development handoff",
    "design,implementation,handoff",
    "Translate approved flows and design assets into component states, layout rules, tokens, APIs and content. Identify missing behavior and accessibility.",
    "Annotated spec, component mapping, acceptance matrix and implementation tasks."
   ],
   [
    "Project release scope review",
    "release,scope,acceptance",
    "Compare actual repository and deployed build with promised scope. Separate implemented, tested, partial, blocked and not started; require evidence for each.",
    "Release readiness matrix, blockers, rollback plan and honest status."
   ],
   [
    "Nonfunctional requirements and budgets",
    "performance,reliability,requirements",
    "Define latency, throughput, reliability, storage, battery, accessibility and security constraints with realistic traffic assumptions.",
    "Measurable budgets, measurement methodology, representative environments and tests."
   ]
  ]
 ],
 [
  "architecture",
  "Software architecture & patterns",
  "Choose boundaries, data flow, contracts and deployment shapes with explicit trade-offs.",
  [
   "https://sre.google/workbook/implementing-slos/",
   "https://csrc.nist.gov/Projects/ssdf"
  ],
  [
   [
    "Modular monolith architecture",
    "architecture,monolith,modules",
    "Divide application into cohesive modules with public contracts, private implementation and explicit cross-module dependencies. Keep deployment simple.",
    "Module diagram, dependency rules, storage ownership, migration path and tests enforcing boundaries."
   ],
   [
    "Microservice decomposition",
    "architecture,microservices,distributed",
    "Identify independently changing domains, ownership and failure boundaries. Evaluate network, consistency and operational cost before extracting services.",
    "Service map, contracts, data ownership, migration/rollback and distributed test plan."
   ],
   [
    "Hexagonal architecture",
    "architecture,ports-adapters,clean",
    "Define domain use cases and inward dependencies; isolate persistence, UI, messaging and external systems behind ports.",
    "Folder layout, interfaces, representative adapter, dependency tests and pragmatic exceptions."
   ],
   [
    "Domain-driven design",
    "architecture,ddd,domain",
    "Identify bounded contexts, ubiquitous language, aggregates, invariants and integration events. Avoid needless abstractions for simple CRUD.",
    "Context map, aggregate boundaries, domain rules, transactions and tests."
   ],
   [
    "Event-driven architecture",
    "architecture,events,messaging",
    "Define event contracts, producers/consumers, ordering, deduplication, delivery guarantees, replay, failures and versioning.",
    "Event catalog, topology, outbox/inbox strategy, retry/DLQ and tests."
   ],
   [
    "CQRS and read models",
    "architecture,cqrs,consistency",
    "Assess need for separate command and query models. Define write invariants, projection lag, rebuild, read consistency and fallback.",
    "Model boundaries, event/projection contracts, consistency UX and migration."
   ],
   [
    "Event sourcing feasibility",
    "architecture,event-sourcing,audit",
    "Determine whether append-only events solve real audit or reconstruction needs. Address event evolution, snapshots, privacy deletion, replay and operational cost.",
    "ADR, event schema, replay/snapshot plan and failure/recovery tests."
   ],
   [
    "Clean architecture migration",
    "architecture,refactor,clean",
    "Inspect dependency graph and isolate business logic gradually behind tested interfaces without rewriting working modules.",
    "Current/target dependency map, incremental extraction, compatibility and regression tests."
   ],
   [
    "Vertical slice architecture",
    "architecture,vertical-slice,feature",
    "Organize each use case from transport through validation, application logic and persistence while sharing only stable cross-cutting primitives.",
    "Slice layout, example feature, boundary rules and testing approach."
   ],
   [
    "Plugin and extension architecture",
    "architecture,plugins,extensibility",
    "Define extension lifecycle, capabilities, version negotiation, isolation, permissions and failure containment. Treat third-party code as untrusted.",
    "Plugin contracts, registration/discovery, compatibility tests and threat model."
   ],
   [
    "Monorepo design",
    "architecture,monorepo,tooling",
    "Map apps, shared packages and dependencies; define workspace conventions, build cache, affected tests, release ownership and boundary rules.",
    "Repository structure, task graph, version strategy and CI."
   ],
   [
    "Polyrepo vs monorepo decision",
    "architecture,repo,decision",
    "Compare team ownership, dependency coupling, access controls, build performance and independent release requirements.",
    "Decision record, recommended structure, migration steps and CI consequences."
   ],
   [
    "API gateway and backend-for-frontend",
    "architecture,bff,gateway",
    "Define gateway/BFF responsibilities, routing, authentication, request composition, timeouts, caching and client-specific payloads. Avoid duplicating business rules.",
    "Topology, contracts, failure paths, authorization and observability tests."
   ],
   [
    "Serverless architecture",
    "architecture,serverless,cloud",
    "Identify request/job boundaries, execution limits, connection handling, cold starts, retry/idempotency and cost. Choose persistent stores appropriately.",
    "Function topology, event sources, IaC, local test plan and cost assumptions."
   ],
   [
    "Edge computing architecture",
    "architecture,edge,cdn",
    "Identify latency-sensitive routing, cache, auth and personalization; assess runtime APIs, regional consistency, data residency and upstream failures.",
    "Edge/origin responsibilities, caching and security rules, tests and fallback."
   ],
   [
    "Local-first architecture",
    "architecture,offline,local-first",
    "Design local authoritative reads/writes, durable storage, migrations, backup/export and optional sync. Explain offline behavior and conflict rules.",
    "Storage adapters, operation model, sync boundary, failure matrix and offline tests."
   ],
   [
    "Multi-tenant architecture",
    "architecture,saas,tenancy",
    "Choose shared or isolated data/deployment boundaries; enforce tenant context on every query, authorization, background job and cache.",
    "Tenant data model, isolation tests, provisioning, migration and monitoring."
   ],
   [
    "High availability architecture",
    "architecture,ha,reliability",
    "Set availability and recovery goals; identify single points of failure, redundancy, failover, backups, health and degraded modes.",
    "Topology, failure analysis, RTO/RPO, failover exercises and operational cost."
   ],
   [
    "Distributed consistency design",
    "architecture,distributed,consistency",
    "List invariants and decide which need atomic consistency versus eventual convergence; handle retries, dedup, clock skew and conflicting writes.",
    "Consistency matrix, transactional boundaries, algorithms/contracts and adversarial tests."
   ],
   [
    "Legacy system strangler migration",
    "migration,strangler,architecture",
    "Route a bounded feature to the new implementation gradually; preserve contracts, use shadow/dual reads only when safe, compare behavior and plan rollback.",
    "Routing strategy, milestones, migration verification and retirement criteria."
   ]
  ]
 ],
 [
  "frontend",
  "Frontend engineering & frameworks",
  "Implement modern browser applications and production-quality interfaces across ecosystems.",
  [
   "https://www.w3.org/TR/wcag/",
   "https://playwright.dev/docs/best-practices",
   "https://github.com/anthropics/skills/tree/main/skills/frontend-design"
  ],
  [
   [
    "React application architecture",
    "react,frontend,typescript",
    "Design component and route boundaries, state ownership, data fetching, effects, forms, errors and accessibility. Avoid needless global state and rerender hotspots.",
    "Folder layout, shared primitives, representative implementation, tests and profiling plan."
   ],
   [
    "Next.js App Router full-stack app",
    "nextjs,react,fullstack",
    "Inspect actual Next.js version; choose server/client components, route handlers, caching/revalidation, data mutations, auth and error/loading boundaries.",
    "Route tree, server/client map, security and cache strategy, deployable implementation and tests."
   ],
   [
    "Vite SPA from scratch",
    "vite,spa,react",
    "Scaffold a static-deployable frontend with route strategy, environment validation, shared components, local state and API integration. Handle deep-link fallback.",
    "Project structure, build scripts, responsive pages and deployment tests."
   ],
   [
    "Vue 3 Composition API app",
    "vue,frontend,typescript",
    "Design composables, reactive state, router, components, form validation, data loading and error boundaries without over-coupling.",
    "Folder layout, example views/composables, tests and build."
   ],
   [
    "Nuxt full-stack site",
    "nuxt,vue,ssr",
    "Choose rendering mode per route, composables, server handlers, runtime config and data caching. Verify hydration and auth semantics against installed version.",
    "Route map, data architecture, SSR/SEO behavior and deployment tests."
   ],
   [
    "SvelteKit application",
    "sveltekit,svelte,ssr",
    "Choose server/client load, actions, routing, state and adapter based on actual version and hosting. Validate progressive form enhancement.",
    "Route structure, actions, loading/errors, auth and build/tests."
   ],
   [
    "Angular enterprise frontend",
    "angular,typescript,enterprise",
    "Design standalone components or existing module conventions, routing, DI, signals/RxJS, typed forms and HTTP interceptors. Preserve team conventions.",
    "Feature boundaries, components/services, guard strategy and unit/E2E tests."
   ],
   [
    "Astro content-first website",
    "astro,content,static",
    "Use content collections, static routes and islands only for meaningful interaction. Validate metadata, image pipeline, accessibility and deployment adapter.",
    "Content schema, page templates, islands, build and performance checks."
   ],
   [
    "Plain HTML CSS JavaScript website",
    "html,css,javascript",
    "Build semantic responsive pages with progressive enhancement, native controls, modular CSS and small JS. Avoid frameworks unless justified.",
    "Complete static files, accessible navigation/forms, responsive and browser tests."
   ],
   [
    "Tailwind CSS architecture",
    "tailwind,css,design-system",
    "Check installed Tailwind major version and existing config; map semantic tokens to utility conventions and avoid repeated arbitrary values.",
    "Token/config plan, components, dark theme and consistency tests."
   ],
   [
    "shadcn UI customization",
    "shadcn,components,radix",
    "Inspect current component registry and dependencies; adapt primitives to brand, ensure keyboard and screen-reader behavior, avoid stock shadcn visual sameness.",
    "Selected components, token overrides, variant design and interaction tests."
   ],
   [
    "Material UI application",
    "mui,react,design-system",
    "Define theme and semantic component variants, responsive density, accessibility and styling strategy consistent with installed MUI version.",
    "Theme, representative forms/tables/navigation and tests."
   ],
   [
    "CSS responsive layout overhaul",
    "css,responsive,grid",
    "Audit actual overflow and content priorities; use grid/flex, container queries when supported, intrinsic sizing and logical properties.",
    "Layout fixes, viewport matrix, zoom/RTL and regression checks."
   ],
   [
    "CSS architecture and tokens",
    "css,tokens,maintainability",
    "Identify global leaks, specificity conflicts and duplicate values. Choose module/layer/token strategy consistent with framework.",
    "Style map, semantic tokens, migration and visual checks."
   ],
   [
    "State management decision",
    "frontend,state,redux,zustand",
    "Separate server cache, URL state, local component state and shared client state. Compare context, Zustand, Redux or framework-native tools according to complexity.",
    "State ownership matrix, chosen pattern, sample implementation and tests."
   ],
   [
    "Server data fetching and cache",
    "frontend,query,caching",
    "Define query keys, stale times, invalidation, optimistic updates, error retries and cancellation. Keep auth/tenant scope in cache keys.",
    "Data layer, cache policy, mutation rollback and race tests."
   ],
   [
    "Optimistic updates with rollback",
    "frontend,optimistic,consistency",
    "Model pending mutations, temporary identifiers, server reconciliation, conflicts and recoverable failures. Preserve user edits.",
    "State machine, implementation and out-of-order/error tests."
   ],
   [
    "Form architecture with typed schemas",
    "frontend,forms,zod",
    "Define client and server validation, coercion, error mapping, dynamic fields and accessibility. Never trust browser validation alone.",
    "Reusable form layer, schemas, API mapping and tests."
   ],
   [
    "Frontend performance diagnosis",
    "frontend,performance,web-vitals",
    "Measure real navigation, input latency, rendering, bundle size, image/font loading and network waterfall before optimizing.",
    "Baseline, prioritized bottlenecks, changes and comparable measurements."
   ],
   [
    "Accessible component testing",
    "frontend,accessibility,testing",
    "Test components by roles/names and visible behavior; verify keyboard, focus, states and assistive tech manually where automated tests are insufficient.",
    "Component tests, accessibility audit, fixtures and remaining manual checks."
   ],
   [
    "Progressive web app",
    "pwa,service-worker,offline",
    "Design install manifest, asset precache/version lifecycle, offline routes, data cache strategy and update notification without exposing private data.",
    "PWA implementation, caching policy, install/offline/update tests."
   ],
   [
    "Web internationalization",
    "frontend,i18n,rtl",
    "Externalize strings, pluralization and date/number formatting; define locale routing and fallback; handle RTL, long text and translations.",
    "Translation files, locale strategy, pseudo-localization and accessibility checks."
   ],
   [
    "Web animation with Motion",
    "motion,animation,react",
    "Choose transitions tied to user action and hierarchy; preserve interruption, focus and reduced-motion alternatives. Profile costly transforms/layout.",
    "Motion primitives, representative flows and reduced-motion/performance tests."
   ],
   [
    "Web component library packaging",
    "frontend,library,components",
    "Define public exports, peer dependencies, build formats, theme tokens, docs, accessibility and semantic versioning. Avoid leaking private internals.",
    "Package layout, export map, examples, tests and release pipeline."
   ],
   [
    "Browser extension architecture",
    "browser-extension,webextensions",
    "Inspect target manifest version and browser compatibility; define permissions, service worker/background, content script, UI and message validation.",
    "Manifest, extension boundaries, minimal permissions, storage and cross-browser tests."
   ]
  ]
 ],
 [
  "backend",
  "Backend, APIs & integration",
  "Production service patterns, transport contracts, background work and framework-specific builds.",
  [
   "https://csrc.nist.gov/Projects/ssdf",
   "https://sre.google/workbook/implementing-slos/"
  ],
  [
   [
    "REST API design",
    "api,rest,backend",
    "Design resources, methods, status codes, errors, pagination, auth, idempotency and versioning. Define validation and response schemas.",
    "OpenAPI contract, controllers/services, examples, contract and permission tests."
   ],
   [
    "GraphQL API design",
    "api,graphql,backend",
    "Model schema around domain, enforce field/object authorization, batch resolver access, limit query complexity and version by deprecation.",
    "Schema, resolver map, N+1 prevention, security and contract tests."
   ],
   [
    "gRPC service design",
    "api,grpc,protobuf",
    "Define typed service/messages, deadlines, status, streaming, backward-compatible field evolution and retry semantics.",
    "Proto contracts, client/server skeleton, compatibility and cancellation tests."
   ],
   [
    "WebSocket realtime application",
    "realtime,websocket,backend",
    "Define connection auth, event envelopes, subscriptions, heartbeats, reconnect, sequence/resync and backpressure. Handle multi-instance delivery.",
    "Protocol, connection state machine, routing and disconnect/load tests."
   ],
   [
    "Server-sent events streaming",
    "sse,realtime,backend",
    "Define event IDs/types, stream auth, reconnect/resume, cancellation, proxy buffering and keep-alive. Distinguish server push from bidirectional traffic.",
    "SSE endpoint/client, replay policy, error handling and reconnect tests."
   ],
   [
    "Node.js Express backend",
    "nodejs,express,backend",
    "Choose router/service/data boundaries, validated input, centralized errors, async cancellation, auth and structured logging.",
    "API skeleton, middleware, schemas, tests and deploy settings."
   ],
   [
    "Fastify TypeScript backend",
    "nodejs,fastify,typescript",
    "Use schema-driven validation/serialization, plugins and hooks; define encapsulation, auth, errors and lifecycle.",
    "Service skeleton, route schemas, tests and benchmark methodology."
   ],
   [
    "NestJS modular backend",
    "nestjs,nodejs,typescript",
    "Define modules, controllers, providers, DTO validation, guards, interceptors and dependency boundaries. Avoid accidental circular imports.",
    "Module graph, representative endpoint, auth and integration tests."
   ],
   [
    "Python FastAPI service",
    "python,fastapi,backend",
    "Define Pydantic contracts, dependency injection, async boundaries, DB sessions, error handlers and OpenAPI. Verify concurrency and worker model.",
    "Service layout, endpoints, migrations, tests and deployment."
   ],
   [
    "Django web application",
    "python,django,backend",
    "Design apps/models, views or REST endpoints, templates/admin, permissions, transactions, migrations and background tasks.",
    "App layout, auth/role policy, models, test suite and deployment settings."
   ],
   [
    "Flask lightweight API",
    "python,flask,backend",
    "Use application factory, blueprints, validation, config separation, DB sessions, errors and WSGI deployment. Keep minimal.",
    "Service skeleton, tests and production config."
   ],
   [
    "Go HTTP service",
    "go,backend,concurrency",
    "Design context propagation, handler/service/storage boundaries, cancellation, timeouts, graceful shutdown and error mapping.",
    "Typed service, middleware, tests and profiling/deploy plan."
   ],
   [
    "Rust Axum backend",
    "rust,axum,backend",
    "Define router/state/extractors, typed errors, async cancellation, database pooling and tracing. Avoid needless lifetime complexity.",
    "Service crate layout, endpoints, validation, tests and production settings."
   ],
   [
    "Rust Actix Web backend",
    "rust,actix,backend",
    "Inspect runtime and worker semantics, use typed extractors, shared state and safe error responses; isolate blocking work.",
    "Service skeleton, data boundaries, middleware and load/contract tests."
   ],
   [
    "ASP.NET Core Web API",
    "dotnet,csharp,backend",
    "Define endpoint/controllers, DI lifetimes, auth policies, validation, EF Core transactions, error handling and telemetry.",
    "Solution structure, API contracts, migrations, tests and deployment."
   ],
   [
    "Java Spring Boot backend",
    "java,spring,backend",
    "Design packages/controllers/services/repositories, validation, transactions, security filters, configuration and actuator health.",
    "Service skeleton, schema, role tests and build/deploy plan."
   ],
   [
    "Kotlin Ktor server",
    "kotlin,ktor,backend",
    "Define routes, serialization, coroutine scopes, auth, connection pools, validation and structured logging.",
    "Service layout, protocol contracts, tests and deploy settings."
   ],
   [
    "PHP Laravel application",
    "php,laravel,backend",
    "Use routes/controllers, request validation, policies, Eloquent models, queues, migrations and blade/API conventions.",
    "Module design, representative CRUD, auth, tests and deployment."
   ],
   [
    "Ruby on Rails application",
    "ruby,rails,backend",
    "Model domain invariants, controllers, jobs, validations, authorization and transactional persistence. Follow conventions before abstraction.",
    "Routes/models/jobs, migrations, security checks and tests."
   ],
   [
    "Background jobs and worker queues",
    "backend,queues,worker",
    "Define durable job state, leases, retries/backoff, idempotency, poison messages, cancellation and progress. Avoid losing work on crashes.",
    "Job contract, worker implementation, retry/DLQ and recovery tests."
   ],
   [
    "Webhook consumer and sender",
    "webhooks,api,integration",
    "Verify signatures and timestamps over exact raw body; persist events before processing, deduplicate, retry safely and redact logs. Define outbound delivery.",
    "Endpoints, secret rotation, event store, retry policy and adversarial tests."
   ],
   [
    "API rate limiting and quotas",
    "api,rate-limit,reliability",
    "Choose scope and algorithm per tenant/user/IP; handle distributed counters, bursts, retry headers, trusted proxies and fair resource usage.",
    "Limit policy, middleware, metrics, bypass constraints and concurrency tests."
   ],
   [
    "Idempotent mutation API",
    "api,idempotency,reliability",
    "Bind idempotency key to actor and request fingerprint, persist result atomically, handle concurrent duplicates and expiry. Avoid replaying mismatched payloads.",
    "Schema, algorithm, error contract and duplicate/concurrency tests."
   ],
   [
    "File upload and object storage service",
    "backend,storage,uploads",
    "Authorize upload/download, validate size/type/content, choose signed URL limits, quarantine untrusted files, cleanup abandoned uploads and prevent path traversal.",
    "Object metadata, authorization flow, scanning/retention and tests."
   ],
   [
    "External integration adapter",
    "backend,integration,adapter",
    "Wrap external provider with typed contracts, timeout/retry budgets, circuit breaker, redacted errors and mockable interfaces. Validate actual API version.",
    "Adapter implementation, fixtures, integration test and operational fallback."
   ],
   [
    "Payment integration boundary",
    "backend,payments,webhooks",
    "Use a supported payment provider; avoid raw card handling, validate webhook signatures and reconcile authoritative payment/order state. Handle refunds and idempotency.",
    "State machine, checkout/provider contract, reconciliation and security tests."
   ]
  ]
 ]
].map(args=>pack(...args));
