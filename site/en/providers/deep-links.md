# Import links

An "Add to FixError" button on your subscription page opens the app and offers the subscription, with no copying.

## Format

```
fixerror://install-config?url=<URL-encoded subscription link>
```

Example:

```
fixerror://install-config?url=https%3A%2F%2Fsub.example.org%2Fabc
```

The app shows an "Add subscription?" sheet with the provider's host. If a subscription already exists, the new one replaces it after confirmation.

## Other schemes

FixError also opens the usual mihomo client links in the same format:

- `clash://install-config?url=…`
- `clashmeta://install-config?url=…`
- `flclash://install-config?url=…`
- `mihomo://install-config?url=…`

With several such clients installed, Android asks which one to use, so prefer `fixerror://` for a FixError button.

## Limits

- Only `https://` and `http://` addresses are accepted inside `url`.
- Encode the whole link (`encodeURIComponent` in JavaScript).

## Remnawave subscription page

In the subscription page settings, add FixError for Android with a button link:

```
fixerror://install-config?url={{SUBSCRIPTION_LINK}}
```

Use the subscription link variable of your subscription page version, and test the button on a phone.
