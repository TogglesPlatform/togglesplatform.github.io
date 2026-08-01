# Providers

Providers supply toggle values. `ToggleManager` checks them in priority order until one returns a value, falling back to the local datasource if none do.

## Built-in providers

- **LocalValueProvider** — provides values from a local (secondary) datasource file.
- **InMemoryValueProvider** — provides values from a datasource kept in memory; not persisted across restarts.
- **PersistentValueProvider** — provides values from a datasource persisted on-device (`UserDefaults` on iOS, equivalent local storage on Android); values survive restarts and, on iOS, app reinstalls tied to the same Apple ID.

You can also implement a custom provider — for example one that fetches values from your backend or a third-party remote-config service.

## Priority order

::: code-group

```swift [Swift]
let mutableValueProvider = PersistentValueProvider(userDefaults: .standard)
let remoteValueProvider = SomeRemoteValueProvider(...)
let localValueProvider = try LocalValueProvider(jsonUrl: secondaryDatasourceUrl)
let valueProviders = [remoteValueProvider, localValueProvider]

let manager = try ToggleManager(
    mutableValueProvider: mutableValueProvider,
    valueProviders: valueProviders,
    datasourceUrl: datasourceUrl
)
```

```kotlin [Kotlin]
val mutableValueProvider = PersistentValueProvider(context)
val remoteValueProvider = SomeRemoteValueProvider(...)
val localValueProvider = LocalValueProvider(secondaryDatasourceFile)
val valueProviders = listOf(remoteValueProvider, localValueProvider)

val manager = ToggleManager(
    mutableValueProvider = mutableValueProvider,
    valueProviders = valueProviders,
    datasourceFile = datasourceFile
)
```

:::

If a `MutableValueProvider` is supplied, `ToggleManager` checks it first (so runtime overrides always win), then walks `valueProviders` in array order, then falls back to the local datasource.

## Custom providers

Implement `ValueProvider` to supply read-only values, or `MutableValueProvider` (which extends it) to also support overriding and clearing values — required if you want the [Debug UI](/guide/debug-ui) to allow overrides.
