# ToggleManager

`ToggleManager` is the facade your app code talks to. It owns the local datasource, the configured providers, and (optionally) a cipher configuration for secure toggles.

## Creating a manager

::: code-group

```swift [Swift]
let mutableValueProvider = PersistentValueProvider(userDefaults: .standard)
let myCustomValueProvider = try MyCustomValueProvider(url: customDatasourceUrl)
let datasourceUrl = Bundle.main.url(forResource: "DefaultDatasource", withExtension: "json")!

let manager = try ToggleManager(
    mutableValueProvider: mutableValueProvider,
    valueProviders: [myCustomValueProvider],
    datasourceUrl: datasourceUrl
)
```

```kotlin [Kotlin]
val mutableValueProvider = PersistentValueProvider(context)
val myCustomValueProvider = MyCustomValueProvider(customDatasourceFile)

val manager = ToggleManager(
    mutableValueProvider = mutableValueProvider,
    valueProviders = listOf(myCustomValueProvider),
    datasourceFile = datasourceFile
)
```

:::

## Reading values synchronously

::: code-group

```swift [Swift]
let shouldEnableFeatureX = manager.value(for: "enable_feature_x").boolValue
let welcomeText = manager.value(for: "welcome_text").stringValue
```

```kotlin [Kotlin]
val shouldEnableFeatureX = (manager.value(Variable("enable_feature_x")) as Value.BoolValue).value
```

:::

## Observing changes reactively

Toggle values can change at runtime — for example when a remote provider refreshes. Rather than polling, observe changes as they happen.

::: code-group

```swift [Swift]
private var cancellables: Set<AnyCancellable> = []

manager.publisher(for: "enable_feature_x")
    .sink { value in
        if case .bool(let boolValue) = value {
            // use `boolValue`
        }
    }
    .store(in: &cancellables)
```

```kotlin [Kotlin]
lifecycleScope.launch {
    manager.flow(Variable("enable_feature_x")).collect { value ->
        val boolValue = (value as Value.BoolValue).value
        // use `boolValue`
    }
}
```

:::

On iOS, a `ToggleObservable` wrapper is provided for SwiftUI:

```swift
// View init
self.stringObservable = ToggleObservable(manager: manager, variable: ToggleVariables.stringToggle)

// SwiftUI body
Text(stringObservable.stringValue!)
```

## Performance

`ToggleManager` is thread-safe and uses a write-through cache, so repeated reads of the same variable are cheap even against large datasources — you don't need to add your own caching layer on top.

## Where to go next

- [Providers](/guide/providers) for how values are resolved across multiple sources.
- [Secure Toggles](/guide/secure-toggles) for encrypted values.
- [Debug UI](/guide/debug-ui) for inspecting and overriding toggles at runtime.
