# Managing settings

The provider decides what the user may change in the app. There are three levels.

1. **Default value.** A header such as `fixerror-split-mode` or `fixerror-auto-connect` sets the initial setting. The user may change it. Until they do, your value applies, and new versions of it take effect at once.
2. **Lock.** A key in [`fixerror-lock`](headers.md) pins your value. The control stays visible with a lock and a "Set by provider" note. Any earlier choice of the user stops applying.
3. **Hide.** A key in [`fixerror-hide`](headers.md) removes the section from the UI.

| What | Default from | Lock key | Hide key |
| --- | --- | --- | --- |
| Subscription URL | — | `subscription` | `subscription` |
| Several subscriptions | — | `profiles` | `profiles` |
| Server choice | `fixerror-main-group` | `servers` | `servers` |
| Split tunnelling | `fixerror-split-mode`, `fixerror-split-apps` | `split` | `split` |
| Connect on start | `fixerror-auto-connect` | `auto-connect` | — |
| Auto refresh | `profile-update-interval` | `update` | `update` |
| Latency test URL | `fixerror-ping-url` | `ping-url` | — |
| Routing mode | mihomo template (`mode`) | `mode` | — |
| DNS | mihomo template (`dns`) | `dns` | — |
| LAN access | off | `lan` | — |
| News feed | `fixerror-news`, `fixerror-news-url` | — | `news` |
| Network (summary, map, site check) | — | — | `network` |
| Advanced: connections, rules, DNS; log | — | — | `connections`, `log` |

{% hint style="success" %}
**The user can always return to your settings**

The split tunnelling screen has a "Restore provider list" button. It clears the user's choice and your value applies again. For core settings, "Provider defaults" in Settings → General does the same.
{% endhint %}

## Example: family plan

Banks go direct, the user cannot change it, extras are hidden:

```http
fixerror-split-mode: exclude
fixerror-split-apps: ru.sberbankmobile, ru.vtb24.mobilebanking.android, ru.gosuslugi.pos
fixerror-lock: split, servers
fixerror-hide: connections, log
```
