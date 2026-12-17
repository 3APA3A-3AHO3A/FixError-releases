# For providers

FixError is a free client for subscriptions **in mihomo format** (Clash Meta). It works with any provider on the Remnawave panel and needs nothing but a regular subscription link.

## Key points

- **The app talks only to you.** No servers of ours, no analytics, no ads. Everything the user sees comes from your subscription and its headers.
- **The format is mihomo YAML.** Groups, rules, DNS and servers are taken from your template as is. The app changes only what a phone needs (TUN, local core control).
- **The core is Prizrak-Core**, compatible with mihomo: XHTTP, REALITY, Hysteria2, TUIC, VLESS, Trojan, Shadowsocks and more.

## Checklist

1. The panel serves mihomo to User-Agents containing `FixError/` or `mihomo` (otherwise the app uses `…/mihomo` itself): [Remnawave setup](remnawave.md).
2. The response carries `subscription-userinfo`, `profile-title`, `support-url`: [headers](headers.md).
3. The template has clear group and server names with flags: [mihomo template](template.md).
4. Your subscription page has an "Add to FixError" button: [import links](deep-links.md).
5. Optional: branding, locks and notifications: [managing settings](control.md), [announcements and notifications](notifications.md).

{% hint style="success" %}
**Already support Clash Meta, FlClash or Mihomo Party?**

Then FixError most likely works as is: it requests the subscription like any mihomo client. It also understands Happ and FlClashX headers for name, logo, colour, renewal and split tunnelling; see the "Compatible header" column in the [reference](headers.md).
{% endhint %}
