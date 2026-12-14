# Remnawave setup

FixError requests the subscription with a User-Agent starting with `mihomo`. Most panels already have a response rule for mihomo clients, so there is nothing to set up.

## Check that it works

1. Open **Subscriptions → Response Rules**.
2. Make sure there is a rule matching `User-Agent` "starts with `mihomo`" (or the regex `^mihomo`) with response type **MIHOMO**.
3. Test the rule with the built-in tester and this User-Agent:

```
mihomo/v1.19.34 FixError/0.1.0 (Android)
```

## A dedicated rule for FixError

To serve FixError its own template (for example, with phone-friendly groups), add a rule **above** the general mihomo rule:

- Condition: `User-Agent` **contains** `FixError/`.
- Response: **MIHOMO**, the template you want.

## Device limit (HWID)

With the device limit on, each FixError install counts as one device: it sends a stable `x-hwid`. Reinstalling the app creates a new ID; the old device can be removed in the panel or the user's account.

## The `/mihomo` fallback

If the response rule didn't match and the panel returned base64, the app tries `…/mihomo` itself. There is no need to disable this in the panel.
