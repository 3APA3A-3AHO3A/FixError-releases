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

### Network

A summary since the VPN was turned on:

* **Received and sent**, the number of connections and sites.
* **Map**: which countries host the sites you opened. Tap a country to see its sites. The app downloads the country database (DB-IP Lite, about 3.5 MB) from GitHub the first time you open the map and refreshes it once a month. IP Geolocation by [DB-IP](https://db-ip.com).
* **Through VPN and direct**: how much traffic went through the VPN server and how much went direct by your provider's rules.
* **Where traffic goes**: sites by volume, each with the server it goes through.
* **Check a site**: type an address and the app shows whether it goes through the VPN or direct, and by which rule. Works while VPN is on.

The summary is counted on the phone only and is never sent anywhere. While VPN is on it updates every 10 seconds, every second while the page is open.

### Advanced

* **Connections**: what is open now, by which rule and through which server. You can close a connection.
* **IPs and domains**: every site of the session with its addresses, search and list copy.
* **Rules**: how much traffic each rule sent and where; rule sets with their update date and an update button.
* **DNS queries**: which domains were looked up and where they went.
* **Core log**: core messages. The copy button copies the log so you can send it to support. It contains no passwords or keys.
