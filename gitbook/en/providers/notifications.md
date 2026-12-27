# Announcements and notifications

FixError uses no push services and none of our servers. Everything the user sees comes from your subscription response.

## Provider panel

The top of the home screen is the provider panel: logo ([`fixerror-brand-logo`](headers.md)), name, plan, traffic and expiry. Below them are the announcement and buttons.

* **Announcement.** The [`announce`](headers.md) header, or the permanent [`fixerror-description`](headers.md) text when there is none.
* **Buttons.** "Account" (`profile-web-page-url`), "Support" (`support-url`) and up to 4 custom buttons from [`fixerror-buttons`](headers.md).
* **"Subscription ends soon" window.** On the home screen `fixerror-topup-days` days (default 3) before expiry, with the end date and time and a renewal button.
* **"Traffic running out" window.** When remaining traffic drops below `fixerror-traffic-left` (default 10%), with an "Add traffic" button.

## News feed

Below the server card is a news feed: maintenance, new countries, promotions. Entries come from [`fixerror-news`](headers.md) or, when there are many, from the [`fixerror-news-url`](headers.md) address. Each entry has a date, colour and button. The user marks entries read and dismisses them; the bell at the top shows unread ones. Hide the whole feed with `fixerror-hide: news`.

## Announcement colour and button

The announcement colour comes from [`fixerror-announce-color`](headers.md), its button from [`fixerror-announce-button-text`](headers.md) and [`fixerror-announce-button-url`](headers.md).

## Broadcasts

To message everyone, change the `announce` text in your panel. The app checks the subscription in the background every 6 hours. The user gets the new text as a notification even when the app is closed. Tapping the notification opens the announcement button URL.

- The same text is never delivered twice. A text where only digits changed (such as a day count) is not treated as new.
- Text the user already saw in the open app is not delivered either.
- To remove the announcement, send an empty `announce` or drop the header.

{% hint style="warning" %}
**Delay**

The notification arrives at the next background check, within 6 hours. Android may postpone checks in battery saver mode.
{% endhint %}

## Expiry and traffic

From [`subscription-userinfo`](headers.md) the app reminds the user:

- 3 days before expiry, 1 day before (with the end date and time), and right after it ends;
- at 90% traffic used and when traffic runs out.

Each reminder arrives once. Tapping it opens [`fixerror-renew-url`](headers.md) if set.

## When there is no access

If the subscription or traffic has run out, the subscription is disabled or the device limit is reached, the app shows the reason instead of the "Connect" button, with a button that helps: renew, add traffic or open the account.

- A running VPN is not switched off, so traffic never bypasses it. The user gets a notification, and the tile and the permanent VPN notification say there is no access.
- The app learns this from [`subscription-userinfo`](headers.md) and from stub servers with the address `0.0.0.0` that the panel sends instead of real ones.
- After renewal the servers come back with the next subscription refresh, or with the "Refresh subscription" button.

## What to enable

[`fixerror-notify`](headers.md) selects the kinds: `announce`, `expiry`, `traffic` or `off`. The user can turn all notifications off in the app settings.
