---
layout: home

hero:
  name: Toggles Platform
  text: Elegant feature flagging for Apple & Android
  tagline: Type-safe, encrypted, and fast feature flags — with code generation and a built-in debug UI.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/introduction
    - theme: alt
      text: View Tools
      link: /tools/togglegen
    - theme: alt
      text: GitHub
      link: https://github.com/TogglesPlatform

features:
  - title: Type-safe by design
    details: Generate strongly-typed accessors for your toggles with ToggleGen — no more stringly-typed lookups or optional-unwrapping at call sites.
  - title: Cross-platform
    details: A shared design implemented natively for Apple platforms (Swift) and Android (Kotlin), so the same feature-flagging model works across your whole stack.
  - title: Secure values
    details: Sensitive toggle values — API keys, tokens — can be stored encrypted with ChaCha20-Poly1305 and decrypted only at read time.
  - title: Built-in debug UI
    details: A ready-made view lists every toggle, shows which provider is serving each value, and lets you override values at runtime for debug builds.
  - title: Reactive updates
    details: Observe toggle changes as they happen via Combine publishers on iOS or Kotlin Flows on Android, so remote configuration updates reach your UI immediately.
  - title: Migration-friendly
    details: Already using JustTweak? JustTweakMigrator converts your existing datasource so you can move to Toggles without hand-editing configuration.
---
