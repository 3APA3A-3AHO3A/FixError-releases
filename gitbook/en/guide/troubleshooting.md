# Troubleshooting

## Check these first

1. **Is the subscription active?** The home screen shows the days and traffic left. When there is no access, the reason replaces the "Connect" button. After renewing, tap "Refresh subscription".
2. **Is a live server selected?** Open Servers, tap ⚡ and pick a server with green latency.
3. **Is the subscription fresh?** Tap Settings → Refresh now.

## Common cases

### Sites don't open while the VPN is on
- Check server latency. If every server shows "—", your network may block the connection: try another network (Wi-Fi ↔ mobile data).
- Turn off other VPNs, and Android's "Private DNS" if it points to a third-party server.

### "No mihomo servers in the subscription"
Your provider doesn't serve the subscription in mihomo format. Let them know; the [provider pages](../providers/README.md) explain the setup.

### "Provider answered 403" or "404"
The link is outdated or the subscription is disabled. Get a new link from your provider.

### The connection drops right away
Open **Settings → Advanced → Core log**, tap the copy button and send the log to your provider's support. The log contains no passwords or keys.

## Log and connections

- **Log**: recent core messages: connection errors, rule downloads.
- **Connections**: what is open right now, by which rule and through which server.
- **Check a site** in **Settings → Network**: whether a site goes through the VPN or direct, and why.
