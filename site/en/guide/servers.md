# Servers and groups

The **Servers** tab shows the groups from your provider's subscription, in the same order and with the same names.

## Groups

Each group is a separate choice. For example:

- **VPN server** — which server to use for all traffic.
- **Auto** — the app picks the fastest available server itself.
- Groups for particular services (Telegram, YouTube, games), if your provider made them.

Tap a group's header to expand or collapse it. Under the group name you see the current choice; if it points to another group (such as Auto), the app shows which server that group picked.

## Latency

- ⚡ on a group tests all of its servers.
- ⚡ at the top tests every group at once.

Colours: green is under 200 ms, yellow under 500 ms, red is slower. "—" means the server didn't answer.

::: info Why latency differs from other apps
FixError measures a full HTTPS request through the server, not an ICMP ping. That is closer to what you feel in a browser.
:::

## Your choice is remembered

The selected server survives app restarts and subscription refreshes.
