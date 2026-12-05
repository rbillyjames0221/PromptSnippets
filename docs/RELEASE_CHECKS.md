# Release verification

Production web initial deployment: 8d3be7fe4a46ada7dc28a93cff6f9c03460c34b8. Vercel reported READY and npm test passed 7/7; Vite built 129 offline assets. HTTPS index and service worker returned 200. This is build/HTTP verification, not a substitute for interactive browser testing.

The Verify web and mobile workflow runs Playwright browser acceptance tests, audits dependencies, generates an Android debug APK, and builds an unsigned iOS simulator app. Workflow artifacts are available from the Actions run. Results must be inspected before claiming mobile platform builds or browser interaction verified. No App Store or Play Store publication is configured.

Initial dependency installation reported one high-severity advisory without package detail in the deployment logs; the CI audit JSON is intended to identify it. The Vite build also warned that one minified chunk exceeds 500 kB. These are outstanding release risks. Dependency resolution should be locked after a clean reviewed install; CI currently captures the generated lockfile.

Do not put real secrets in the vault until the encryption implementation and dependency graph have been reviewed. Native signing, physical-device storage and share tests, accessibility verification, and data-recovery testing remain release gates.
