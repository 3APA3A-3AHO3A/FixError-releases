# Subscription request

The app fetches the subscription link with a plain `GET` and these headers:

| Header | Example | Purpose |
| --- | --- | --- |
| `User-Agent` | `mihomo/v1.19.34 FixError/0.1.0 (Android)` | Starts with `mihomo`, so standard panel rules match. `FixError/` tells the app apart. |
| `x-hwid` | `3f9a…` (32 hex characters) | A stable per-install ID for device limits. Random, created on first launch, not tied to the phone number or IMEI. |
| `x-device-os` | `Android` | Platform. |
| `x-app-version` | `0.1.0` | App version. |

## If the answer isn't mihomo

If the response doesn't look like a mihomo config (for example, base64 with `vless://` links), the app retries once with `/mihomo` appended:

```
https://sub.example.org/abc          → not mihomo
https://sub.example.org/abc/mihomo   → retry
```

Remnawave serves the mihomo template at that address regardless of response rules.

## Status codes

| Code | What the user sees |
| --- | --- |
| `200` | The subscription loads. |
| `403`, `404` and others | "Provider answered N". The connection doesn't start. |

## How often

- On connect.
- Automatically, every `profile-update-interval` hours (12 by default).
- By hand, with the refresh button.
