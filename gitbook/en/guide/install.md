# Install

FixError is currently available for **Android 7.0 and newer**. Windows, macOS and Linux versions are in the works.

## Which file to download

Open the [latest release](https://github.com/3APA3A-3AHO3A/FixError-releases/releases/latest) (test build: [android-test](https://github.com/3APA3A-3AHO3A/FixError-releases/releases/tag/android-test)). The easiest choice is the universal APK, which fits any phone. Per-architecture files are about three times smaller:

| File | Devices |
| --- | --- |
| `FixError.apk` (`FixError-test.apk` for test builds) | Any phone. If unsure, take this one. |
| `FixError-…-arm64.apk` | Almost every phone from the last 7–8 years. |
| `FixError-…-armv7.apk` | Older and budget phones, if arm64 won't install. |
| `FixError-…-x86_64.apk` | Emulators and rare Intel tablets. |

{% hint style="success" %}
**How to check the architecture**

Apps like "CPU-Z" or "Device Info" show it as "Instruction set" or "ABI". `arm64-v8a` means arm64.
{% endhint %}

## Installing the APK

1. Download the file in your phone's browser.
2. Open it from the notification or from Downloads.
3. If Android asks, allow installs from this source (the browser or file manager).
4. Tap "Install".

## Updating

The app checks for a new version on its own: at launch, once a day, and with "About → Check for updates". When there is one, an "Update available" card with an "Install" button appears on the home screen, and in "About" the check button turns into "Install update". The downloaded file is deleted right after the install or if you cancel it.

1. Tap "Install". FixError downloads the APK for your phone and checks its checksum against the release.
2. The first time, Android asks you to allow installs from FixError. Turn it on and tap "Install" again.
3. Confirm the install in the Android dialog. Settings and subscriptions are kept, and a "FixError updated" notification opens the app.

Regular builds get only stable releases, test builds get test releases. The app learns about versions from the GitHub releases page: it only requests the `update.json` file, with no subscription data.

{% hint style="info" %}
**Google Play Protect dialog**

On phones with Google Play, installing or updating may show "App scan recommended — Play Protect hasn't seen this app before". Tap "Scan app": Google checks the APK in a few seconds and the install continues. FixError is not from Google Play, so this dialog is normal for the first installs of a new version.
{% endhint %}

## If it won't install

- **"App not installed"** usually means FixError is already installed with a different signing key (for example, one installed from another source). Uninstall the old version and install again.
- **Incomplete download** — the file is noticeably smaller than on the release page. Download it again.
- **Low storage** — installing needs about twice the APK size.
- **Wrong architecture** — try `armv7`.
