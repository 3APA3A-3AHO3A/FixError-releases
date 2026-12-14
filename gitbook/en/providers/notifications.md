# Announcements and notifications

FixError uses no push services and none of our servers. Everything the user sees comes from your subscription response.

## Provider panel

The top of the home screen is the provider panel: logo ([`fixerror-brand-logo`](headers.md)), name, plan, traffic and expiry. Below them are the announcement and buttons.

* **Announcement.** The [`announce`](headers.md) header, or the permanent [`fixerror-description`](headers.md) text when there is none.
* **Buttons.** "Account" (`profile-web-page-url`), "Support" (`support-url`), "Renew" (`fixerror-renew-url`, 7 days before expiry) and up to 4 custom buttons from [`fixerror-buttons`](headers.md).
* **Top up.** With [`fixerror-topup-days`](headers.md) set, a prominent top-up button comes first that many days before expiry. Label and address: [`fixerror-topup-text`](headers.md) and [`fixerror-topup-url`](headers.md).

## News feed

Below the server card is a news feed: maintenance, new countries, promotions. Entries come from [`fixerror-news`](headers.md) or, when there are many, from the [`fixerror-news-url`](headers.md) address. Each entry has a date, colour and button. The user marks entries read and dismisses them; the bell at the top shows unread ones. Hide the whole feed with `fixerror-hide: news`.

## Announcement colour and button

The announcement colour comes from [`fixerror-announce-color`](headers.md), its button from [`fixerror-announce-button-text`](headers.md) and [`fixerror-announce-button-url`](headers.md).

## Broadcasts

To message everyone, change the `announce` text in your panel. The app checks the subscription in the background every 6 hours. The user gets the new text as a notification even when the app is closed. Tapping the notification opens the announcement button URL.

- The same text is never delivered twice.
- Text the user already saw in the open app is not delivered either.
- To remove the announcement, send an empty `announce` or drop the header.

{% hint style="warning" %}
**Delay**

The notification arrives at the next background check, within 6 hours. Android may postpone checks in battery saver mode.
{% endhint %}

## Expiry and traffic

From [`subscription-userinfo`](headers.md) the app reminds the user:

- 3 days before expiry, 1 day before, and on the day it ends;
- at 90% traffic used and when traffic runs out.

Each reminder arrives once. Tapping it opens [`fixerror-renew-url`](headers.md) if set. The provider panel also shows a "Renew" button.

## What to enable

[`fixerror-notify`](headers.md) selects the kinds: `announce`, `expiry`, `traffic` or `off`. The user can turn all notifications off in the app settings.
