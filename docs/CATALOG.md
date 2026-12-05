# Development library — research and catalog guide

## Scope (v0.2 catalog)
The application ships 450 additional curated entries in 19 collections, separate from the original 29 starter snippets. 403 are original task-specific prompt templates; 47 are skill commands, code references, configurations, checklists and reusable templates. Existing local vaults are not migrated or overwritten. Browse the library from the top bar, navigation, or prominent library banner; direct URL: /?catalog=1.

| Collection | Entries |
|---|---:|
| Anti-AI UI & design critique | 25 |
| Complete website blueprints | 55 |
| Visual directions & design systems | 25 |
| UI components & interaction | 26 |
| Product planning & requirements | 15 |
| Software architecture & patterns | 20 |
| Frontend engineering & frameworks | 25 |
| Backend, APIs & integration | 26 |
| Mobile & cross-platform development | 20 |
| Desktop, CLI & native tools | 12 |
| Databases, storage & data engineering | 20 |
| Game development & engine migration | 27 |
| AI, agents, RAG & prompt engineering | 25 |
| Security, privacy & secure development | 20 |
| Testing, quality & debugging | 20 |
| DevOps, cloud, deployment & reliability | 22 |
| Coding agents, repository analysis & documentation | 20 |
| Design skills & command recipes | 12 |
| Code & implementation recipes | 35 |
| Total | 450 |

## Research and editorial approach
Research date: 2026-12-05. The catalog is original authored content, not a redistribution of third-party skills, vendor documentation, proprietary designs or complete third-party repositories. Pack references are useful further reading, not claims that every generated prompt was reviewed or approved by the upstream project.

- [Unslop Anything](https://github.com/erkamyaman/unslop-anything): documented review, treatment, chart and detector commands; prioritize task completion, meaningful interface behavior and visual identity rather than a blanket ban on one style. Actual skill installation is optional and is not performed by PromptSnippets.
- [Impeccable](https://github.com/pbakaus/impeccable): separate technical quality audit from design critique, refine a product's own vocabulary, and verify functional states.
- [Frontend design skill](https://github.com/anthropics/skills/tree/main/skills/frontend-design): design direction grounded in audience, product and content.
- [WCAG 2.2](https://www.w3.org/TR/wcag/): testable accessibility criteria; automated tools are not complete conformance verification.
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) and [Android mobile design](https://developer.android.com/design/ui/mobile): adaptive navigation, platform conventions, accessibility, safe areas, sizing and system behaviors.
- [Official shadcn/ui resources](https://ui.shadcn.com/docs/official): review component source and distinguish official from third-party registries.
- [Microsoft Azure architecture styles](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/): compare architectural trade-offs and domain/operation boundaries rather than prescribing microservices by default.
- [MDN PWA caching](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching): distinguish caching the offline app shell from user-data persistence; handle updates and freshness.
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) and [NIST SSDF](https://csrc.nist.gov/Projects/ssdf): defensive security, secure development, dependency review, incident response and threat modeling.
- [Playwright best practices](https://playwright.dev/docs/best-practices): isolated tests and user-visible interaction assertions.
- [Google SRE implementing SLOs](https://sre.google/workbook/implementing-slos/) and [OpenTelemetry concepts](https://opentelemetry.io/docs/concepts/): meaningful user-visible reliability targets, instrumentation and observable failure modes.
- [Godot stable best practices](https://docs.godotengine.org/en/stable/tutorials/best_practices/index.html): scene/resource organization and engine-specific architectural considerations.
- [OpenAI prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) and [prompting](https://developers.openai.com/api/docs/guides/prompting): explicit context, structured deliverables, evaluation and prompt versioning.

## Using and extending the library
Search title, tags, description, content and collection; combine collection and entry-type filters. Search rank favors titles and specific metadata above body matches. Each prompt includes context variables, distinct assignment, quality bar, deliverables and verification. Fill optional variables locally before copying; empty placeholders may be left unchanged by not entering a value. Commands and code are reference examples, not automatically executed. Review shell commands, dependencies and licensing before use; adapt and test snippets in the target framework/toolchain. Some code examples are fragments and require imports, application scaffolding or configuration.

Save individual entries, a filtered set, a collection or all entries into a selected existing vault. Catalog copies use deterministic IDs, dedicated collection folders and the catalog tag. Existing user snippets and existing catalog copies are preserved; deleting a copy permanently permits reimporting it. The built-in library itself is read-only and does not require an account. The compiled app bundles it for offline use. If an old installed PWA is still open, close all its tabs and reopen after the updated service worker has installed.

Content modules: src/catalog/design.js, engineering.js, platforms.js, specialists.js, recipes.js. Shared schema/build: build.js and index.js. UI: src/Catalog.jsx and catalog.css. Tests: test/catalog.test.js, e2e/catalog.spec.js. Update test counts when adding entries, verify stable unique IDs, validate bulk imports and keep actual source URLs in each pack.

## Limitations
The collection is intentionally broad, not an exhaustive catalog of every programming language, platform, industry, library or possible task. The examples and prompts are not proof of successful third-party implementations or accessibility conformance. No AI service or third-party skill is installed/executed automatically. App-store distribution and optional sync/integrations remain separate release work.
