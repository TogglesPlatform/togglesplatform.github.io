# Debug UI

Both platforms ship a ready-made view for inspecting and overriding toggles at runtime, intended for debug builds.

- On iOS: `TogglesView` (SwiftUI).
- On Android: a Compose toggles screen (`TogglesScreen` and friends).

![Toggles view in the demo app](/images/demo-app-ipad.png)

For each toggle, the view shows:

- basic information (variable, type)
- the value returned by the getter
- the value received by the publisher/flow
- the value each configured provider holds

It's possible to override a value from the UI, and to clear all overrides afterwards.

## Requirements

To show meaningful content, each toggle in the datasource needs `group` and `description` metadata:

```json
{
  "toggles": [
    {
      "variable": "enable_feature",
      "bool": true,
      "metadata": {
        "group": "Feature toggles",
        "description": "Enable feature"
      }
    },
    {
      "variable": "retry_count",
      "int": 42,
      "metadata": {
        "group": "Feature toggles",
        "description": "Number of retries"
      }
    }
  ]
}
```

To allow overriding values from the UI, supply a `MutableValueProvider` (for example `PersistentValueProvider`) to your `ToggleManager` instance — see [Providers](/guide/providers).

See it in action in the [demo apps](/guide/demo-apps).
