# ToggleCipher

**ToggleCipher** is a command-line tool for encrypting and decrypting the values used by [secure toggles](/guide/secure-toggles). It's built on Apple's CryptoKit and uses ChaCha20-Poly1305, an authenticated encryption algorithm that protects both confidentiality and integrity.

## Installation

Download a pre-built binary from [GitHub Releases](https://github.com/TogglesPlatform/ToggleCipher/releases):

```bash
curl -L https://github.com/TogglesPlatform/ToggleCipher/releases/download/VERSION/ToggleCipher -o /usr/local/bin/ToggleCipher
chmod +x /usr/local/bin/ToggleCipher
```

Or build from source:

```bash
git clone https://github.com/TogglesPlatform/ToggleCipher.git
cd ToggleCipher
swift build -c release
```

## Encrypting a value

![ToggleCipher encrypt arguments](/images/togglecipher-encrypt-arguments.png)

```bash
ToggleCipher encrypt --algorithm chaChaPoly --key "mySecretKey123" --value "Hello, World"
```

```
Plaintext value: "Hello, World"
Encrypted value: "9bnthawCQI+H5gRFM+4i7ng491R7ZnQ4Iqd5nCuKZ/hAYf6AzDV/5w=="
```

Put the resulting string under the `secure` key in your datasource.

## Decrypting a value

![ToggleCipher decrypt arguments](/images/togglecipher-decrypt-arguments.png)

```bash
ToggleCipher decrypt --algorithm chaChaPoly --key "mySecretKey123" --value "9bnthawCQI+H5gRFM+4i7ng491R7ZnQ4Iqd5nCuKZ/hAYf6AzDV/5w=="
```

```
Encrypted value: "9bnthawCQI+H5gRFM+4i7ng491R7ZnQ4Iqd5nCuKZ/hAYf6AzDV/5w=="
Decrypted value: "Hello, World"
```

## Options

| Option | Description | Required |
|--------|-------------|----------|
| `--algorithm` | Encryption algorithm to use (currently only `chaChaPoly`) | Yes |
| `--key` | Secret key used for encryption/decryption | Yes |
| `--value` | Data to encrypt or decrypt | Yes |

## Security notes

- Keys are passed through SHA-256 hashing before use, giving a consistent key length regardless of the input string's length.
- The same key used to encrypt a value must be provided to `ToggleManager` (via `CipherConfiguration`, see [Secure Toggles](/guide/secure-toggles)) to decrypt it at read time.
- Never hard-code encryption keys in your application or commit them to source control.
