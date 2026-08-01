# Getting Started — Android

Toggles-kotlin targets `minSdk` 26 and is built with Kotlin, Jetpack Compose, and coroutines.

## Installation

Toggles-kotlin is available via [JitPack](https://jitpack.io). Add the JitPack repository to your `settings.gradle.kts`:

```kotlin
dependencyResolutionManagement {
    repositories {
        maven { url = uri("https://jitpack.io") }
    }
}
```

Then add the dependency, pointing at a tagged release of the repository:

```kotlin
dependencies {
    implementation("com.github.TogglesPlatform:Toggles-kotlin:<tag>")
}
```

Replace `<tag>` with the release tag you want to depend on (see the [Toggles-kotlin releases](https://github.com/TogglesPlatform/Toggles-kotlin/releases)).

## Define a datasource

Ship a `datasource.json` file (for example as a raw resource) with your base configuration:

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

```kotlin
val datasourceFile = File(context.filesDir, "datasource.json")
val manager = ToggleManager(
    valueProviders = emptyList(),
    datasourceFile = datasourceFile
)
```

## Read values

```kotlin
val shouldEnableFeatureX = manager.value(Variable("enable_feature_x")).let { (it as Value.BoolValue).value }
```

That's the minimal setup. From here:

- Add mutable and remote providers — see [Providers](/guide/providers).
- Encrypt sensitive values — see [Secure Toggles](/guide/secure-toggles).
- Try the shipped `demo` app in the Toggles-kotlin repository — see [Demo Apps](/guide/demo-apps).
