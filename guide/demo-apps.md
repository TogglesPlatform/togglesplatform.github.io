# Demo Apps

Each platform ships a demo app that showcases the full feature set of Toggles.

## iOS — TogglesDemo

`TogglesDemo` is a standalone Xcode app project inside the [Toggles](https://github.com/TogglesPlatform/Toggles) repository, at `TogglesDemo/`. It consumes the Toggles package and demonstrates providers, the debug UI, code generation, and secure toggles together in one app.

Build it locally:

```bash
cd TogglesDemo
xcodebuild build -scheme TogglesDemo -destination "platform=iOS Simulator,OS=18.4,name=iPhone 16 Pro"
```

## Android — demo

The [Toggles-kotlin](https://github.com/TogglesPlatform/Toggles-kotlin) repository includes a `demo` Gradle module demonstrating the same concepts using Jetpack Compose.

Run it from Android Studio by selecting the `demo` run configuration, or from the command line:

```bash
./gradlew :demo:installDebug
```

## Where to go next

- [Getting Started — iOS](/guide/getting-started-ios)
- [Getting Started — Android](/guide/getting-started-android)
- [Debug UI](/guide/debug-ui)
