# Announcements and notifications

FixError uses no push services and none of our servers. Everything the user sees comes from your subscription response.

## Home screen announcement

The [`announce`](/en/providers/headers#announce) header is shown as a card on the home screen. Its colour comes from [`fixerror-announce-color`](/en/providers/headers#fixerror-announce-color), its button from [`fixerror-announce-button-text`](/en/providers/headers#fixerror-announce-button-text) and [`fixerror-announce-button-url`](/en/providers/headers#fixerror-announce-button-url).

## Broadcasts

To message everyone, change the `announce` text in your panel. The app checks the subscription in the background every 6 hours. The user gets the new text as a notification even when the app is closed. Tapping the notification opens the announcement button URL.

- The same text is never delivered twice.
- Text the user already saw in the open app is not delivered either.
- To remove the announcement, send an empty `announce` or drop the header.

::: warning Delay
The notification arrives at the next background check, within 6 hours. Android may postpone checks in battery saver mode.
:::

## Expiry and traffic

From [`subscription-userinfo`](/en/providers/headers#subscription-userinfo) the app reminds the user:

- 3 days before expiry, 1 day before, and on the day it ends;
- at 90% traffic used and when traffic runs out.

Each reminder arrives once. Tapping it opens [`fixerror-renew-url`](/en/providers/headers#fixerror-renew-url) if set. The subscription card also shows a "Renew" button.

## What to enable

[`fixerror-notify`](/en/providers/headers#fixerror-notify) selects the kinds: `announce`, `expiry`, `traffic` or `off`. The user can turn all notifications off in the app settings.
