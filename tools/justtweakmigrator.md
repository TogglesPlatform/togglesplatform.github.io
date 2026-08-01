# JustTweakMigrator

[JustTweak](https://github.com/justeat/JustTweak) is an open-source feature-flagging component developed at Just Eat Takeaway, described in [this blog post](https://albertodebortoli.com/2019/11/26/a-smart-feature-flagging-system-for-ios/). Toggles' design is inspired by JustTweak, bringing a fresh, more optimised implementation of the same ideas.

**JustTweakMigrator** helps you move from JustTweak to Toggles by converting an existing JustTweak datasource into the Toggles datasource format.

![JustTweakMigrator command-line arguments](/images/justtweakmigrator-arguments.png)

## Installation

```bash
git clone https://github.com/TogglesPlatform/JustTweakMigrator.git
cd JustTweakMigrator
swift build -c release --arch arm64 --arch x86_64
```

`arm64` targets Apple Silicon, `x86_64` targets Intel Macs.

## Usage

```bash
JustTweakMigrator convert-datasource \
  --input-datasource-file-path ./TweaksDatasource.json \
  --output-datasource-file-path ./ToggleDatasource.json
```

The tool prints every tweak found in the input datasource, converts it, and prints the resulting Toggles datasource before writing it to `--output-datasource-file-path`:

```
*** Converting Tweaks Datasource ***
enable_feature_x: true
retry_count: 3

*** Generated Toggles Datasource ***
enable_feature_x: true
retry_count: 3
```

## Options

| Option | Description | Required |
|--------|-------------|----------|
| `--input-datasource-file-path` | Path to the existing JustTweak datasource | Yes |
| `--output-datasource-file-path` | Path to write the converted Toggles datasource | Yes |

## After migrating

Once you have a converted datasource, follow [Getting Started — iOS](/guide/getting-started-ios) to load it with `ToggleManager`, and consider running [ToggleGen](/tools/togglegen) against it to generate type-safe accessors.
