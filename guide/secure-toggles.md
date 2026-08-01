# Secure Toggles

Some toggle values — API keys, tokens, or other sensitive strings — shouldn't sit in plain text in your datasource. Toggles supports **secure toggles**: values encrypted with ChaCha20-Poly1305 and stored under the `secure` key.

```json
{
  "variable": "encrypted_toggle",
  "secure": "eDUxAQXW6dobqAMxhZIJLkyQKb8+36bFHc36eabacXDahMipVnGy/Q=="
}
```

If a datasource contains secure toggles, `ToggleManager` needs a matching cipher configuration to decrypt them at read time:

::: code-group

```swift [Swift]
let cipherConfiguration = CipherConfiguration(
    algorithm: .chaCha20Poly1305,
    key: "AyUcYw-qWebYF-z0nWZ4"
)

let manager = try ToggleManager(
    valueProviders: [],
    datasourceUrl: datasourceUrl,
    cipherConfiguration: cipherConfiguration
)
```

```kotlin [Kotlin]
val cipherConfiguration = CipherConfiguration(
    algorithm = CipherAlgorithm.CHA_CHA_20_POLY_1305,
    key = "AyUcYw-qWebYF-z0nWZ4"
)

val manager = ToggleManager(
    valueProviders = emptyList(),
    datasourceFile = datasourceFile,
    cipherConfiguration = cipherConfiguration
)
```

:::

The same key must be used both to produce the encrypted value and to configure the manager that decrypts it.

## Producing encrypted values

Use the [ToggleCipher](/tools/togglecipher) command-line tool to encrypt a plaintext value before putting it in your datasource, and to decrypt one back for inspection.

## Key management

- Never commit encryption keys to source control alongside the encrypted datasource.
- Treat the key the same way you'd treat any other secret — inject it at build time or fetch it from a secrets manager.
