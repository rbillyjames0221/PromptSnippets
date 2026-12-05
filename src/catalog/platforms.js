import {pack} from './build.js';
export const platformPacks=[
 [
  "mobile",
  "Mobile & cross-platform development",
  "Native-quality mobile applications, platform integration, offline behavior and release preparation.",
  [
   "https://developer.apple.com/design/human-interface-guidelines/",
   "https://developer.android.com/design/ui/mobile"
  ],
  [
   [
    "Cross-platform framework comparison",
    "mobile,flutter,react-native,capacitor",
    "Compare Flutter, React Native/Expo, Capacitor, Kotlin Multiplatform and native stacks against UI, offline storage, plugins, background work, device support and app-store delivery.",
    "Decision matrix, prototype tests, shared/native boundaries, build requirements and risks."
   ],
   [
    "React Native with Expo",
    "react-native,expo,mobile",
    "Inspect Expo SDK and supported native modules; design navigation, state, native permissions, storage, deep links, safe areas and build profiles.",
    "App routes, native integration inventory, development/production build instructions and device tests."
   ],
   [
    "Flutter application",
    "flutter,dart,mobile",
    "Design widget composition, adaptive layouts, navigation, state and persistence; consider isolates for expensive work and platform channels where necessary.",
    "Project layout, reusable widgets, storage adapter, integration tests and release builds."
   ],
   [
    "Capacitor web-to-mobile port",
    "capacitor,mobile,pwa",
    "Audit WebView compatibility, local assets, native bridges, storage, clipboard/share, status/navigation bars, Android back, keyboard and app lifecycle. Preserve browser version.",
    "Shared core/native adapters, config, build steps and device acceptance matrix."
   ],
   [
    "Android Kotlin Jetpack Compose",
    "android,kotlin,compose",
    "Build adaptive composables, navigation, view models, coroutines/Flow, saved state and permissions; handle process recreation and edge-to-edge.",
    "Screen and state architecture, platform integrations, Compose tests and release build."
   ],
   [
    "iOS SwiftUI application",
    "ios,swift,swiftui",
    "Design navigation, state/data ownership, async tasks, size classes, Dynamic Type, safe areas, persistence and permission flows.",
    "SwiftUI app structure, accessibility and lifecycle tests, simulator/device build plan."
   ],
   [
    "Kotlin Multiplatform architecture",
    "kmp,kotlin,mobile",
    "Identify shareable domain, networking and persistence; choose platform UI vs shared UI deliberately; expose native-friendly asynchronous contracts.",
    "Module boundaries, expect/actual interfaces, native interop, build/test matrix."
   ],
   [
    "Mobile offline database",
    "mobile,sqlite,offline",
    "Choose storage schema, transactions, migrations, file storage, encryption needs and recovery. Handle app interruption and concurrent operations safely.",
    "Database adapter, migrations, backup/restore, corruption and lifecycle tests."
   ],
   [
    "Mobile sync and conflict resolution",
    "mobile,sync,offline",
    "Model local mutation log, server cursors, idempotent replay, conflict choices, retries and account/device reset. Respect background restrictions.",
    "Sync protocol, conflict UX, test fixtures and recovery plan."
   ],
   [
    "Android permissions and intents",
    "android,permissions,intents",
    "Map capabilities to minimal permissions, runtime denial/revocation, system pickers, share intents and intent validation. Avoid unnecessary broad storage access.",
    "Manifest and runtime flows, denial/recovery states and device tests."
   ],
   [
    "iOS permissions and share extension",
    "ios,permissions,share",
    "Map permission usage strings, consent, limited access, app groups and extension lifecycle; validate received data and avoid secret exposure.",
    "Entitlements/config, share integration, failure states and device tests."
   ],
   [
    "Mobile keyboard and safe areas",
    "mobile,keyboard,safe-area",
    "Test form/editor focus, keyboard insets, scrolling, bottom actions, system bars and different orientations/sizes. Preserve input and avoid hidden controls.",
    "Platform-specific adjustments and device/viewport test matrix."
   ],
   [
    "Mobile app deep links",
    "mobile,deep-link,navigation",
    "Define URL route mapping, universal/app links, validation, auth handoff, fallback and malicious URL handling. Preserve back-stack behavior.",
    "Platform config, routing policy, test URLs and verified navigation cases."
   ],
   [
    "Push notification architecture",
    "mobile,push,notifications",
    "Define opt-in, device token lifecycle, topic/user targeting, privacy-safe payloads, foreground/background handling and deep links. Respect user preferences.",
    "Provider integration, token schema, permission/state tests and delivery diagnostics."
   ],
   [
    "Mobile background tasks",
    "mobile,background,offline",
    "Identify work suitable for OS-managed scheduling, execution limits, retries and battery/network constraints. Avoid promising exact execution times.",
    "Platform task strategy, durable queues, recovery and instrumentation tests."
   ],
   [
    "Android app performance",
    "android,performance,profiling",
    "Measure startup, frame timing, memory, network, battery and large-list behavior on representative devices before optimizing.",
    "Baseline traces, bottlenecks, targeted fixes and comparable device measurements."
   ],
   [
    "iOS app performance",
    "ios,performance,instruments",
    "Measure launch, hangs, scrolling, memory, energy and I/O using actual instruments/device data. Identify main-thread work and cancellation issues.",
    "Baseline, traces, changes and post-change comparison."
   ],
   [
    "Mobile app store release checklist",
    "mobile,release,appstore",
    "Prepare bundle IDs, signing, versions, permissions disclosures, screenshots, privacy details, test distribution and rollback options. Verify current store rules.",
    "Android/iOS release artifacts, submission checklist, signing boundaries and blockers."
   ],
   [
    "Mobile test automation strategy",
    "mobile,maestro,appium",
    "Choose device and simulator matrix, test critical flows, offline/resume, permissions, keyboard and system back. Isolate test data.",
    "Test cases, runner configuration, CI artifacts and manual device gaps."
   ],
   [
    "Mobile localization and accessibility",
    "mobile,accessibility,i18n",
    "Support Dynamic Type/font scaling, screen readers, touch target sizes, RTL, locale formatting and long translations.",
    "Resource strategy, accessible semantics, device test matrix and defect list."
   ]
  ]
 ],
 [
  "desktop",
  "Desktop, CLI & native tools",
  "Windows, macOS and Linux application approaches, portable utilities and safe command interfaces.",
  [
   "https://developer.apple.com/design/human-interface-guidelines/"
  ],
  [
   [
    "Electron desktop app",
    "electron,desktop,security",
    "Separate main/preload/renderer; enable sandbox/context isolation, restrict IPC, validate navigation and filesystem operations. Design update/signing strategy.",
    "Process diagram, IPC schema, packaged builds and security/interaction tests."
   ],
   [
    "Tauri desktop application",
    "tauri,rust,desktop",
    "Inspect Tauri version; define Rust commands, scoped capabilities, web UI, native filesystem access and platform-specific packaging/signing.",
    "Command/capability map, native bridge, installers and tests."
   ],
   [
    "Qt C++ desktop application",
    "qt,cpp,desktop",
    "Choose widgets or QML based on UX; define model/view, threading, signals, ownership, file/dialog and packaging behavior.",
    "Project structure, UI/data boundaries, cross-platform build and tests."
   ],
   [
    "Avalonia .NET desktop application",
    "avalonia,dotnet,desktop",
    "Use view models, bindings, navigation, commands, services and platform adapters; test DPI, keyboard and accessibility.",
    "App structure, data/service boundaries, platform packages and tests."
   ],
   [
    "WinUI or WPF Windows application",
    "windows,dotnet,desktop",
    "Choose based on existing code and OS targets; map UI threading, data binding, packaging, DPI, accessibility and Windows integrations.",
    "Framework ADR, app structure, installer and Windows verification."
   ],
   [
    "Native macOS utility",
    "macos,swift,desktop",
    "Design menu bar/window behavior, sandbox entitlements, file access, keyboard commands and background constraints.",
    "App structure, permission boundaries, signing/notarization steps and tests."
   ],
   [
    "Cross-platform CLI tool",
    "cli,terminal,developer",
    "Define subcommands, options, stdout/stderr separation, exit codes, JSON output, help, dry run and config precedence. Never echo secrets.",
    "CLI contract, implementation, shell completion and subprocess tests."
   ],
   [
    "Terminal UI application",
    "tui,cli,terminal",
    "Design keyboard-first navigation, focus, resizing, Unicode width, colors, terminal restoration and accessible fallback output.",
    "Screen/state layout, keymap, terminal compatibility and tests."
   ],
   [
    "Desktop file organizer",
    "desktop,filesystem,tool",
    "Design safe scan/filter and reversible moves with previews, collision handling, symlink checks and user confirmation before destructive operations.",
    "Filesystem policy, dry-run plan, undo journal and failure tests."
   ],
   [
    "Desktop auto-update and installer",
    "desktop,release,updater",
    "Define signed updates, version channels, staged rollout, integrity verification, offline/manual install and rollback. Never silently execute untrusted payloads.",
    "Packaging pipeline, signed metadata, update state machine and rollback tests."
   ],
   [
    "Windows native legacy modernization",
    "windows,cpp,migration",
    "Inventory compiler/toolset, SDK, ABI, MFC, third-party libs, threading, filesystem and encoding; migrate incrementally while preserving behavior.",
    "Compatibility matrix, build changes, baseline tests and blockers."
   ],
   [
    "Cross-platform native library",
    "native,cpp,rust,ffi",
    "Define stable ABI, ownership/allocation rules, error model, calling conventions, threading and platform build matrix. Minimize unsafe boundary.",
    "FFI interface, adapters, package outputs, sanitizer and compatibility tests."
   ]
  ]
 ],
 [
  "database",
  "Databases, storage & data engineering",
  "Schema, queries, migrations, search, analytics, backups and integrity.",
  [
   "https://csrc.nist.gov/Projects/ssdf"
  ],
  [
   [
    "Relational database schema",
    "database,sql,modeling",
    "Model entities, invariants, keys, constraints, referential actions and query patterns. Choose normalization with explicit trade-offs.",
    "ER diagram, DDL, indexes, sample queries and integrity tests."
   ],
   [
    "PostgreSQL performance review",
    "postgresql,sql,performance",
    "Inspect real query plans, row estimates, locks, indexes, statistics and workload. Compare changes with representative data; avoid unmeasured index proliferation.",
    "EXPLAIN evidence, prioritized optimization, migrations and benchmark."
   ],
   [
    "SQL Server modernization",
    "sqlserver,sql,migration",
    "Inventory tables, views, procedures, triggers, collation, transactions, linked servers and application dependencies. Preserve data/behavior during upgrades.",
    "Object/dependency map, migration plan, compatibility and reconciliation tests."
   ],
   [
    "SQLite offline application",
    "sqlite,local-first,database",
    "Design tables, constraints, transactions, indexes, WAL/locking where appropriate, migrations and backup. Test OS interruption and corruption recovery.",
    "Schema, adapter, migration/backup implementation and tests."
   ],
   [
    "MySQL schema and tuning",
    "mysql,sql,database",
    "Review engine, keys, indexes, isolation, character sets and query plans for representative workload.",
    "DDL changes, EXPLAIN evidence, migration and performance checks."
   ],
   [
    "MongoDB document modeling",
    "mongodb,nosql,database",
    "Choose embedding/reference by access patterns and size limits; define indexes, validation, transactions where required and migration strategy.",
    "Collection schema, query/index design and integrity/performance tests."
   ],
   [
    "Redis caching and pubsub",
    "redis,caching,realtime",
    "Define key namespace, TTL, invalidation, serialization, memory limits and fallback. Distinguish ephemeral pub/sub from durable messaging.",
    "Cache/pubsub contracts, stale-data strategy, metrics and failure tests."
   ],
   [
    "Database migration without downtime",
    "database,migration,zero-downtime",
    "Use expand/backfill/validate/contract with compatible releases, bounded batches and monitoring. Define rollback before dropping fields.",
    "Migration stages, SQL/scripts, validation counts, cutover and rollback."
   ],
   [
    "Data backup and disaster recovery",
    "database,backup,disaster-recovery",
    "Identify RPO/RTO, backup frequency, retention, encryption, offsite copies and restore testing. Treat successful restore as the gate.",
    "Backup policy, restore runbook, reconciliation checks and drill results."
   ],
   [
    "Full-text search architecture",
    "search,fts,database",
    "Choose local FTS, PostgreSQL text search, OpenSearch or other engine by scale and language requirements. Define tokenization, ranking, filters and reindexing.",
    "Search schema, relevance fixtures, update strategy and latency tests."
   ],
   [
    "Vector database and hybrid search",
    "vector,embeddings,search",
    "Evaluate embeddings, vector index, lexical retrieval, metadata and tenant filters. Measure recall/precision and ensure deletion propagates.",
    "Index schema, retrieval/reranking design, eval set and operational costs."
   ],
   [
    "Data warehouse and analytics modeling",
    "data,warehouse,analytics",
    "Define event/grain, dimensions, facts, metric semantics, late arrivals and lineage. Separate reporting from transactional workloads.",
    "Model, transformation pipeline, metric dictionary and reconciliation tests."
   ],
   [
    "ETL and ELT pipeline",
    "data,etl,pipeline",
    "Design ingestion, schema validation, incremental checkpoints, deduplication, quarantine, replay and lineage. Handle late or malformed records.",
    "Pipeline DAG, schemas, state/retry contract and data-quality tests."
   ],
   [
    "Streaming data pipeline",
    "data,streaming,kafka",
    "Define partition keys, event time, windows, watermarking, ordering, consumer offsets, schema evolution and replay. Explain delivery semantics.",
    "Topology, event contracts, checkpoint/replay plan and failure tests."
   ],
   [
    "Data quality checks",
    "data,quality,testing",
    "Define null/unique/range/referential/freshness checks by business invariant and severity; quarantine bad data without hiding errors.",
    "Rules, fixtures, alerting, data reconciliation and ownership."
   ],
   [
    "Data retention and deletion",
    "privacy,database,retention",
    "Trace primary, replica, cache, search, analytics and backup copies. Implement deletion and retention policies with audit evidence and exceptions.",
    "Lifecycle map, deletion jobs, verification and recovery constraints."
   ],
   [
    "Database concurrency and transactions",
    "database,transactions,locking",
    "Identify invariants, isolation levels, lock order, lost updates, deadlocks and optimistic concurrency; reproduce races in tests.",
    "Transaction boundaries, concurrency control and deterministic tests."
   ],
   [
    "Import export and schema compatibility",
    "data,import,export",
    "Define versioned portable format, validation, size limits, dry run, merge/collision policy, streaming and atomic writes.",
    "Format schema, import/export adapters, malformed-file and restore tests."
   ],
   [
    "Large data pagination",
    "database,pagination,api",
    "Compare offset and cursor paging for stable sorting, filters and concurrent changes. Define deterministic tie-breaker and cursor validation.",
    "Query/index strategy, opaque cursor contract and boundary tests."
   ],
   [
    "Data privacy anonymization",
    "privacy,data,analytics",
    "Assess reidentification risk and distinguish pseudonymization from anonymization; minimize attributes and document release context.",
    "Data transformation rules, threat assessment and verification plan."
   ]
  ]
 ],
 [
  "games",
  "Game development & engine migration",
  "Game systems, graphics, original assets, multiplayer, tooling and platform performance.",
  [
   "https://developer.android.com/design/ui/mobile",
   "https://developer.apple.com/design/human-interface-guidelines/"
  ],
  [
   [
    "Godot game project architecture",
    "godot,gdscripts,game",
    "Design scenes, nodes, resources, signals, autoload boundaries, input actions, saving and asset organization. Inspect the installed Godot version.",
    "Scene/resource map, representative gameplay loop, tests and platform exports."
   ],
   [
    "Unity game architecture",
    "unity,csharp,game",
    "Choose scene/prefab, ScriptableObject, event and dependency patterns; define input, save, asset loading, rendering pipeline and build targets.",
    "Project/module structure, gameplay implementation, profiling and platform tests."
   ],
   [
    "Unreal Engine gameplay architecture",
    "unreal,cpp,blueprint",
    "Choose C++/Blueprint boundaries, GameMode/GameState/PlayerState, components, assets and replication based on target. Verify engine version.",
    "Gameplay module map, network ownership, asset pipeline and test plan."
   ],
   [
    "Custom C++ game engine",
    "cpp,engine,game",
    "Design platform, rendering, input, audio, assets, ECS/gameplay, networking and tooling layers. Establish frame budget and module contracts.",
    "Architecture, build setup, minimal vertical slice, tests and profiling."
   ],
   [
    "ECS vs object-oriented gameplay",
    "ecs,architecture,game",
    "Compare entity/component/system and scene/object models for data locality, authoring, iteration, debugging and existing game behavior.",
    "ADR, representative system implementation and benchmark methodology."
   ],
   [
    "Legacy game engine migration to Godot",
    "godot,migration,game",
    "Inventory proprietary assets, animation/skeleton, shaders, world/terrain, effects, input, UI, gameplay and networking. Map semantics, coordinate conventions and parity tests before porting.",
    "Source-to-target matrix, asset conversion plan, vertical slice and verified parity gates."
   ],
   [
    "Direct3D to Vulkan renderer migration",
    "d3d11,vulkan,rendering",
    "Map pipeline state, shaders, resources, descriptors, synchronization, swapchain, coordinates and threading. Profile actual bottlenecks before changing architecture.",
    "Compatibility matrix, rendering parity plan, incremental implementation and frame captures."
   ],
   [
    "SDL3 GPU or bgfx cross-platform renderer",
    "sdl3,bgfx,rendering",
    "Compare abstraction coverage, shader toolchain, platform backends, resource lifecycle, threading and performance constraints. Verify actual API/version support.",
    "Decision matrix, minimal renderer prototype and reproducible cross-platform benchmarks."
   ],
   [
    "Native Android game rendering",
    "android,vulkan,game",
    "Map GPU features, surface/lifecycle, shader variants, texture compression, thermal limits, touch/input and memory budget. Handle pause/resume and device loss.",
    "Renderer/platform integration, capability fallback and device performance test matrix."
   ],
   [
    "iOS Metal game rendering",
    "ios,metal,game",
    "Map GPU pipeline, resources, shader translation, frame pacing, drawable lifecycle and memory/thermal constraints. Verify iOS deployment targets.",
    "Rendering adapter, feature matrix, frame captures and physical-device tests."
   ],
   [
    "Proprietary game asset conversion",
    "game,assets,conversion",
    "Inventory authorized formats, parse with bounded reads, validate headers/offsets, map units/axes/materials and preserve provenance. Compare original vs converted outputs.",
    "Format documentation, converter, manifests, error quarantine and golden fixtures."
   ],
   [
    "Character skeleton and animation conversion",
    "game,animation,skeleton",
    "Map bone hierarchy, rest/bind pose, local/global transforms, units, handedness, interpolation and animation events. Verify equipment attachments and pose parity.",
    "Conversion specification, sample outputs, pose/frame comparisons and validation tests."
   ],
   [
    "Terrain and world geometry conversion",
    "game,terrain,world",
    "Map coordinates, topology, height fields, textures/materials, object transforms, collision, navigation and streaming chunks. Verify scale and seams.",
    "World converter, manifest, sampled geometry/collision comparisons and loading tests."
   ],
   [
    "Particle and effects conversion",
    "game,effects,vfx",
    "Inventory emitter behavior, timing, blend modes, textures, attachments, curves and shader dependencies. Recreate deterministic playback where possible.",
    "Effect mapping, converters or native equivalents, visual captures and performance tests."
   ],
   [
    "MMORPG server-authoritative architecture",
    "mmorpg,server,networking",
    "Define session/login/agent/field roles, ownership of movement/combat/inventory/economy, message contracts, validation and state replication. Preserve server authority.",
    "Topology, protocol map, authoritative state machine, disconnect and anti-cheat tests."
   ],
   [
    "Multiplayer networking and reconciliation",
    "game,multiplayer,netcode",
    "Define tick rates, snapshot/delta protocol, interpolation, input prediction, reconciliation and packet loss behavior. Measure latency and bandwidth.",
    "Protocol, state/timing diagram, simulation tests and load assumptions."
   ],
   [
    "Game inventory and equipment system",
    "game,inventory,equipment",
    "Define item IDs, stacks, slots, stats, restrictions, transactions, equipment effects and persistence. Prevent duplication under concurrent requests.",
    "Data model, equip/use state machine, UI contract and invariant tests."
   ],
   [
    "Game combat and skills system",
    "game,combat,skills",
    "Model damage formulas, cooldowns, targeting, buffs/debuffs, resource costs, hit validation and server authority. Preserve deterministic calculation rules.",
    "Formula specification, skill data model, implementation and golden tests."
   ],
   [
    "Game quests and dialogue system",
    "game,quests,dialogue",
    "Define quest states, prerequisites, triggers, branching dialogue, rewards, persistence and repeatability. Protect against duplicate rewards.",
    "Quest schema, authoring workflow, state transitions and tests."
   ],
   [
    "Game economy and progression",
    "game,economy,balancing",
    "Model currency sources/sinks, item progression, rates, rewards and inflation risks with explicit assumptions. Simulate representative cohorts without fabricating live metrics.",
    "Economy model, balance tables, telemetry plan and exploit-resistant invariants."
   ],
   [
    "MMORPG HUD and mobile controls",
    "game,hud,mmorpg,ui",
    "Design character status, minimap, objectives, party, combat/skill bar, inventory and menus. Adapt to PC mouse/keyboard, controllers and mobile touch without obstructing gameplay.",
    "HUD layouts, input mapping, scaling/safe areas, interaction states and playtests."
   ],
   [
    "Game asset authoring and editor suite",
    "game,tools,editor",
    "Map existing item/skill/NPC/quest/world/effect editors into unified authoring modules; preserve validation, references, import/export and compatibility.",
    "Editor matrix, schemas, workflows, preview, migrations and round-trip tests."
   ],
   [
    "Game launcher and patcher",
    "game,launcher,updates",
    "Design signed manifest, chunk/file verification, resumable downloads, staging, atomic install, repair and rollback. Avoid executing unverified files.",
    "Launcher UI/logic, version manifest, CDN/storage contracts and interruption tests."
   ],
   [
    "Game performance profiling",
    "game,performance,profiling",
    "Measure CPU/GPU frame time, 1% lows, render passes, draw calls, allocation, streaming and network stalls on representative scenes/devices.",
    "Baseline capture, bottlenecks, targeted fixes and comparable benchmarks."
   ],
   [
    "Game save system and version migration",
    "game,save,persistence",
    "Define versioned save format, atomic writes, backups, migration and corruption detection. Separate account-authoritative online data from local saves.",
    "Save schema, migration registry, recovery and compatibility tests."
   ],
   [
    "Game accessibility and input mapping",
    "game,accessibility,input",
    "Support remappable controls, captions, readable HUD, color-independent cues, motion options and accessible navigation; adapt input devices.",
    "Input/accessibility spec, settings, device matrix and playtest plan."
   ],
   [
    "Game quality assurance and parity",
    "game,qa,parity",
    "Build repeatable scenarios for movement, collision, skills, effects, UI, loading, network and tools. Compare actual outputs and identify intentional changes.",
    "Parity matrix, golden fixtures, smoke/regression tests and blocker report."
   ]
  ]
 ]
].map(args=>pack(...args));
