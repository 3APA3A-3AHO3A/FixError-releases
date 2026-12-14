# Response headers

FixError reads the standard subscription headers and shows them on the home screen. All of them are optional.

| Header | Example | Where it shows |
| --- | --- | --- |
| `profile-title` | `base64:TXkgVlBO` | Subscription name on the card. |
| `subscription-userinfo` | `upload=0; download=1073741824; total=107374182400; expire=1798675200` | Remaining traffic, bar and expiry. `total=0` is unlimited, `expire=0` never expires. |
| `support-url` | `https://t.me/example_support` | Support button on the card and in Settings. |
| `announce` | `base64:…` | The Announcement card on the home screen. |
| `profile-update-interval` | `6` | Auto-refresh interval in hours (1–168). |
| `profile-web-page-url` | `https://example.org/account` | "Account" item in Settings. |

## Non-ASCII text and emoji

HTTP headers are ASCII, so encode other text in Base64 with the `base64:` prefix:

```
profile-title: base64:TXkgVlBO
```

Remnawave does this itself for the subscription title and announcement.

## Expiry highlighting

With 7 days or less left the expiry turns yellow, with 3 days red. Put renewal reminders in `announce`.
