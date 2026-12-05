# Product guide

- Library: search title, body, filename, tags, folder, type and language; quote exact phrases. Filters combine with search. Pinned items rank first; recently used is based on copies.
- Create a snippet, pick its kind/language/vault/folder, add tags, edit or import multiple text files, and save. The editor loads available CodeMirror language modes locally. Unrecognized languages use plain text.
- Use double-brace variables in text. Variables tab discovers them and supports text, multiline, number, date, choice, boolean and temporary secret inputs. The rendered preview is literal substitution, not escaping or code execution. Review output before pasting into SQL, shell, JSON or other executable contexts.
- Favorites, pins, archive, trash, duplicate, per-file export and revision restore live in the detail actions. Restoring a revision saves a new version. Deletion from trash is irreversible without a backup.
- Settings: theme, font size, local vault encryption, JSON or encrypted backup, merge/replace import, starter library and storage persistence request. No account or remote AI. For portable files, export one file at a time or the whole backup.
- Developer toolbox: JSON formatter/minifier, Base64, URL encoding, line diff, UUID and text statistics.
- Keyboard: Ctrl/Cmd+K search; Ctrl/Cmd+S saves active draft.
- Offline: web application caches the entire built shell after first successful online visit; check the library footer. Native builds bundle the shell. Web storage is subject to quota, eviction and browser site-data settings.
