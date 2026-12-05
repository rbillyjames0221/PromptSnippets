# PromptSnippets

Private, offline-first code, prompt, command and knowledge vault. React + Vite + CodeMirror; Capacitor native packaging; IndexedDB on web, native SQLite on Android/iOS.

## Run
Requires Node 22 and npm.
- npm install
- npm test
- npm run dev
- npm run build
- npm run preview

## Mobile
- npm run mobile:android (first generation; Android Studio/JDK required)
- npm run mobile:ios (first generation; macOS/Xcode required)
- npm run mobile:sync after subsequent changes
- npx cap open android / npx cap open ios
Native projects are generated locally, not checked in. Native SQLite and share flow require device verification. No store signing or publication included.

## Data
All content stays in local storage; no server, analytics or remote AI. The browser may evict storage; export backups. Optional vault encryption uses PBKDF2-SHA256 and AES-GCM on the serialized payload; search operates on unlocked data in memory. SQLite is not SQLCipher in this implementation. Password loss is unrecoverable. Browser storage is not a security boundary against malicious extensions or compromised devices. Plain exports contain all vault contents.

## Status
See docs/STATUS.md for implemented functionality, known limitations and release gates.
