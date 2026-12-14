# Managing settings

The provider decides what the user may change in the app. There are three levels.

1. **Default value.** A header such as `fixerror-split-mode` or `fixerror-auto-connect` sets the initial setting. The user may change it. Until they do, your value applies, and new versions of it take effect at once.
2. **Lock.** A key in [`fixerror-lock`](/en/providers/headers#fixerror-lock) pins your value. The control stays visible with a lock and a "Set by provider" note. Any earlier choice of the user stops applying.
3. **Hide.** A key in [`fixerror-hide`](/en/providers/headers#fixerror-hide) removes the section from the UI.

| What | Default from | Lock key | Hide key |
| --- | --- | --- | --- |
| Subscription URL | — | `subscription` | `subscription` |
| Several subscriptions | — | `profiles` | `profiles` |
| Server choice | `fixerror-main-group` | `servers` | `servers` |
| Split tunnelling | `fixerror-split-mode`, `fixerror-split-apps` | `split` | `split` |
| Connect on start | `fixerror-auto-connect` | `auto-connect` | — |
| Auto refresh | `profile-update-interval` | `update` | `update` |
| Connections, log | — | — | `connections`, `log` |

::: tip The user can always return to your settings
The split tunnelling screen has a "Restore provider settings" button. It clears the user's choice and your value applies again.
:::

## Example: family plan

Banks go direct, the user cannot change it, extras are hidden:

```http
fixerror-split-mode: exclude
fixerror-split-apps: ru.sberbankmobile, ru.vtb24.mobilebanking.android, ru.gosuslugi.pos
fixerror-lock: split, servers
fixerror-hide: connections, log
```
