---
outline: [2, 2]
---

# Response headers

The provider controls what FixError shows and how it behaves through HTTP response headers of the subscription. Every header is optional: without them the app runs with its defaults.

Set response headers in your panel. In Remnawave they are in the subscription settings, under extra response headers. They apply to all users of the panel.

## How to read this reference

- **Type and format**: what you may send. A value that does not match the format is skipped as if the header were absent.
- **Default**: what happens without the header.
- **Provider only**: the user cannot change the value in the app.
- **Lockable**: your value is the default and the user may change it. If the key on the badge is listed in [`fixerror-lock`](#fixerror-lock), only your value applies.
- **Non-ASCII text** goes in Base64 with the `base64:` prefix, because HTTP headers allow ASCII only. Remnawave encodes the title and the announcement itself.

<HeaderRef />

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
fixerror-split-mode: exclude
fixerror-split-apps: ru.sberbankmobile, ru.gosuslugi.pos
fixerror-lock: split
fixerror-hide: connections, log
```
