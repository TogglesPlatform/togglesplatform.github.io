# Datasource & Toggle

A **Toggle** represents a single feature flag. It has a `variable` name and a typed value. Supported value types are:

| JSON key | Type | Notes |
|----------|------|-------|
| `bool` | Boolean | |
| `int` | Integer | |
| `number` | Decimal | Floating-point values |
| `string` | Text | |
| `secure` | Encrypted string | See [Secure Toggles](/guide/secure-toggles) |
| `object` | Nested object | Complex structured values |

A **Datasource** is a collection of toggles. The local datasource holds your app's base configuration and is mandatory — every value provider is checked against it, and it's the fallback if no other provider has a value.

::: code-group

```json [Datasource.json]
{
  "toggles": [
    {
      "variable": "boolean_toggle",
      "bool": true
    },
    {
      "variable": "integer_toggle",
      "int": 42
    },
    {
      "variable": "string_toggle",
      "string": "Hello World"
    }
  ]
}
```

:::

## Metadata

Toggles can carry `group` and `description` metadata. This is optional for basic use, but required if you want a toggle to show up correctly in the [Debug UI](/guide/debug-ui):

```json
{
  "variable": "enable_feature",
  "bool": true,
  "metadata": {
    "group": "Feature toggles",
    "description": "Enable feature"
  }
}
```

## Custom property names

By default, a generated accessor's property name is inferred from the `variable`. You can override it with `propertyName` — see [ToggleGen](/tools/togglegen) for how this is used during code generation:

```json
{
  "variable": "welcome_text",
  "string": "Greetings!",
  "propertyName": "customWelcomeText"
}
```

## Reading a value

Once a datasource is loaded into a `ToggleManager` (see [ToggleManager](/guide/toggle-manager)), you read a toggle's value by its variable name:

::: code-group

```swift [Swift]
let shouldEnableFeatureX = manager.value(for: "enable_feature_x").boolValue
let welcomeText = manager.value(for: "welcome_text").stringValue
```

```kotlin [Kotlin]
val shouldEnableFeatureX = (manager.value(Variable("enable_feature_x")) as Value.BoolValue).value
val welcomeText = (manager.value(Variable("welcome_text")) as Value.StringValue).value
```

:::
