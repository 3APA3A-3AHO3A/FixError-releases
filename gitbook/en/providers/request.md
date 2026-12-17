# Subscription request

The app fetches the subscription link with a plain `GET`, over `https://` only (a response over 16 MB is rejected), and these headers:

| Header | Example | Purpose |
| --- | --- | --- |
| `User-Agent` | `FixError/0.1.0 (Android; build 130) mihomo/1.19.35` | App name first, so panels and admin tools show it. The core comes last: rules that look for `mihomo` anywhere still match. If the panel returns something other than mihomo YAML, the app requests `…/mihomo`. |
| `x-hwid` | `3f9a…` (32 hex characters) | A stable device ID for device limits: a salted SHA-256 hash of ANDROID_ID, so it survives reinstalls. ANDROID_ID itself, the phone number and IMEI are never sent. |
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
