# TogglesPlatform docs site — design

Date: 2026-08-01

## Goal

Build a VitePress documentation website in `togglesplatform.github.io` presenting the TogglesPlatform ecosystem: **Toggles** (Swift), **Toggles-kotlin** (Android), and the three auxiliary tools **ToggleGen**, **ToggleCipher**, **JustTweakMigrator**. The site is product/guide documentation (in the spirit of https://luca.tools) — not an API reference. Existing DocC (Toggles) / future KDoc (Toggles-kotlin) remain the authoritative API references and are linked out to from a Reference section.

## Stack & deployment

- VitePress (latest), default theme, source files at the repo root (`index.md`, `.vitepress/config.ts`, section folders) — standard layout for a GitHub Pages user/org site (`<org>.github.io`).
- Node scripts: `docs:dev`, `docs:build`, `docs:preview`.
- `.github/workflows/deploy.yml`: builds on push to `main` and publishes `.vitepress/dist` to GitHub Pages via `actions/deploy-pages`.
- Built-in VitePress local search (no external search service).

## Navigation

Top navbar: **Guide**, **Tools**, **Reference**, GitHub link (org: `https://github.com/TogglesPlatform`).

Home page: hero layout, tagline "Elegant feature flagging for Apple & Android", feature grid (type-safe, encrypted secure values, code generation, cross-platform, debug UI), CTAs into Guide and Tools.

### Guide

- `guide/introduction` — what feature flags are, why Toggles exists, ecosystem map of all 5 tools with one-line description + link.
- `guide/getting-started-ios` — SwiftPM install, minimal `ToggleManager` usage (from Toggles README).
- `guide/getting-started-android` — JitPack install (`com.github.TogglesPlatform:Toggles-kotlin:<tag>`, once a release is tagged), minimal `ToggleManager` usage.
- `guide/datasource-and-toggle` — Toggle/Datasource JSON model, supported value types (bool/int/number/string/secure/object).
- `guide/providers` — Local/InMemory/Persistent providers, priority order, custom providers (`ValueProvider`/`MutableValueProvider`).
- `guide/toggle-manager` — sync value access, reactive access (Combine publishers on iOS, `StateFlow`/coroutines on Android), `ToggleObservable` (SwiftUI).
- `guide/secure-toggles` — encrypting sensitive values, `CipherConfiguration`, cross-links to the ToggleCipher tool page.
- `guide/debug-ui` — `TogglesView` (iOS) / Compose toggles screen (Android): what it shows, the `group`/`description` metadata requirement, override + clear-overrides flow.
- `guide/demo-apps` — pointers to `TogglesDemo` (iOS) and `demo/` (Android) with screenshots.

Concept pages that apply to both platforms (`datasource-and-toggle`, `providers`, `toggle-manager`, `secure-toggles`) use VitePress code-group tabs (Swift / Kotlin) for code samples rather than being duplicated per platform.

### Tools

One page per auxiliary tool:

- `tools/togglegen` — purpose, install (binary release / build from source), datasource `propertyName` convention, CLI options table, generated code example (`ToggleVariables`/`ToggleAccessor`), build-phase integration tip.
- `tools/togglecipher` — purpose, `encrypt`/`decrypt` commands, ChaCha20-Poly1305, key handling/security notes.
- `tools/justtweakmigrator` — migration rationale (JustTweak → Toggles, link to justeat/JustTweak and the origin blog post), `convert-datasource --input-datasource-file-path --output-datasource-file-path` usage.

### Reference

- `reference/index` — links to: Toggles DocC (https://togglesplatform.github.io/Toggles/documentation/toggles/), Toggles-kotlin source/KDoc (or "coming soon" note — no KDoc site exists yet), and each of the 5 repos + their GitHub Releases pages.

## Content sourcing

Content is rewritten for a docs-site reader, sourced from (already reviewed, not copied verbatim):
- `Toggles/README.md`, `Toggles/Sources/Toggles.docc/Articles/{Core,Toggles,Tools,UI}.md`
- `Toggles-kotlin` source (`ToggleManager.kt` and friends — no README/AGENTS.md exists there yet)
- `ToggleGen/README.md`, `ToggleCipher/README.md`
- `JustTweakMigrator/README.md` + `Sources/Subcommands/ConvertDatasource.swift` (only source of real CLI flag names, since the README is 3 lines)

Images: reuse existing screenshots from `Toggles/Sources/Toggles.docc/Resources/` (demo app, CLI argument screenshots), copied into the new site's `public/` folder.

## Out of scope

- No full API reference rewrite — DocC/KDoc stay authoritative for API docs.
- No search service integration beyond VitePress's built-in local search.
- No versioning or i18n.
- No KDoc generation setup for Toggles-kotlin (reference page will note it's not yet published; link to source instead).
