# Servers and groups

The **Servers** tab shows the groups from your provider's subscription, in the same order and with the same names.

## Groups

Each group is a separate choice. For example:

* **VPN server**: which server carries all traffic.
* **Auto**: the app picks the fastest available server itself.
* Groups for specific services (YouTube, AI, games), if your provider made them.

Tap a group to expand it. Servers are shown as tiles, two per row; the selected one has a check mark. Under the group name you see the server in use now. If another group is selected, such as Auto, the app shows the server that group picked.

## Latency

* ⚡ on a group tests all its servers.
* ⚡ at the top tests all groups at once.
* "In order" / "By latency" changes the sort order.

Signal bars: green is fast, yellow is slow, red is very slow. "—" means the server didn't answer.

{% hint style="info" %}
**Why latency differs from other apps**

FixError measures a full HTTPS request through the server, not an ICMP ping. That's closer to what you feel in a browser. The test URL and timeout are in Settings → General.
{% endhint %}

## Your choice is kept

The selected server survives app restarts and subscription refreshes.
