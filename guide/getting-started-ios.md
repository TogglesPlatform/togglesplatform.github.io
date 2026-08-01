# Getting Started — iOS

Toggles is distributed as a Swift Package, requiring iOS 15+, macOS 12+, watchOS 7+, or tvOS 15+.

## Installation

Add Toggles as a dependency in `Package.swift`:

```swift
dependencies: [
    .package(url: "https://github.com/TogglesPlatform/Toggles.git", from: "1.0.0")
]
```

Or add it via Xcode: **File → Add Package Dependencies…** and enter `https://github.com/TogglesPlatform/Toggles.git`.

## Define a datasource

Create a `DefaultDatasource.json` file and add it to your app target's resources:

```json
{
  "toggles": [
    {
      "variable": "enable_feature_x",
      "bool": true
    },
    {
      "variable": "retry_count",
      "int": 3
    },
    {
      "variable": "welcome_text",
      "string": "Greetings!"
    }
  ]
}
```

## Create a manager

```swift
let datasourceUrl = Bundle.main.url(forResource: "DefaultDatasource", withExtension: "json")!
let manager = try ToggleManager(valueProviders: [], datasourceUrl: datasourceUrl)
```

## Read values

```swift
let shouldEnableFeatureX = manager.value(for: "enable_feature_x").boolValue
let welcomeText = manager.value(for: "welcome_text").stringValue
```

That's the minimal setup. From here:

- Add mutable and remote providers — see [Providers](/guide/providers).
- Generate type-safe accessors instead of string lookups — see [ToggleGen](/tools/togglegen).
- Encrypt sensitive values — see [Secure Toggles](/guide/secure-toggles).
- Try the shipped `TogglesDemo` app — see [Demo Apps](/guide/demo-apps).
