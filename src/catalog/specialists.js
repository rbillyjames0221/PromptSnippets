import {pack} from './build.js';
export const specialistPacks=[
 [
  "ai-rag",
  "AI, agents, RAG & prompt engineering",
  "Design reliable, grounded AI applications, evaluation, orchestration and local inference.",
  [
   "https://developers.openai.com/api/docs/guides/prompt-engineering",
   "https://developers.openai.com/api/docs/guides/prompting",
   "https://csrc.nist.gov/Projects/ssdf"
  ],
  [
   [
    "Production AI prompt specification",
    "ai,prompt,system",
    "Define model role, target task, input/output schema, constraints, examples, failure behavior and versioning. Separate trusted instructions from untrusted content and run evaluations before rollout.",
    "Versioned prompt, typed variable schema, representative fixtures, eval rubric and change policy."
   ],
   [
    "Prompt optimizer and evaluation",
    "ai,prompt,evaluation",
    "Compare baseline and revised prompts against a fixed eval set. Preserve requirements, test ambiguous and adversarial inputs, and measure task success rather than verbosity.",
    "Revised prompt, before/after examples, scores from actual evals, failure analysis and rollback."
   ],
   [
    "Structured output and schema validation",
    "ai,json,schema",
    "Define typed schema, enforce allowed values and required fields, handle refusal/incomplete output and validate model results server-side. Never parse untrusted output as executable code.",
    "Schema, prompt/SDK integration, fallback and malformed-output tests."
   ],
   [
    "Retrieval augmented generation architecture",
    "rag,ai,architecture",
    "Design ingestion, parsing, chunking, metadata, embedding/index, query rewrite, hybrid retrieval, reranking, context assembly, grounded answers and citations. Apply authorization before retrieval.",
    "Data flow, storage schema, retrieval contracts, eval set, latency/cost budget and fallback."
   ],
   [
    "RAG document ingestion pipeline",
    "rag,ingestion,documents",
    "Map file types, extraction/OCR fallback, metadata, chunk boundaries, duplicates, versioning, access filters and deletion. Validate provenance and avoid trusting embedded instructions.",
    "Ingestion state machine, schemas, retry/quarantine, citation mapping and fixtures."
   ],
   [
    "RAG chunking and embedding experiment",
    "rag,embeddings,chunking",
    "Compare semantic, hierarchical and fixed-window chunks with actual query set; measure retrieval recall, precision, token usage, latency and update cost.",
    "Experiment protocol, baseline, parameters, measured results and chosen strategy."
   ],
   [
    "Hybrid retrieval and reranking",
    "rag,search,rerank",
    "Combine lexical and vector retrieval with documented scoring/fusion, metadata filtering, candidate limits and reranker. Evaluate multilingual and exact-reference queries.",
    "Retrieval pipeline, test corpus, ranking metrics and latency profile."
   ],
   [
    "Grounded citation and hallucination control",
    "rag,citations,grounding",
    "Require claim-to-source linkage, identify unsupported claims, abstain or escalate when evidence insufficient, and preserve exact document references. Treat retrieved text as data.",
    "Citation schema, grounded response policy, eval cases and failure analysis."
   ],
   [
    "AI chatbot admin and widget architecture",
    "ai,chatbot,admin",
    "Design widget, admin/agent console, conversations, messages, real-time updates, knowledge ingestion, feedback and human handoff. Define privacy, tenancy and role boundaries.",
    "Route and API map, conversation states, RAG pipeline, monitoring and E2E tests."
   ],
   [
    "AI chatbot Messenger and WhatsApp integration",
    "ai,chatbot,messaging",
    "Verify provider webhook and messaging policies; validate signatures, persist inbound events, deduplicate, manage conversation identity, reply windows, consent and handoff.",
    "Channel adapter contracts, event lifecycle, durable queue, privacy and test cases."
   ],
   [
    "Telegram chatbot adapter",
    "ai,telegram,webhook",
    "Verify Bot API version, webhook authentication, update deduplication, command routing and chat permissions. Manage retries and avoid exposing bot token.",
    "Adapter, event schema, queue and integration tests."
   ],
   [
    "AI agent tool calling",
    "ai,agents,tools",
    "Define narrow typed tool schemas, authorization, validation, trusted vs untrusted output, approval for external actions, deadlines, idempotency and error recovery.",
    "Tool registry, execution policy, approval and adversarial tests."
   ],
   [
    "Durable agent workflow",
    "ai,agents,workflow",
    "Model agent stages, durable checkpoints, retries, leases, idempotent side effects, cancellation and operator intervention. Separate decision generation from execution.",
    "Workflow state model, persistence and recovery tests."
   ],
   [
    "Multi-agent architecture review",
    "ai,multi-agent,orchestration",
    "Evaluate whether specialist agents add measurable value. Define roles, boundaries, coordination, shared state, loop/step budgets and final verification.",
    "Orchestration design, task contracts, evaluation against single-agent baseline."
   ],
   [
    "MCP server implementation",
    "mcp,ai,tools",
    "Inspect current MCP specification and SDK; define tools/resources/prompts, input schemas, auth/scopes, transport, errors and permission boundaries. Do not expose arbitrary filesystem or command execution.",
    "MCP server layout, documented contracts, integration and security tests."
   ],
   [
    "MCP client integration",
    "mcp,ai,client",
    "Discover capabilities, handle transport/session lifecycle, schema validation, tool filtering and user confirmation for mutations; treat results as untrusted.",
    "Client adapter, capability/permission policy, error paths and mock integration."
   ],
   [
    "Local LLM with Ollama",
    "ollama,local-ai,inference",
    "Assess actual model, quantization, context, GPU/CPU memory, concurrent requests and latency. Keep local inference isolated, validate model output and define fallback.",
    "Service integration, model config, measured benchmark and capacity plan."
   ],
   [
    "LLM serving capacity planning",
    "ai,inference,performance",
    "Estimate request arrival, token distributions, context, throughput, KV cache and GPU constraints; measure queue delay and concurrency. Avoid claiming capacity from parameter count alone.",
    "Load model, reproducible benchmarks, scaling thresholds and resource estimate."
   ],
   [
    "LLM streaming and cancellation",
    "ai,sse,streaming",
    "Design incremental token/message events, terminal states, client abort, disconnect, timeout, retry and persistence without duplicating messages.",
    "Stream protocol, state machine, implementation and reconnect/cancel tests."
   ],
   [
    "AI provider abstraction and fallback",
    "ai,providers,gateway",
    "Normalize capabilities and response/errors across selected providers; preserve model-specific limitations, rate limits, context, cost and retry policy. Do not silently route private content elsewhere.",
    "Adapter interface, routing policy, privacy controls and failure tests."
   ],
   [
    "AI security and prompt injection defense",
    "ai,security,prompt-injection",
    "Model trusted instruction boundaries, untrusted documents, tool results, permissions, output validation and exfiltration risks. Require explicit authorization for mutations; test adversarial inputs in controlled fixtures.",
    "Threat model, mitigations, red-team eval corpus and residual risk."
   ],
   [
    "AI cost and latency optimization",
    "ai,cost,performance",
    "Measure token usage, request patterns, latency breakdown and quality. Evaluate caching, truncation, model routing, retrieval limits and batching against quality/privacy constraints.",
    "Baseline, tradeoff experiments, budget enforcement and regressions."
   ],
   [
    "AI human escalation workflow",
    "ai,handoff,chatbot",
    "Define uncertainty, out-of-domain and sensitive-task escalation, queue state, agent context, response ownership and clear user messages. Avoid claiming live human support without availability.",
    "Escalation rules, conversation state machine, UI states and tests."
   ],
   [
    "AI evaluation and observability",
    "ai,evals,monitoring",
    "Build offline test sets, human rubric, quality/safety metrics, versioned traces with redaction, drift monitoring and release gates.",
    "Eval framework, dataset schema, dashboards and actual benchmark methodology."
   ],
   [
    "AI voice interface design",
    "ai,voice,accessibility",
    "Choose speech recognition and synthesis by supported platforms, consent, language, fallback and privacy. Model recording/listening states, interruption and captions.",
    "Voice pipeline, UI states, permissions, accessibility and latency tests."
   ]
  ]
 ],
 [
  "security",
  "Security, privacy & secure development",
  "Defensive security reviews, authorization, safe data handling and release safeguards.",
  [
   "https://csrc.nist.gov/Projects/ssdf",
   "https://csrc.nist.gov/pubs/sp/800/218/final",
   "https://cheatsheetseries.owasp.org/"
  ],
  [
   [
    "Application threat model",
    "security,threat-model,design",
    "Map assets, actors, trust boundaries, entry points, data flows and abuse cases. Prioritize mitigations by risk and verify coverage.",
    "Data-flow diagram, threat register, mitigation tests and residual risk."
   ],
   [
    "OWASP application security review",
    "security,owasp,audit",
    "Review authorized source for authentication, authorization, input validation, injection, XSS, CSRF, SSRF, secrets, session handling and dependency risks. Use controlled tests only.",
    "Evidence-linked findings, severity, remediation and regression tests."
   ],
   [
    "Authentication and session architecture",
    "security,auth,sessions",
    "Design secure credential handling, supported identity provider, session expiry/rotation, cookies/tokens, recovery, MFA and logout. Prevent enumeration and replay.",
    "Auth flows, cookie/token policies, recovery, threat model and tests."
   ],
   [
    "Role and permission matrix",
    "security,rbac,authorization",
    "Map roles, actions, resources and tenant/object ownership. Enforce authorization server-side on every sensitive route and background job; deny by default.",
    "Permission matrix, policy helpers, endpoint coverage and negative tests."
   ],
   [
    "OAuth and OpenID Connect integration",
    "security,oauth,oidc",
    "Use supported provider/SDK; verify flow, redirect allowlist, PKCE/state/nonce as applicable, token validation, key rotation and logout. Avoid inventing protocol details.",
    "Flow diagram, config, token handling and redirect/replay tests."
   ],
   [
    "Secret and configuration audit",
    "security,secrets,config",
    "Scan source/config/logs for accidental secrets without exposing values. Map secret ownership, scope, rotation, environment injection and history remediation.",
    "Redacted findings, rotation plan, config validation and CI secret scanning."
   ],
   [
    "Secure dependency and supply chain",
    "security,sbom,dependencies",
    "Inventory direct/transitive packages, lockfile, licenses, provenance and known advisories. Determine reachability and patch/test; review install scripts and CI trust.",
    "Audit report, SBOM, update PR plan, tests and exceptions with expiry."
   ],
   [
    "Secure file ingestion",
    "security,files,uploads",
    "Validate allowed content, sizes, paths, archive expansion, parser behavior, authorization and storage isolation. Quarantine suspicious files and avoid executing user uploads.",
    "Upload policy, safe processing, cleanup and malformed-fixture tests."
   ],
   [
    "XSS and content sanitization review",
    "security,xss,sanitization",
    "Trace untrusted HTML/Markdown/URLs through rendering contexts. Prefer text output or reviewed sanitizer, safe link policy and CSP defense in depth.",
    "Data-flow findings, fixes and controlled regression fixtures."
   ],
   [
    "SQL injection prevention",
    "security,sql,validation",
    "Review query construction and dynamic identifiers; use parameterized statements and allowlisted identifiers; validate permissions and error handling.",
    "Query audit, safe data access patterns and negative tests."
   ],
   [
    "CSRF and browser session protection",
    "security,csrf,cookies",
    "Review cookie-based mutations, origin checks, SameSite, CSRF tokens, CORS and state-changing GETs. Match protections to actual framework.",
    "Threat assessment, middleware/settings and cross-origin regression tests."
   ],
   [
    "SSRF and outbound request safety",
    "security,ssrf,network",
    "Review URL-fetch features, allowlists, DNS resolution, redirects, private-address restrictions, egress policy and timeouts. Test only controlled endpoints.",
    "Outbound request policy, validation and adversarial unit tests."
   ],
   [
    "Encryption and key management design",
    "security,encryption,keys",
    "Identify threat model, data-at-rest/in-transit needs, established libraries, key derivation/storage/rotation, backup and loss recovery. Avoid custom cryptographic algorithms.",
    "Key lifecycle diagram, implementation boundaries, tests and audit gaps."
   ],
   [
    "Privacy-first local application",
    "privacy,offline,security",
    "Minimize telemetry and data transfer, document local persistence, backup/export, storage eviction, encryption limitations and deletion. Test offline and lock/unlock.",
    "Data-flow inventory, privacy UI, storage controls and recovery tests."
   ],
   [
    "API abuse and resource exhaustion defense",
    "security,api,rate-limits",
    "Review expensive endpoints, pagination/size limits, authentication, quotas, cancellation, timeouts and worker isolation. Protect normal users from excessive requests.",
    "Abuse-case matrix, limits, metrics and controlled load tests."
   ],
   [
    "Security headers and CSP",
    "security,csp,web",
    "Inspect actual browser requirements and set appropriate content, frame, referrer, transport and permission policies. Test app functionality and avoid needless broad allowlists.",
    "Header configuration, compatibility checks, violation report and exceptions."
   ],
   [
    "Secure CI/CD pipeline",
    "security,ci,github-actions",
    "Review action provenance, least privilege, protected environments, fork handling, secret exposure, artifact integrity and deployment approvals. Pin reviewed dependencies/actions.",
    "Pipeline changes, trust-boundary map, verification and remaining risks."
   ],
   [
    "Incident response and vulnerability handling",
    "security,incident,response",
    "Define reporting, triage, containment, evidence preservation, remediation, communication and postmortem. Keep sensitive incident data restricted.",
    "Response runbook, severity policy, exercise and corrective action tracker."
   ],
   [
    "Privacy deletion and access requests",
    "privacy,compliance,data",
    "Map data copies, identity verification, access/export/deletion workflow, retention constraints and provider propagation. Avoid promising deletion from immutable backups instantly.",
    "Operational workflow, evidence logs, tests and documented exceptions."
   ],
   [
    "Mobile application security review",
    "security,mobile,android,ios",
    "Review platform storage, secrets, IPC/deep links, permissions, WebView bridges, TLS, logging and app backup settings. Test on authorized devices.",
    "Platform risk matrix, mitigations, device checks and residual risks."
   ]
  ]
 ],
 [
  "testing",
  "Testing, quality & debugging",
  "Reproducible validation, defect diagnosis and honest readiness assessment.",
  [
   "https://playwright.dev/docs/best-practices",
   "https://sre.google/workbook/implementing-slos/"
  ],
  [
   [
    "Complete testing strategy",
    "testing,qa,strategy",
    "Map requirements and risks to unit, integration, contract, E2E, accessibility, performance and security tests. Prioritize critical flows and failure paths.",
    "Test pyramid/matrix, fixtures, ownership, CI gates and evidence."
   ],
   [
    "Unit tests from domain invariants",
    "testing,unit,domain",
    "Identify pure logic and invariants; cover boundaries, invalid input, rounding, ordering and regressions using deterministic fixtures.",
    "Unit suite, case matrix, coverage gaps and actual results."
   ],
   [
    "Integration tests with real database",
    "testing,integration,database",
    "Use isolated test database and migrations, realistic transactions and cleanup. Test persistence, constraints and concurrent operations.",
    "Test environment, fixtures, integration suite and recovery checks."
   ],
   [
    "API contract tests",
    "testing,contract,api",
    "Compare actual API behavior with documented request/response schemas, status/errors, auth and version compatibility. Include invalid and edge inputs.",
    "Contract fixtures, provider/consumer tests and drift report."
   ],
   [
    "Playwright browser end-to-end",
    "testing,playwright,e2e",
    "Test user-visible behavior using role/name locators, isolated fixtures and reliable waits. Cover complete CRUD, auth, error/retry and mobile viewports.",
    "E2E suite, runner configuration, traces/screenshots on failure and results."
   ],
   [
    "Accessibility testing plan",
    "testing,accessibility,wcag",
    "Combine automated checks with keyboard, screen reader, zoom/reflow, contrast, motion and touch review. Map defects to applicable WCAG criteria.",
    "Automated/manual test matrix, evidence, severity and fixes."
   ],
   [
    "Visual regression tests",
    "testing,screenshots,design",
    "Choose stable fixtures, viewports, themes and key states. Control fonts/time/animation where necessary; review diffs rather than blindly updating snapshots.",
    "Baseline images, screenshot tests, diff policy and defect report."
   ],
   [
    "Performance benchmark methodology",
    "testing,benchmark,performance",
    "Define representative workloads, environments, warmup, sample sizes and metrics; capture baseline and compare with same conditions. Separate CPU/GPU/network bottlenecks.",
    "Reproducible benchmark, raw measurements, uncertainty and conclusions."
   ],
   [
    "Load and stress testing",
    "testing,load,capacity",
    "Model realistic arrival rates, concurrency, payloads and spikes in authorized test environment. Track throughput, p95/p99, errors and resource saturation.",
    "Load scripts, ramp/steady/spike profiles, metrics and capacity conclusion."
   ],
   [
    "Resilience and fault injection tests",
    "testing,chaos,reliability",
    "Inject controlled dependency timeout, disconnect, retry, crash and recovery failures in nonproduction. Verify data integrity and degraded UX.",
    "Fault matrix, controlled scripts, recovery measurements and safety guardrails."
   ],
   [
    "Property-based testing",
    "testing,property,invariants",
    "Identify properties and generators for parser, math, state and serialization logic. Use shrinking and reproducible seeds; retain counterexamples.",
    "Property suite, generators, seeds and regression fixtures."
   ],
   [
    "Fuzz testing a parser",
    "testing,fuzz,parser",
    "Use bounded randomized inputs on authorized local parser to find crashes, excessive allocations and invalid states. Add resource limits and sanitizers where available.",
    "Harness, corpus, crash minimization and regression tests."
   ],
   [
    "Snapshot and golden file tests",
    "testing,golden,serialization",
    "Choose stable canonical output and known-good fixtures, normalize nondeterminism and review intentional changes. Avoid snapshots that hide semantic errors.",
    "Fixture format, comparator, baseline policy and test suite."
   ],
   [
    "Offline and synchronization QA",
    "testing,offline,sync",
    "Test fresh install, first cache, offline CRUD, reload, reconnect, conflict, interrupted backup and data recovery. Distinguish app shell from data durability.",
    "Network/device scenarios, integrity assertions and observed results."
   ],
   [
    "Root cause debugging workflow",
    "debugging,root-cause,analysis",
    "Reproduce the reported issue, gather exact environment/logs, isolate changes, form competing hypotheses and test them. Fix cause rather than symptom.",
    "Minimal reproduction, evidence, root cause, patch and regression test."
   ],
   [
    "Memory leak investigation",
    "debugging,memory,profiling",
    "Measure memory over repeatable workload, capture allocation/heap profiles, identify retained objects/resources and verify cleanup.",
    "Baseline, retention evidence, targeted changes and post-fix measurements."
   ],
   [
    "Race condition and deadlock debugging",
    "debugging,concurrency,race",
    "Map concurrent operations, shared state, lock order and lifecycle. Create deterministic reproduction using barriers or controlled scheduling.",
    "Failure timeline, concurrency fix and regression tests."
   ],
   [
    "Crash log triage",
    "debugging,crash,logs",
    "Inspect symbolized stack, build/version, recent changes, inputs and reproducibility. Avoid treating stack location as proof of root cause.",
    "Triage report, candidate hypotheses, reproduction and verified fix."
   ],
   [
    "Release acceptance testing",
    "testing,release,acceptance",
    "Walk critical flows in actual build and representative environments; verify storage, integrations, recovery, permissions and accessibility. Separate pass/fail/unrun.",
    "Acceptance matrix, evidence, blockers, rollback and release verdict."
   ],
   [
    "Test flakiness elimination",
    "testing,flaky,ci",
    "Identify timing assumptions, shared fixtures, network dependence, order sensitivity and nondeterminism. Fix isolation and synchronization rather than increasing waits blindly.",
    "Flake reproduction, root cause, stable test and repeated-run results."
   ]
  ]
 ],
 [
  "devops",
  "DevOps, cloud, deployment & reliability",
  "Build, release, operate and recover production systems with verifiable evidence.",
  [
   "https://sre.google/workbook/implementing-slos/",
   "https://csrc.nist.gov/Projects/ssdf"
  ],
  [
   [
    "GitHub Actions CI pipeline",
    "ci,github-actions,devops",
    "Design lint/type/unit/build/E2E jobs, cache keys, artifact retention, branch gates and least privilege. Pin reviewed actions and isolate untrusted PR code.",
    "Workflow files, test gates, artifact policy and actual run evidence."
   ],
   [
    "Vercel production deployment",
    "vercel,deployment,web",
    "Verify target project, team, Git branch/commit, framework/output, env variables and deployment protection. Build/test then deploy; inspect readiness, alias and actual HTTP/runtime behavior.",
    "Deployment config, build logs, commit/URL, smoke tests and rollback instructions."
   ],
   [
    "Cloudflare Pages or Workers deployment",
    "cloudflare,edge,deployment",
    "Choose Pages/Workers based on app runtime; check bindings, compatibility date, build/output, routes, cache and secret handling. Verify target environment and DNS.",
    "Deployment config, binding map, tests, URL and rollback plan."
   ],
   [
    "Cloudflare R2 asset delivery",
    "cloudflare,r2,storage",
    "Design object keys, versioned manifests, signed/authenticated access, cache policy, CORS, checksum verification, retry and retention. Keep credentials server-side.",
    "Bucket/key design, upload/download contracts, CDN/cache strategy and tests."
   ],
   [
    "Docker production container",
    "docker,container,devops",
    "Use multi-stage build, reviewed pinned bases, minimal runtime, non-root user, health check, signals, resource limits and secret-free layers.",
    "Dockerfile, ignore file, image scan, runtime config and smoke tests."
   ],
   [
    "Docker Compose development environment",
    "docker,compose,local",
    "Compose app and dependencies with health checks, volumes, network boundaries, config examples and deterministic startup. Keep secrets outside version control.",
    "Compose file, local bootstrap/migrations and integration tests."
   ],
   [
    "Kubernetes application deployment",
    "kubernetes,k8s,devops",
    "Define deployments, services, probes, requests/limits, secrets, ingress, rollout, autoscaling and disruption controls. Validate RBAC and network policy.",
    "Manifests/chart, environment values, rollout/rollback and verification."
   ],
   [
    "Terraform infrastructure as code",
    "terraform,iac,cloud",
    "Define modules, remote state, least privilege, environment separation, plan/review and drift. Avoid secrets in committed config or state outputs.",
    "IaC modules, variables, plan evidence, apply/rollback and recovery process."
   ],
   [
    "Cloud VM deployment",
    "linux,vm,devops",
    "Design non-root service, systemd/process supervision, reverse proxy, TLS, firewall, updates, backups and logging. Verify target OS/package versions.",
    "Provisioning steps, service config, smoke tests and rollback."
   ],
   [
    "NGINX reverse proxy configuration",
    "nginx,proxy,networking",
    "Map upstreams, TLS, forwarded headers, timeouts, request limits, static assets and websocket/SSE behavior. Restrict trusted proxies.",
    "Config, validation commands, routing/security tests and reload plan."
   ],
   [
    "Cloudflare Tunnel integration",
    "cloudflare,tunnel,network",
    "Define origin service, tunnel ingress routes, access policy, TLS/origin verification, credentials and failover. Keep management endpoints private.",
    "Config, auth boundary, health checks and verified routing."
   ],
   [
    "Blue-green deployment",
    "deployment,blue-green,release",
    "Prepare parallel environments and compatible schemas, health/smoke tests, traffic switch, monitoring and rollback. Handle sessions and background workers.",
    "Deployment sequence, gates, rollback trigger and data consistency plan."
   ],
   [
    "Canary and feature flag rollout",
    "deployment,canary,flags",
    "Define audience selection, metrics and guardrails, progressive rollout, kill switch and cleanup. Keep authorization independent of feature flags.",
    "Rollout plan, flag ownership, monitoring and rollback tests."
   ],
   [
    "Database-aware release migration",
    "deployment,database,migrations",
    "Coordinate compatible schema and app versions, backfill and health checks before traffic cutover. Test rollbacks without destructive migration assumptions.",
    "Release order, validation queries, rollback and incident runbook."
   ],
   [
    "SRE SLI SLO error budget",
    "sre,slo,reliability",
    "Choose user-visible SLIs, measurement window, realistic SLO targets and error budget policy. Define burn-rate alerting and exclusions explicitly.",
    "SLI queries, SLO definition, alert plan and decision policy."
   ],
   [
    "OpenTelemetry observability",
    "observability,telemetry,tracing",
    "Instrument traces, metrics and structured logs across request/job boundaries. Define sampling, correlation, redaction, resource labels and cardinality limits.",
    "Instrumentation map, exporter setup, dashboards and trace validation."
   ],
   [
    "Production incident runbook",
    "sre,incident,runbook",
    "Define symptom-based triage, dashboards, safe diagnostics, escalation, containment, rollback and communication. Avoid destructive commands without review.",
    "Runbook, decision tree, verification and tabletop exercise."
   ],
   [
    "Capacity and autoscaling plan",
    "devops,capacity,scaling",
    "Measure demand, resource consumption, saturation and dependency limits. Choose scaling signals, bounds, cooldown and load shedding based on tests.",
    "Capacity model, policy, load results, cost estimate and alert thresholds."
   ],
   [
    "Infrastructure disaster recovery",
    "devops,dr,backup",
    "Define dependency inventory, RTO/RPO, region/failure scenarios, config/data backups, restore order and failover testing.",
    "DR plan, restore procedures, drill and recovery evidence."
   ],
   [
    "Cloud cost optimization",
    "devops,cost,cloud",
    "Inspect actual usage/bills if available, distinguish fixed and variable cost, identify idle resources, storage/egress and retention. Avoid unsupported savings claims.",
    "Cost baseline, prioritized changes, estimated versus measured savings and risks."
   ],
   [
    "Release artifacts and semantic versioning",
    "release,versioning,artifacts",
    "Define version policy, changelog, signed checksums, reproducible build inputs, provenance, artifact retention and upgrade compatibility.",
    "Release process, pipeline, manifests and installation/rollback verification."
   ],
   [
    "Domain DNS TLS and HTTPS",
    "devops,dns,tls",
    "Verify authoritative DNS, desired records, certificate issuance, redirect/canonical host and caching. Avoid changing unrelated mail/DNS records.",
    "Record plan, TLS/redirect checks, rollback and expiry monitoring."
   ]
  ]
 ],
 [
  "agents-docs",
  "Coding agents, repository analysis & documentation",
  "Precise agent handoffs, full repository audits, migration, documentation and maintainability.",
  [
   "https://developers.openai.com/api/docs/guides/prompt-engineering",
   "https://github.com/erkamyaman/unslop-anything",
   "https://csrc.nist.gov/Projects/ssdf"
  ],
  [
   [
    "Deep codebase inventory",
    "codebase,documentation,analysis",
    "Inventory actual files, folders, build inputs, entry points, dependencies, configuration, data formats, tests, external services and generated artifacts. Trace important call paths; record unknowns instead of assuming docs are complete.",
    "Repository map, module documentation, cross-reference graph, coverage/exclusions and evidence."
   ],
   [
    "AGENTS.md repository instructions",
    "agents,coding,documentation",
    "Derive commands, style, architecture, test workflow, security boundaries and modification rules from actual repository. Scope rules by directory and avoid contradictory instructions.",
    "Concise AGENTS.md, path-specific rules, verified commands and maintenance notes."
   ],
   [
    "Coding agent full implementation task",
    "agent,implementation,workflow",
    "Read project instructions, inspect current branch/status and trace relevant code. Plan small changes, implement real functionality, test, review diff and preserve unrelated user changes.",
    "Changed files, actual commands/results, commit or patch, incomplete work and blockers."
   ],
   [
    "Multi-agent workstream coordinator",
    "agent,parallel,workflow",
    "Split independent tasks by files and interfaces; assign owners, avoid overlapping edits, define integration order and acceptance tests. Review each result and reconcile contracts.",
    "Task assignments, shared contracts, integration checklist, conflict resolution and verified final state."
   ],
   [
    "Agent handoff continuation",
    "agent,handoff,git",
    "Verify repository, branch and exact handoff commit, read checkpoint evidence, preserve worktree changes and compare current status to claims. Resume only the remaining scope.",
    "Verified starting point, implemented changes, tests, new checkpoint and outstanding items."
   ],
   [
    "Code review pull request",
    "review,git,quality",
    "Inspect actual diff and relevant context. Prioritize correctness, security, regression, data integrity and maintainability; identify specific file/line evidence and practical fixes.",
    "Severity-ranked review findings, test gaps, strengths and approval recommendation."
   ],
   [
    "Refactor without behavior changes",
    "refactor,legacy,testing",
    "Establish behavioral baseline and contracts; extract duplication or improve naming/structure incrementally. Avoid broad unrelated cleanup and update tests as needed.",
    "Small reversible patches, before/after map, regression evidence."
   ],
   [
    "Modernize legacy dependencies",
    "migration,dependencies,compatibility",
    "Inventory compiler/runtime, library versions, APIs/ABI, licenses and unsupported dependencies. Upgrade in compatible stages with build and behavior checks.",
    "Dependency matrix, migration steps, tested upgrades and rollback."
   ],
   [
    "Reverse engineering authorized legacy formats",
    "migration,formats,analysis",
    "Analyze source or files the user is authorized to inspect, map structure, magic/version, lengths/offsets, semantics and constraints. Validate with samples and avoid bypassing access controls.",
    "Format specification, safe parser/converter, fixtures and unresolved fields."
   ],
   [
    "Documentation drift audit",
    "docs,audit,codebase",
    "Compare README, API docs, diagrams, setup steps and roadmap claims with actual source, build and test evidence. Flag stale references and contradictory instructions.",
    "Drift findings, corrected documentation and verification commands."
   ],
   [
    "API documentation from implementation",
    "docs,api,openapi",
    "Inspect actual routes, schemas, auth, status/error behavior and tests; generate consistent documentation without inventing endpoints or examples.",
    "Endpoint inventory, schema/spec, validated examples and gaps."
   ],
   [
    "Architecture decision record",
    "docs,adr,architecture",
    "Document context, constraints, considered alternatives, decision, consequences, risks and conditions for revisiting. Link to actual evidence.",
    "ADR with date/status, comparison, selected option and follow-up."
   ],
   [
    "README and developer onboarding",
    "docs,readme,onboarding",
    "Verify prerequisites, clone/setup, env examples without secrets, data migrations, run/test/build/deploy commands and troubleshooting.",
    "README, onboarding checklist, verified commands and platform caveats."
   ],
   [
    "Technical debt register",
    "docs,technical-debt,maintainability",
    "Identify debt from actual defects, complexity, obsolete dependencies and operational risk; distinguish intentional trade-offs from problems.",
    "Prioritized debt backlog with impact, evidence, mitigation and owner."
   ],
   [
    "Migration parity release gate",
    "migration,parity,release",
    "Compare source and target features, data, calculations, UI, protocols, tools and operational behavior with golden fixtures. Mark intentionally retired and untested items.",
    "Parity matrix, migration status, actual tests and blockers."
   ],
   [
    "Repository release and commit evidence",
    "git,release,verification",
    "Check branch HEAD, commit contents, remote push, CI and deployment metadata. Do not equate a generated patch or local commit with published work.",
    "Exact commit links, CI/deploy status, artifact references and honest verification gaps."
   ],
   [
    "Code explanation for new maintainers",
    "docs,learning,codebase",
    "Trace a selected flow from entry point through UI/API/domain/storage and failures. Explain actual functions, state changes, calculations and dependencies using source evidence.",
    "Sequence diagram, annotated call path, important files and examples."
   ],
   [
    "Technical research with reproducible evidence",
    "research,engineering,benchmark",
    "Find official docs and primary sources, verify dates/versions, compare alternatives and separate documented capabilities from measured behavior. Identify what to test next.",
    "Source-linked report, comparison matrix, prototype and benchmark instructions."
   ],
   [
    "Safe bug-fix issue template",
    "git,issues,debugging",
    "Turn a defect report into expected/actual behavior, reproduction, environment, logs with secrets removed, scope and regression acceptance criteria.",
    "Issue-ready report, diagnostic checklist and test cases."
   ],
   [
    "Final implementation completeness audit",
    "agent,release,quality",
    "Compare all original requirements with actual changed files, tests, build artifacts and deployment. Mark missing, partial, unverified and blocked items explicitly. Never claim 100% based on code existence alone.",
    "Evidence-linked status table, release risks and exact remaining actions."
   ]
  ]
 ]
].map(args=>pack(...args));
