# Remnawave setup

FixError requests the subscription with a User-Agent like `FixError/0.1.0 (Android; build 130) mihomo/1.19.35`: the app name first, the core last. If the panel still answers with something other than mihomo YAML (for example base64), the app retries at `…/mihomo`, which every Remnawave panel serves. So usually there is nothing to set up, but a rule of your own is more reliable and saves a request.

## Check that it works

1. Open **Subscriptions → Response Rules**.
2. Make sure there is a rule matching `User-Agent` "contains `FixError/`" or "contains `mihomo`" with response type **MIHOMO**. A "starts with `mihomo`" rule (`^mihomo`) does not match FixError; the `…/mihomo` fallback is used then.
3. Test the rule with the built-in tester and this User-Agent:

```
FixError/0.1.0 (Android; build 130) mihomo/1.19.35
```

## A dedicated rule for FixError

To serve FixError its own template (for example, with phone-friendly groups), add a rule **above** the general rules (including other apps' rules that look for `mihomo`):

- Condition: `User-Agent` **contains** `FixError/`.
- Response: **MIHOMO**, the template you want.

## Device limit (HWID)

With the device limit on, each FixError install counts as one device: it sends a stable `x-hwid`. Reinstalling the app creates a new ID; the old device can be removed in the panel or the user's account.

## The `/mihomo` fallback

If the response rule didn't match and the panel returned base64, the app tries `…/mihomo` itself. There is no need to disable this in the panel.
