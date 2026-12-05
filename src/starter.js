import {makeItem} from './model.js';
const records=[
['Prompt','Code review checklist','Markdown','AI','review,quality','Act as a senior {{language}} engineer. Review the code below for correctness, security, performance and maintainability. Cite exact locations, prioritize defects, and propose tests.\n\n{{source}}'],
['Prompt','Debugging investigation','Markdown','AI','debugging','Investigate {{error}} using {{context}}. Separate verified facts from hypotheses. Propose minimal reproduction steps, diagnostics, and a fix with regression tests.'],
['Prompt','Architecture decision record','Markdown','AI','architecture','Evaluate {{decision}} against {{constraints}}. Compare alternatives, trade-offs, risks, migration steps, and acceptance criteria. State assumptions.'],
['Prompt','UI accessibility review','Markdown','AI','design,accessibility','Review {{interface}} for keyboard navigation, screen reader support, contrast, responsive layout, and interaction feedback. Provide actionable fixes and test cases.'],
['Prompt','API contract design','Markdown','AI','api','Design a versioned API for {{domain}}. Include endpoint contracts, validation, authorization, errors, pagination, idempotency and tests.'],
['Prompt','Learning companion','Markdown','AI','study','Teach me {{topic}} using examples and short exercises. Explain common mistakes, then provide questions with answers separately.'],
['Prompt','Research synthesis','Markdown','AI','research','Research {{topic}}. Distinguish primary evidence from interpretation, cite sources, compare viewpoints, and identify unknowns.'],
['Prompt','Release notes generator','Markdown','AI','release','Turn {{changes}} into concise release notes. Separate features, fixes, breaking changes, and migration instructions. Do not invent completed work.'],
['Prompt','Refactor plan','Markdown','AI','refactor','Create a step-by-step refactor plan for {{module}}. Preserve behavior, identify tests, and propose incremental changes with rollback points.'],
['Code','Typed fetch helper','TypeScript','Development','api,typescript','export async function getJson<T>(url: string): Promise<T> {\n  const response = await fetch(url);\n  if (!response.ok) throw new Error(String(response.status));\n  return response.json() as Promise<T>;\n}'],
['Code','Python context manager','Python','Development','python','from contextlib import contextmanager\n\n@contextmanager\ndef open_text(path):\n    with open(path, encoding="utf-8") as file:\n        yield file'],
['Code','Rust result handling','Rust','Development','rust','use std::fs;\n\nfn read_config(path: &str) -> std::io::Result<String> {\n    fs::read_to_string(path)\n}'],
['Code','React controlled input','JSX','Development','react','function Field({ value, onChange }) {\n  return <label>Title<input value={value} onChange={e => onChange(e.target.value)} /></label>;\n}'],
['Code','Godot signal example','GDScript','Development','godot','extends Node\n\nsignal saved(message: String)\n\nfunc save_item() -> void:\n    saved.emit("Saved")'],
['Code','C++ RAII lock','C++','Development','cpp','std::mutex mutex;\nvoid update() {\n    std::scoped_lock lock(mutex);\n    // protected state update\n}'],
['Command','Inspect Git changes','Bash','DevOps','git','git status --short\ngit diff --stat\ngit diff'],
['Command','Create feature branch','Bash','DevOps','git','git switch -c {{branch}}'],
['Command','Docker container logs','Bash','DevOps','docker','docker logs --tail 100 {{container}}'],
['Command','PowerShell file hash','PowerShell','DevOps','windows','Get-FileHash -Algorithm SHA256 -Path "{{path}}"'],
['Command','List Kubernetes resources','Bash','DevOps','kubernetes','kubectl get pods,services -n {{namespace}}'],
['Config','Environment template','INI','DevOps','config','APP_ENV=development\nPORT=3000\nDATABASE_URL={{database_url}}\n# Never commit real credentials.'],
['Config','TypeScript configuration','JSON','Development','typescript','{\n  "compilerOptions": {\n    "strict": true,\n    "target": "ES2022",\n    "module": "ESNext"\n  }\n}'],
['SQL','Parameterized query pattern','SQL','Development','database','SELECT id, title, updated_at\nFROM snippets\nWHERE vault_id = $1\nORDER BY updated_at DESC\nLIMIT $2;'],
['Regex','Semver-shaped version','Plain Text','Development','regex','^[0-9]+\\.[0-9]+\\.[0-9]+(?:-[0-9A-Za-z.-]+)?$'],
['API','JSON request example','JSON','Development','api','{\n  "title": "{{title}}",\n  "description": "{{description}}"\n}'],
['Note','Incident review','Markdown','Knowledge','operations','# Incident review\n\n## Impact\n## Timeline\n## Root cause\n## Corrective actions\n## Follow-up tests'],
['Workflow','Pre-release checklist','Markdown','Knowledge','release','- [ ] Review changes\n- [ ] Run tests\n- [ ] Verify offline mode\n- [ ] Review security\n- [ ] Backup data\n- [ ] Document rollback'],
['Template','Bug report','Markdown','Knowledge','template','# {{title}}\n\nEnvironment: {{environment}}\n\nSteps to reproduce:\n{{steps}}\n\nExpected: {{expected}}\nActual: {{actual}}'],
['Template','Project brief','Markdown','Knowledge','template','# {{project}}\n\n## Objective\n{{objective}}\n\n## Constraints\n{{constraints}}\n\n## Acceptance criteria\n{{criteria}}']
];
export const starterCount=records.length;
export function starter(){return records.map(([type,title,language,folder,tags,content])=>makeItem({type,title,language,folder,tags:tags.split(','),description:'Original starter example · adapt before use.',files:[{name:type==='Code'?'example':type==='Prompt'?'prompt.md':'snippet',content}]}))}
