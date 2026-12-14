# mihomo template

FixError shows your template as is, so the template decides how pleasant the app is.

## What the app changes

To run the core safely on a phone, the app **overrides**:

- `tun` — TUN via the Android VPN file descriptor (your `tun` settings are not used);
- `external-controller`, `secret` — core control on `127.0.0.1` only, with a random key;
- `port`, `socks-port`, `mixed-port` and similar are removed, `allow-lan: false`;
- `find-process-mode: off`, `profile.store-selected: true`.

Everything else — `proxies`, `proxy-groups`, `rules`, `rule-providers`, `dns` — stays yours.

## Groups

- Groups appear in the order of `GLOBAL`, that is, as in the template.
- `select` groups are shown. Hide a helper group with `hidden: true`.
- A group icon is the `icon` field with an SVG or PNG link.
- The first visible group is the main one: its choice shows on the home screen.

```yaml
proxy-groups:
  - name: VPN server
    type: select
    icon: https://example.org/icons/globe.svg
    proxies: [Auto, 🇩🇪 Germany, 🇳🇱 Netherlands]
  - name: Auto
    type: url-test
    hidden: true
    url: https://www.gstatic.com/generate_204
    interval: 300
    proxies: [🇩🇪 Germany, 🇳🇱 Netherlands]
```

## Server names

Start names with a flag emoji: the app shows it large on the server tile and the text separately.

## DNS

Android has no system `resolv.conf`, so `system` in DNS lists doesn't work. Use addresses or DoH:

```yaml
dns:
  enable: true
  enhanced-mode: fake-ip
  default-nameserver: [1.1.1.1, 8.8.8.8]
  nameserver: [https://1.1.1.1/dns-query, https://dns.google/dns-query]
```

Without a `dns` section the app enables `fake-ip` with Cloudflare and Google DoH.

## Rules and rule-providers

`rule-providers` download when the core starts. If they download through a proxy (`proxy: …`) and the group's first server is unreachable, it takes a while. Point downloads at a group with health checks (`url-test` or `fallback`), not at a single server.
