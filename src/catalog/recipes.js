import {snippets} from './build.js';
export const recipePacks=[
 [
  "design-skills",
  "Design skills & command recipes",
  "Exact documented Unslop Anything commands and original integration checklists.",
  [
   "https://github.com/erkamyaman/unslop-anything",
   "https://github.com/pbakaus/impeccable",
   "https://github.com/anthropics/skills/tree/main/skills/frontend-design"
  ],
  [
   [
    "Unslop Anything installer",
    "Command",
    "Bash",
    "unslop-anything,install,skills",
    "Official installer; review package provenance and version before executing.",
    "npx unslop-anything"
   ],
   [
    "Unslop Anything project install",
    "Command",
    "Bash",
    "unslop-anything,project,skills",
    "Install into the current project; inspect generated files before committing.",
    "npx unslop-anything --project"
   ],
   [
    "Unslop Anything selected agents",
    "Command",
    "Bash",
    "unslop-anything,codex,cursor",
    "Target selected supported agents after reviewing installation behavior.",
    "npx unslop-anything --agent codex,cursor"
   ],
   [
    "Unslop Anything source detector",
    "Command",
    "Bash",
    "unslop-anything,detector,ci",
    "Source detector; findings are not a substitute for rendered UX review.",
    "npx unslop-anything detect src/"
   ],
   [
    "Unslop Anything machine-readable findings",
    "Command",
    "Bash",
    "unslop-anything,json,ci",
    "JSON findings; detector may exit nonzero on findings.",
    "npx unslop-anything detect --json --platform web src/"
   ],
   [
    "Unslop Anything rule inventory",
    "Command",
    "Bash",
    "unslop-anything,rules,reference",
    "Inspect installed detector rules before configuring exceptions.",
    "npx unslop-anything detect --list-rules"
   ],
   [
    "Unslop Anything review command",
    "Template",
    "Plain Text",
    "unslop-anything,review,skills",
    "Use in a compatible agent with the skill installed.",
    "/unslop-anything review {{screen}}"
   ],
   [
    "Unslop Anything treat command",
    "Template",
    "Plain Text",
    "unslop-anything,treat,skills",
    "Targeted diagnose, fix and verify workflow in a compatible agent.",
    "/unslop-anything treat {{screen}}"
   ],
   [
    "Unslop Anything style command",
    "Template",
    "Plain Text",
    "unslop-anything,style,skills",
    "Use an actual supported style in the installed version; preserve brand.",
    "/unslop-anything style {{style}}"
   ],
   [
    "Unslop Anything follow-up command",
    "Template",
    "Plain Text",
    "unslop-anything,follow-up,skills",
    "Recheck the previously reviewed target and compare evidence.",
    "/unslop-anything follow-up {{screen}}"
   ],
   [
    "Project design context file",
    "Template",
    "Markdown",
    "design,brand,agents",
    "Original durable design brief for coding agents.",
    "# Design context\n\nProduct: {{product}}\nAudience: {{audience}}\nPrimary tasks: {{tasks}}\nBrand assets and constraints: {{brand}}\nVisual vocabulary: {{visual_direction}}\nAccessibility and platform constraints: {{constraints}}\nRelease evidence: {{acceptance}}"
   ],
   [
    "Third-party skill integration checklist",
    "Workflow",
    "Markdown",
    "skills,agent,security",
    "Use before bringing a third-party skill into a project.",
    "- Verify author, license, source and version.\n- Inspect scripts, dependencies and permissions.\n- Prefer a reviewed pinned version and project scope.\n- Read SKILL.md and relevant references before running.\n- Preserve brand and current user workflows.\n- Review edits, run tests and record evidence."
   ]
  ]
 ],
 [
  "code-recipes",
  "Code & implementation recipes",
  "Original adaptable examples across frontend, backend, mobile, games, SQL and developer tooling. Validate in your target project before use.",
  [
   "https://www.w3.org/TR/wcag/",
   "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching",
   "https://cheatsheetseries.owasp.org/",
   "https://docs.godotengine.org/en/stable/tutorials/best_practices/index.html"
  ],
  [
   [
    "TypeScript discriminated result",
    "Code",
    "TypeScript",
    "typescript,error-handling",
    "Represent success/failure without throwing across a public boundary.",
    "type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };\nfunction parsePort(input: string): Result<number, string> {\n  const value = Number(input);\n  return /^\\d+$/.test(input) && Number.isInteger(value) && value >= 1 && value <= 65535\n    ? { ok: true, value } : { ok: false, error: 'Invalid port' };\n}"
   ],
   [
    "Abortable fetch with timeout",
    "Code",
    "TypeScript",
    "typescript,fetch,timeout",
    "Timeout and explicit HTTP error handling; validate parsed JSON against your schema.",
    "export async function getJson(url: string, timeoutMs = 10000): Promise<unknown> {\n  const ctrl = new AbortController();\n  const timer = setTimeout(() => ctrl.abort(), timeoutMs);\n  try {\n    const res = await fetch(url, { signal: ctrl.signal });\n    if (!res.ok) throw new Error('HTTP ' + res.status);\n    return await res.json();\n  } finally { clearTimeout(timer); }\n}"
   ],
   [
    "React accessible form field",
    "Code",
    "JSX",
    "react,forms,accessibility",
    "Connect label, help and error with stable unique IDs.",
    "import { useId } from 'react';\nexport function Field({ label, help, error, value, onChange }) {\n  const id = useId();\n  return <div>\n    <label htmlFor={id}>{label}</label>\n    <input id={id} value={value} onChange={e => onChange(e.target.value)}\n      aria-invalid={Boolean(error)} aria-describedby={[help && id+'-help', error && id+'-error'].filter(Boolean).join(' ') || undefined}/>\n    {help && <p id={id+'-help'}>{help}</p>}\n    {error && <p id={id+'-error'} role=\"alert\">{error}</p>}\n  </div>;\n}"
   ],
   [
    "React debounce with cleanup",
    "Code",
    "JSX",
    "react,search,hooks",
    "Debounce a changing value and clean up pending timers.",
    "import { useEffect, useState } from 'react';\nexport function useDebounced(value, delay = 250) {\n  const [result, setResult] = useState(value);\n  useEffect(() => {\n    const timer = setTimeout(() => setResult(value), delay);\n    return () => clearTimeout(timer);\n  }, [value, delay]);\n  return result;\n}"
   ],
   [
    "Responsive intrinsic grid",
    "Code",
    "CSS",
    "css,grid,responsive",
    "Content-driven grid without many breakpoints.",
    ".collection {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));\n  gap: clamp(.75rem, 2vw, 1.5rem);\n}\n.collection > * { min-inline-size: 0; overflow-wrap: anywhere; }"
   ],
   [
    "Semantic design tokens",
    "Code",
    "CSS",
    "css,tokens,theme",
    "Light and dark roles; test contrast against actual content.",
    ":root {\n  color-scheme: light dark;\n  --surface: #fff;\n  --ink: #172019;\n  --action: #245a38;\n  --on-action: #fff;\n  --space-2: .5rem;\n  --space-4: 1rem;\n}\n@media (prefers-color-scheme: dark) {\n  :root { --surface: #171d19; --ink: #f1f4ee; --action: #b0dbb7; --on-action: #172019; }\n}\nbody { background: var(--surface); color: var(--ink); }"
   ],
   [
    "Keyboard focus and reduced motion",
    "Code",
    "CSS",
    "css,accessibility,motion",
    "Visible keyboard focus and reduced-motion variants for specific animated elements.",
    ":focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }\n.panel { transition: opacity 160ms ease, transform 160ms ease; }\n@media (prefers-reduced-motion: reduce) {\n  .panel { transition: none; transform: none; }\n}"
   ],
   [
    "Mobile safe-area footer",
    "Code",
    "CSS",
    "css,mobile,safe-area",
    "Protect bottom actions from system insets; test keyboard and orientation.",
    ".app-footer {\n  position: sticky;\n  inset-block-end: 0;\n  padding: .75rem 1rem calc(.75rem + env(safe-area-inset-bottom, 0px));\n  background: var(--surface, Canvas);\n  border-block-start: 1px solid currentColor;\n}\n.app-footer button { min-block-size: 44px; }"
   ],
   [
    "HTML accessible disclosure",
    "Code",
    "HTML",
    "html,accessibility,component",
    "Native disclosure with no scripting needed.",
    "<details>\n  <summary>Advanced settings</summary>\n  <p>These settings affect future exports.</p>\n  <label><input type=\"checkbox\" name=\"include-history\"> Include revision history</label>\n</details>"
   ],
   [
    "Vue computed filtered list",
    "Code",
    "Vue",
    "vue,search,frontend",
    "Composition API filtering; assumes items is a prop.",
    "<script setup>\nimport { computed, ref } from 'vue'\nconst props = defineProps({ items: { type: Array, required: true } })\nconst query = ref('')\nconst filtered = computed(() => props.items.filter(i => i.title.toLowerCase().includes(query.value.trim().toLowerCase())))\n</script>\n<template>\n  <label>Search <input v-model=\"query\"></label>\n  <ul><li v-for=\"item in filtered\" :key=\"item.id\" v-text=\"item.title\"></li></ul>\n</template>"
   ],
   [
    "Python atomic JSON write",
    "Code",
    "Python",
    "python,files,storage",
    "Write a temporary file on the same filesystem, fsync and replace; adapt permission and directory durability needs.",
    "import json, os, tempfile\nfrom pathlib import Path\n\ndef write_json(path: Path, data):\n    fd, temp = tempfile.mkstemp(dir=path.parent)\n    try:\n        with os.fdopen(fd, 'w', encoding='utf-8') as f:\n            json.dump(data, f, ensure_ascii=False)\n            f.flush(); os.fsync(f.fileno())\n        os.replace(temp, path)\n    finally:\n        if os.path.exists(temp): os.unlink(temp)"
   ],
   [
    "Python bounded retry",
    "Code",
    "Python",
    "python,retry,reliability",
    "Retry explicitly transient operations only; ensure the called operation is idempotent.",
    "import random, time\n\ndef retry(operation, transient, attempts=4):\n    for i in range(attempts):\n        try:\n            return operation()\n        except transient:\n            if i == attempts - 1: raise\n            time.sleep(random.uniform(0, min(2 ** i, 8)))\n    raise ValueError('attempts must be positive')"
   ],
   [
    "FastAPI validated request",
    "Code",
    "Python",
    "fastapi,python,validation",
    "Minimal request validation example; add authentication and storage for production.",
    "from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nclass Snippet(BaseModel):\n    title: str = Field(min_length=1, max_length=120)\n    body: str = Field(max_length=100000)\n\n@app.post('/preview')\ndef preview(item: Snippet):\n    return {'title': item.title, 'characters': len(item.body)}"
   ],
   [
    "Go context-aware HTTP client",
    "Code",
    "Go",
    "go,http,timeout",
    "Respect cancellation and a bounded client timeout.",
    "func fetch(ctx context.Context, url string) ([]byte, error) {\n    req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)\n    if err != nil { return nil, err }\n    client := &http.Client{Timeout: 10 * time.Second}\n    res, err := client.Do(req)\n    if err != nil { return nil, err }\n    defer res.Body.Close()\n    if res.StatusCode != http.StatusOK { return nil, fmt.Errorf(\"HTTP %d\", res.StatusCode) }\n    return io.ReadAll(io.LimitReader(res.Body, 1<<20))\n}\n// Imports: context, net/http, time, fmt, io"
   ],
   [
    "Rust bounded binary reader",
    "Code",
    "Rust",
    "rust,parser,assets",
    "Read a little-endian u32 safely from a bounded byte slice.",
    "fn read_u32_le(bytes: &[u8], offset: usize) -> Option<u32> {\n    let end = offset.checked_add(4)?;\n    let raw: [u8; 4] = bytes.get(offset..end)?.try_into().ok()?;\n    Some(u32::from_le_bytes(raw))\n}"
   ],
   [
    "C++ bounded byte reader",
    "Code",
    "C++",
    "cpp,parser,assets",
    "C++20 example: bounds-check before interpreting little-endian u32.",
    "#include <cstdint>\n#include <optional>\n#include <span>\nstd::optional<uint32_t> read_u32(std::span<const uint8_t> b, size_t off) {\n    if (off > b.size() || b.size() - off < 4) return std::nullopt;\n    return uint32_t(b[off]) | (uint32_t(b[off+1]) << 8) |\n           (uint32_t(b[off+2]) << 16) | (uint32_t(b[off+3]) << 24);\n}"
   ],
   [
    "C# cancellation token",
    "Code",
    "C#",
    "csharp,dotnet,http",
    "Propagate cancellation through asynchronous network work.",
    "public static async Task<string> FetchAsync(HttpClient client, string url, CancellationToken ct)\n{\n    using var response = await client.GetAsync(url, ct);\n    response.EnsureSuccessStatusCode();\n    return await response.Content.ReadAsStringAsync(ct);\n}"
   ],
   [
    "Kotlin sealed UI state",
    "Code",
    "Kotlin",
    "kotlin,android,state",
    "Model loading, data and error explicitly.",
    "sealed interface UiState<out T> {\n    data object Loading : UiState<Nothing>\n    data class Ready<T>(val data: T) : UiState<T>\n    data class Failed(val message: String) : UiState<Nothing>\n}"
   ],
   [
    "Swift async request",
    "Code",
    "Swift",
    "swift,ios,networking",
    "Check HTTP response and decode typed JSON; handle cancellation at caller.",
    "import Foundation\nfunc get<T: Decodable>(_ url: URL, as type: T.Type) async throws -> T {\n    let (data, response) = try await URLSession.shared.data(from: url)\n    guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {\n        throw URLError(.badServerResponse)\n    }\n    return try JSONDecoder().decode(type, from: data)\n}"
   ],
   [
    "Godot reusable signal contract",
    "Code",
    "GDScript",
    "godot,signals,game",
    "Emit a typed change event without coupling to a HUD.",
    "extends Node\nsignal health_changed(current: int, maximum: int)\n@export var maximum: int = 100\nvar health: int = 100\n\nfunc apply_damage(amount: int) -> void:\n    health = clampi(health - maxi(amount, 0), 0, maximum)\n    health_changed.emit(health, maximum)"
   ],
   [
    "Godot movement input",
    "Code",
    "GDScript",
    "godot,input,game",
    "CharacterBody3D movement example; configure InputMap and adapt gravity/jump.",
    "extends CharacterBody3D\n@export var speed: float = 5.0\nfunc _physics_process(delta: float) -> void:\n    var input := Input.get_vector(\"move_left\", \"move_right\", \"move_forward\", \"move_back\")\n    velocity.x = input.x * speed\n    velocity.z = input.y * speed\n    if not is_on_floor():\n        velocity.y -= 9.8 * delta\n    else:\n        velocity.y = 0.0\n    move_and_slide()"
   ],
   [
    "PostgreSQL cursor pagination",
    "SQL",
    "SQL",
    "postgresql,pagination,sql",
    "Stable descending cursor based on timestamp and unique ID; parameterize using your driver.",
    "SELECT id, title, updated_at\nFROM snippets\nWHERE vault_id = $1\n  AND (updated_at, id) < ($2, $3)\nORDER BY updated_at DESC, id DESC\nLIMIT $4;\n-- Index candidate: (vault_id, updated_at DESC, id DESC)"
   ],
   [
    "SQL transaction with invariant",
    "SQL",
    "SQL",
    "sql,transactions,concurrency",
    "Atomic conditional update; verify affected row count before completing the transaction.",
    "BEGIN;\nUPDATE inventory\nSET quantity = quantity - $1\nWHERE owner_id = $2 AND item_id = $3\n  AND $1 > 0 AND quantity >= $1;\n-- Application: require exactly one updated row; otherwise ROLLBACK.\nCOMMIT;"
   ],
   [
    "SQLite foreign key setup",
    "SQL",
    "SQL",
    "sqlite,database,integrity",
    "Enable foreign keys for each connection and define ownership constraint.",
    "PRAGMA foreign_keys = ON;\nCREATE TABLE vaults (id TEXT PRIMARY KEY, name TEXT NOT NULL);\nCREATE TABLE snippets (\n id TEXT PRIMARY KEY,\n vault_id TEXT NOT NULL REFERENCES vaults(id) ON DELETE RESTRICT,\n title TEXT NOT NULL CHECK(length(title) > 0)\n);\nCREATE INDEX snippets_by_vault ON snippets(vault_id);"
   ],
   [
    "Git inspect current changes",
    "Command",
    "Bash",
    "git,review,diagnostics",
    "Read-only inspection of worktree and recent history.",
    "git status --short --branch\ngit diff --stat\ngit diff --cached --stat\ngit log -5 --oneline"
   ],
   [
    "Git verify remote branch",
    "Command",
    "Bash",
    "git,release,verification",
    "Inspect the current commit and exact remote branch without rewriting history.",
    "git rev-parse HEAD\ngit ls-remote origin refs/heads/{{branch}}"
   ],
   [
    "NPM dependency audit",
    "Command",
    "Bash",
    "npm,security,dependencies",
    "Review results and reachability; do not blindly force major-version upgrades.",
    "npm audit\nnpm audit --omit=dev\nnpm outdated"
   ],
   [
    "Docker inspect service logs",
    "Command",
    "Bash",
    "docker,logs,diagnostics",
    "Read current service state and bounded logs; inspect sensitive output locally.",
    "docker compose ps\ndocker compose logs --tail=100 {{service}}"
   ],
   [
    "HTTP response header check",
    "Command",
    "Bash",
    "curl,http,deployment",
    "Check deployed status and headers without printing response body.",
    "curl -sS -D - -o /dev/null --max-time 15 'https://{{host}}/'"
   ],
   [
    "PowerShell SHA256 manifest",
    "Command",
    "PowerShell",
    "powershell,windows,integrity",
    "Compute hashes locally for a reviewed artifact folder.",
    "Get-ChildItem -Path '{{folder}}' -File -Recurse | Get-FileHash -Algorithm SHA256 | Select-Object Path, Hash"
   ],
   [
    "JSON package metadata template",
    "Config",
    "JSON",
    "json,package,config",
    "Fill with actual package name and reviewed commands.",
    "{\n  \"name\": \"{{package_name}}\",\n  \"version\": \"0.1.0\",\n  \"private\": true,\n  \"scripts\": { \"test\": \"{{test_command}}\", \"build\": \"{{build_command}}\" }\n}"
   ],
   [
    "Pull request evidence template",
    "Template",
    "Markdown",
    "git,review,release",
    "Require verifiable test results rather than boilerplate.",
    "## Change\n{{summary}}\n\n## Scope and risks\n{{scope}}\n\n## Verification\n- Commands actually run: {{commands}}\n- Results: {{results}}\n- Not run: {{not_run}}\n\n## Rollback\n{{rollback}}"
   ],
   [
    "Architecture decision record template",
    "Template",
    "Markdown",
    "adr,architecture,documentation",
    "Portable decision record for real trade-offs.",
    "# ADR: {{decision}}\n\nStatus: {{status}}\nDate: {{date}}\n\n## Context\n{{context}}\n\n## Options\n{{options}}\n\n## Decision and consequences\n{{rationale}}\n\n## Verification and revisit trigger\n{{verification}}"
   ],
   [
    "Release readiness checklist",
    "Workflow",
    "Markdown",
    "release,testing,devops",
    "Use before declaring a release complete.",
    "- [ ] Exact commit and environment verified\n- [ ] Requirements mapped to tests\n- [ ] Build and tests passed\n- [ ] Primary flows tested on supported devices\n- [ ] Dependency and security findings reviewed\n- [ ] Backup and migration recovery tested\n- [ ] Deployment alias and smoke tests verified\n- [ ] Known gaps and rollback documented"
   ],
   [
    "Bug reproduction template",
    "Template",
    "Markdown",
    "debugging,issue,testing",
    "Capture the minimum reproducible defect without sensitive logs.",
    "# {{title}}\nEnvironment/version: {{environment}}\n\n## Steps\n{{steps}}\n\n## Expected\n{{expected}}\n\n## Actual\n{{actual}}\n\n## Redacted evidence\n{{evidence}}\n\n## Regression criterion\n{{acceptance}}"
   ]
  ]
 ]
].map(args=>snippets(...args));
