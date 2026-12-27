---
description: Every subscription response header FixError understands.
---

# Response headers

Everything FixError shows and how it behaves is set by the provider through HTTP response headers of the subscription. All headers are optional: without them the app uses its defaults. In Remnawave they are set in the subscription settings, under additional response headers.

{% hint style="info" %}
**How to use the table.** Find a header with site search (Ctrl+K) or your browser's search (Ctrl+F). A value that doesn't match the format is ignored, as if the header were missing. Send non-ASCII text as `base64:` plus UTF-8 in Base64: HTTP headers allow ASCII only.
{% endhint %}

**Compatible header** is a Happ or FlClashX header with the same meaning. If you already set it up for another client, FixError takes the value from it. Your own `fixerror-*` header always wins over a compatible one.

## Standard

| Header | Purpose | Notes | Compatible header |
| --- | --- | --- | --- |
| `profile-title` | Plan name on the provider panel and subscription name in the list. | Plain text, or `base64:` + UTF-8 in Base64 (for non-ASCII text). Default: subscription host name. | shared by clients |
| `subscription-userinfo` | Traffic left and expiry date. Also drives the "traffic running out" and "subscription ending" notifications. | `upload`, `download`, `total` in bytes; `expire` in Unix seconds. `total=0` means unlimited, `expire=0` means no expiry. Default: traffic block hidden. | shared by clients |
| `profile-update-interval` | How often the app refreshes the subscription on its own. | 1 to 168. Default: 12. The user may change it; to forbid, `fixerror-lock: update`. | shared by clients |
| `support-url` | "Support" button on the provider panel. | A `https://`, `tg://` or `mailto:` link. Default: no button. | shared by clients |
| `profile-web-page-url` | "Account" button on the provider panel. | `https://` only. Other schemes are ignored. Default: no button. | shared by clients |

## Branding

| Header | Purpose | Notes | Compatible header |
| --- | --- | --- | --- |
| `fixerror-brand-name` | Fallback service name, used only when the subscription sends no `profile-title`. The panel, subscription list and notification titles use `profile-title`, as in other clients. | Plain text, or `base64:` + UTF-8 in Base64 (for non-ASCII text). Default: `FixError`. | `flclashx-servicename` |
| `fixerror-brand-logo` | Logo on the provider panel on the home screen. | `https://` only. SVG or PNG/WebP, square, at least 128×128. Loaded from your address. Default: first letter of the name. | `flclashx-servicelogo` |
| `fixerror-brand-color` | App accent colour. The user may pick their own in Settings → Theme. | `#RRGGBB`. Default: FixError colour. | `flclashx-hex` |

## Announcements and notifications

| Header | Purpose | Notes | Compatible header |
| --- | --- | --- | --- |
| `announce` | Announcement on the provider panel. A long one can be folded to one line by a tap; a new text shows unfolded. A new text also arrives as a notification when the app is closed: this is how you send broadcasts. | Plain text, or `base64:` + UTF-8 in Base64 (for non-ASCII text). Default: no announcement. | shared by clients |
| `fixerror-description` | Permanent text on the provider panel when there is no `announce`: plan, perks, contacts. | Plain text, or `base64:` + UTF-8 in Base64 (for non-ASCII text). Default: no text. | — |
| `fixerror-announce-color` | Announcement card colour. | `info`, `success`, `warning`, `danger`. Default: `info`. | — |
| `fixerror-announce-button-text` | Button label in the announcement. Shown only together with the URL. | Plain text, or `base64:` + UTF-8 in Base64 (for non-ASCII text). Default: `More`. | — |
| `fixerror-announce-button-url` | Where the announcement button and its notification lead. | `https://` only. Other schemes are ignored. Default: no button. | — |
| `fixerror-buttons` | Up to 4 custom buttons on the provider panel: channel, chat, site, promo. | A JSON array, or `base64:` of it. Fields: `text` (up to 24 chars), `url` (`https://` or `tg://`), optional `icon`: `chat`, `telegram`, `site`, `gift`, `star`, `help`, `account`, `pay`, `card`, `news`, `radio`, `mail`, `sale`, `heart`. Default: no buttons. | — |
| `fixerror-news` | "News" feed on the home screen: several entries with date, colour and button. The user marks them read and hides them. | JSON array (or `base64:`), up to 20 entries. Fields: `title`, `text`, `date` (ISO 8601 or Unix time), `level` (`info`, `success`, `warning`, `danger`), `url` and `button` for a button, `id` so an edited entry is not treated as new. Default: no feed. | — |
| `fixerror-news-url` | Feed URL when there are too many entries for a header. The app downloads it on each subscription refresh. | `https://` only. Response: a JSON array as in `fixerror-news`, or `{"items": [...]}`, up to 64 KB. `x-hwid` is sent only if the feed is on the subscription host. Default: no feed. | — |
| `fixerror-renew-url` | Default payment address: for the "Ends soon" strip, the no-access screen, and expiry and traffic notifications. | `https://` only. Other schemes are ignored. Default: none. | `sub-expire-button-link`, `flclashx-buyplan` |
| `fixerror-topup-days` | How many days before expiry to show the "Ends soon" strip with a renewal button on the home screen (in the provider card, under the name). | Integer, 0 to 365; `0` turns the strip off. Default: `3`. No strip when neither `fixerror-topup-url` nor `fixerror-renew-url` is set. | — |
| `fixerror-topup-text` | Button label in the expiry strip and on the "Subscription ended" screen. | Plain text, or `base64:` + UTF-8 in Base64 (for non-ASCII text). Default: `Продлить подписку` ("Renew subscription"). | — |
| `fixerror-topup-url` | Where the button in the expiry strip leads. | `https://` only. Other schemes are ignored. Default: the `fixerror-renew-url` address. | — |
| `fixerror-traffic-left` | At what remaining traffic to show the "N GB left" strip with a buy button on the home screen. | Percent of the limit (`10%`; a bare `10` is also percent) or an amount (`5GB`, `500MB`). `0` turns the strip off. Default: `10%`. Works only with a traffic limit in `subscription-userinfo`. | — |
| `fixerror-traffic-text` | Button label in the traffic strip and on the "Traffic used up" screen. | Plain text, or `base64:` + UTF-8 in Base64. Default: `Добавить трафик` ("Add traffic"). | — |
| `fixerror-traffic-url` | Where the button in the traffic strip leads. | `https://` only. Default: `fixerror-topup-url`, then `fixerror-renew-url`. | — |
| `fixerror-notify` | Which background notifications to show. The app checks the subscription every 6 hours and only contacts your server. | Comma-separated: `announce`, `expiry` (3 days, 1 day, on expiry), `traffic` (90% and 100%). `off` disables all. Default: all three. The user may change it. | — |

## Behaviour

| Header | Purpose | Notes | Compatible header |
| --- | --- | --- | --- |
| `fixerror-main-group` | Template group whose choice is shown on the home screen. | Group name from `proxy-groups`. Use `base64:` for non-ASCII names. Default: first visible `select` group. | `flclashx-serverinfo` |
| `fixerror-ping-url` | URL the core uses to measure server latency. | `https://` only, answering 204 or 200. Default: `https://www.gstatic.com/generate_204`. The user may change it; to forbid, `fixerror-lock: ping-url`. | `check-url-via-proxy` |
| `fixerror-auto-connect` | Connect when the app starts. | `1`, `true`, `yes`, `on` or `0`, `false`, `no`, `off`. Default: off. The user may change it; to forbid, `fixerror-lock: auto-connect`. | `subscription-autoconnect` |
| `fixerror-split-mode` | Default split tunnelling (Android). | `all` routes everything through VPN; `exclude` sends listed apps direct; `only` tunnels listed apps only. Default: `all`. The user may change it; to forbid, `fixerror-lock: split`. | `per-app-proxy-mode` |
| `fixerror-split-apps` | Apps for `fixerror-split-mode`. | Comma-separated Android package names. Default: empty. The user may change it; to forbid, `fixerror-lock: split`. | `per-app-proxy-list`, `per-app-proxy-list-invert` |

## Control

| Header | Purpose | Notes | Compatible header |
| --- | --- | --- | --- |
| `fixerror-lock` | What the user may not change. Your value applies; the control shows a lock. | `subscription` (URL); `profiles` (add and switch subscriptions); `servers` (server choice); `split`; `auto-connect`; `update` (refresh interval); `mode` (routing mode); `dns`; `lan` (LAN access); `ping-url` (latency test URL). Default: everything editable. | — |
| `fixerror-hide` | Which parts of the UI to hide. | `servers`, `profiles`, `split`, `network`, `connections`, `log`, `subscription`, `update`, `news`. Default: everything visible. | — |

## Example set

```http
profile-title: base64:RXhhbXBsZSBWUE4=
subscription-userinfo: upload=0; download=1073741824; total=107374182400; expire=1798675200
profile-update-interval: 6
support-url: https://t.me/example_support
fixerror-brand-name: base64:RXhhbXBsZSBWUE4=
fixerror-brand-logo: https://example.org/logo.svg
fixerror-brand-color: #4F46E5
fixerror-renew-url: https://t.me/example_bot?start=renew
fixerror-topup-days: 3
fixerror-traffic-left: 10%
fixerror-buttons: [{"text":"Channel","url":"https://t.me/example_news","icon":"telegram"}]
fixerror-split-mode: exclude
fixerror-split-apps: ru.sberbankmobile, ru.gosuslugi.pos
fixerror-lock: split
fixerror-hide: connections, log
```

## Example news feed

```json
[
  {
    "id": "works-1215",
    "title": "Scheduled maintenance",
    "text": "On 15 December, 02:00–03:00, we restart servers in Germany.",
    "date": "2026-12-14T18:00:00Z",
    "level": "warning"
  },
  {
    "id": "japan",
    "title": "New servers in Japan",
    "text": "Tokyo and Osaka added.",
    "level": "success",
    "button": "Read more",
    "url": "https://example.org/news/japan"
  }
]
```
