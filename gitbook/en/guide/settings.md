# Settings

The **Settings** tab is grouped into sections. An item with a lock was pinned by your provider and can't be changed.

## Subscription and connection

* **Subscriptions**: the list of subscriptions; add, rename and remove.
* **Connect on launch**: turn VPN on as soon as the app opens.
* **Split tunnel**: which apps bypass VPN, see [Split tunnelling](split-tunnel.md).
* **Auto-refresh**: how often to refresh the subscription.
* **Provider notifications**: announcements, expiry and traffic reminders.

## General

| Setting | What it does |
| --- | --- |
| **Mode** | "By rules" works as your provider intended; "All through VPN" sends all traffic through the server; "Direct" keeps VPN on but bypasses the servers. |
| **DNS** | Which DNS servers to use: the provider's, Cloudflare, Google or Quad9. |
| **Domain sniffer** | Detects the site from traffic so domain rules match more precisely. |
| **TUN stack** | Desktop only: gVisor (default), System or Mixed. Change it only if something doesn't work. Android always uses gVisor. |
| **IPv6** | Route IPv6 traffic through VPN. |
| **LAN access** | Other devices on your network can use the phone as a proxy (port 7890). |
| **Test URL and timeout** | What and how long to measure server latency with. |
| **External IP** | Show the exit country, city and IP. The lookup goes through VPN to the ipwho.is service. |

**Provider defaults** returns core settings to your provider's values; **Reset all** returns everything to the initial state.

## Theme

Light, dark or system; for dark, Graphite or pure black for OLED screens. Pick your own accent colour or use the provider's. Animations can be turned off here too.

## Resources

Domain and address databases (GeoSite, GeoIP, ASN) that your provider's rules use. They refresh on their own at the chosen interval; by hand while VPN is on.

## Tools

* **Connections**: what is open now, by which rule and through which server. You can close a connection.
* **DNS queries**: which domains were looked up and where they went.
* **Log**: core messages. The copy button copies the log so you can send it to support. It contains no passwords or keys.
