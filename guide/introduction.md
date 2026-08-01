# Introduction

Feature flags (also called feature toggles) let an app support different code paths and roll features out independently of a release. Remote configuration of feature flags is what lets you change app behavior — enabling or disabling a feature, adjusting a value — without shipping a new build. Feature flags are also the foundation of A/B testing and experimentation.

**Toggles** is the core feature-flagging library at the center of this ecosystem, available natively for both Apple platforms (Swift) and Android (Kotlin). Around it sit three focused command-line tools that support specific workflows.

## The ecosystem

| Tool | Platform | Purpose |
|------|----------|---------|
| [Toggles](https://github.com/TogglesPlatform/Toggles) | Swift (iOS, macOS, watchOS, tvOS) | The core feature-flagging library: datasource model, providers, `ToggleManager`, debug UI. |
| [Toggles-kotlin](https://github.com/TogglesPlatform/Toggles-kotlin) | Kotlin (Android) | The same feature-flagging model, implemented natively for Android with a Jetpack Compose debug UI. |
| [ToggleGen](https://github.com/TogglesPlatform/ToggleGen) | Swift CLI | Generates type-safe Swift accessors and a variables enum from your toggle datasource. |
| [ToggleCipher](https://github.com/TogglesPlatform/ToggleCipher) | Swift CLI | Encrypts and decrypts secure toggle values with ChaCha20-Poly1305. |
| [JustTweakMigrator](https://github.com/TogglesPlatform/JustTweakMigrator) | Swift CLI | Converts a [JustTweak](https://github.com/justeat/JustTweak) datasource into a Toggles datasource. |

## Where to go next

- New to Toggles? Start with [Getting Started — iOS](/guide/getting-started-ios) or [Getting Started — Android](/guide/getting-started-android).
- Want to understand the model in depth? Read through [Core Concepts](/guide/datasource-and-toggle).
- Looking for a specific CLI tool? Jump to the [Tools](/tools/togglegen) section.
- Need the full API surface? See [Reference](/reference/).
