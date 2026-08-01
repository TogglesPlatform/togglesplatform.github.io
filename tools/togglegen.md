# ToggleGen

Toggle values are accessed via `ToggleManager`, but hand-writing getters for every toggle is repetitive and error-prone — a typo in a variable name only shows up at runtime. **ToggleGen** generates strongly-typed Swift accessors from your datasource, so every toggle is available as a typed, non-optional property.

![ToggleGen command-line arguments](/images/togglegen-arguments.png)

## Installation

Download a pre-built binary from [GitHub Releases](https://github.com/TogglesPlatform/ToggleGen/releases):

```bash
curl -L https://github.com/TogglesPlatform/ToggleGen/releases/download/VERSION/ToggleGen -o /usr/local/bin/ToggleGen
chmod +x /usr/local/bin/ToggleGen
```

Or build from source:

```bash
git clone https://github.com/TogglesPlatform/ToggleGen.git
cd ToggleGen
swift build -c release
```

## Usage

```bash
ToggleGen \
  --datasource-path ./Demo/DemoDatasource.json \
  --variables-template-path ./Templates/Variables.stencil \
  --accessor-template-path ./Templates/Accessor.stencil \
  --variables-enum-name "ToggleVariables" \
  --accessor-class-name "ToggleAccessor" \
  --variables-output-path ./GeneratedCode \
  --accessor-output-path ./GeneratedCode
```

### Options

| Option | Description | Required |
|--------|-------------|----------|
| `--datasource-path` | Path to the JSON datasource file | Yes |
| `--variables-template-path` | Path to the variables Stencil template | Yes |
| `--accessor-template-path` | Path to the accessor Stencil template | Yes |
| `--variables-enum-name` | Name for the generated variables enum | Yes |
| `--accessor-class-name` | Name for the generated accessor class | Yes |
| `--variables-output-path` | Output directory for the variables file | Yes |
| `--accessor-output-path` | Output directory for the accessor file | Yes |
| `--variables-access-control` | Access level for the variables enum (`open`/`public`/`package`/`internal`) | No |
| `--accessor-access-control` | Access level for the accessor class (`open`/`public`/`package`/`internal`) | No |

Toggles support all the value types described in [Datasource & Toggle](/guide/datasource-and-toggle) — boolean, integer, number, string, secure, and object.

## Generated code

Two files are produced:

- a **variables** file, with a static constant per toggle
- an **accessor** file, with a typed property per toggle, backed by a `ToggleManager`

```swift
// ToggleVariables.swift
public enum ToggleVariables {
    public static let enableNewFeature = "enable_new_feature"
    public static let welcomeMessage = "welcome_message"
}
```

```swift
// ToggleAccessor.swift
public class ToggleAccessor {
    private(set) var manager: ToggleManager

    public init(manager: ToggleManager) {
        self.manager = manager
    }
}

extension ToggleAccessor {
    public var enableNewFeature: Bool {
        get { manager.value(for: ToggleVariables.enableNewFeature).boolValue! }
    }

    public var welcomeMessage: String {
        get { manager.value(for: ToggleVariables.welcomeMessage).stringValue! }
    }
}
```

Use it like this:

```swift
let accessor = ToggleAccessor(manager: manager)
let shouldEnableFeatureX = accessor.enableNewFeature
```

A toggle's generated property name is inferred from its `variable`, unless a `propertyName` is set in its metadata — see [Datasource & Toggle](/guide/datasource-and-toggle).

## Integrating into a build

It's recommended to run ToggleGen as an Xcode build phase, so accessors regenerate automatically whenever the datasource changes. Files are only rewritten if their content actually changed, so this won't cause spurious rebuilds or Git churn.

Keeping the variables file separate from the accessor file is useful when other targets need the variable names but not the full `Toggles` dependency — for example, UI test targets that pass variable names to the app process via `ProcessInfo`.
