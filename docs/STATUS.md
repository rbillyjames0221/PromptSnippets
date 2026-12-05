# Scope and release gates

Initial web release: CRUD, multi-file editing, code highlighting, search and filters, folders and vaults, favorites, pinning, recent copies, archive and trash, revision history, templates with typed inputs, starter examples, JSON backup/import/merge, per-file exports, encrypted backup and local vault encryption, themes, developer utilities, offline PWA shell. No credentials or account required.

Native storage adapter and Capacitor configuration are implemented; Android and iOS builds require toolchains and physical-device testing. App Store/Play signing, iOS share-in extension, Android share-in intent and biometric key handling remain outstanding. Native share-out uses Filesystem and Share.

The serialized snapshot architecture is intentionally simple and conflict-aware (revision checks); it is not an incremental full-text database, and high-volume datasets require benchmarking. Search is in-memory substring, exact phrase and title-subsequence fuzzy matching. No cloud synchronization, teams, CRDT, Git provider integration, browser/IDE extension, CLI, MCP, AI execution, or semantic search yet. No SQLCipher: encrypted payloads protect content when locked, not all SQLite or browser metadata. Encryption is unaudited; existing unencrypted storage may leave remnants. Do not treat this as a dedicated password manager.

Web acceptance: run unit tests, production build, browser CRUD, reload, template fill, offline reload, backup round trip, lock/unlock, responsive and keyboard testing. Native acceptance: build both platforms, verify database persistence, lock/recovery, share export, keyboard and safe areas. Release only after platform-specific verification.
