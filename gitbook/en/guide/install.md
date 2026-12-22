# Install

FixError is available for **Android 7.0 and newer** and **Windows 10/11 (x64)**, for Windows as a test build for now. macOS and Linux versions are in the works.

## Android

### Which file to download

Open the [latest release](https://github.com/3APA3A-3AHO3A/remnawave-client-releases/releases/latest) (test build: [android-test](https://github.com/3APA3A-3AHO3A/remnawave-client-releases/releases/tag/android-test)). The easiest choice is the universal APK, which fits any phone. Per-architecture files are about three times smaller:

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

### Installing the APK

1. Download the file in your phone's browser.
2. Open it from the notification or from Downloads.
3. If Android asks, allow installs from this source (the browser or file manager).
4. Tap "Install".

### Updating

The app checks for a new version on its own: at launch, once a day, and with "About → Check for updates". When there is one, an "Update available" card with an "Install" button appears on the home screen, and in "About" the check button turns into "Install update". The downloaded file is deleted right after the install or if you cancel it.

1. Tap "Install". FixError downloads the APK for your phone and checks its checksum against the release.
2. The first time, Android asks you to allow installs from FixError. Turn it on and tap "Install" again.
3. Confirm the install in the Android dialog. Settings and subscriptions are kept, and a "FixError updated" notification opens the app.

Regular builds get only stable releases, test builds get test releases. The app learns about versions from the GitHub releases page: it only requests the `update.json` file, with no subscription data.

{% hint style="info" %}
**Google Play Protect dialog**

On phones with Google Play, installing or updating may show "App scan recommended — Play Protect hasn't seen this app before". Tap "Scan app": Google checks the APK in a few seconds and the install continues. FixError is not from Google Play, so this dialog is normal for the first installs of a new version.
{% endhint %}

### If it won't install

- **"App not installed"** usually means FixError is already installed with a different signing key (for example, one installed from another source). Uninstall the old version and install again.
- **Incomplete download** — the file is noticeably smaller than on the release page. Download it again.
- **Low storage** — installing needs about twice the APK size.
- **Wrong architecture** — try `armv7`.

## Windows

The test build is in the [windows-test](https://github.com/3APA3A-3AHO3A/remnawave-client-releases/releases/tag/windows-test) release:

| File | What it is |
| --- | --- |
| `FixError-test-Setup.exe` | Installer: puts FixError into Program Files, adds a Start menu shortcut and opens `fixerror://` links. |
| `FixError-test-portable.zip` | No install: unpack anywhere and run `fixerror.exe`. Doesn't update itself. |

1. Run the installer. The file is not signed, so Windows SmartScreen shows "Windows protected your PC": click "More info" → "Run anyway".
2. Confirm the administrator prompt. It is needed to create the VPN network adapter and route all of the PC's traffic through it.
3. Paste your subscription link and click "Connect".

**How it works on a PC**

- **Connection method** (Settings → Connection): "Whole computer (TUN)" sends every program through the VPN; "System proxy" covers only browsers and programs that follow the Windows proxy settings.
- **Tray:** the close button hides the window to the tray and the VPN keeps running. The icon is in colour when the VPN is on and grey when it's off. Right-click for "Connect/Disconnect" and "Exit".
- **Start with Windows:** the app starts straight into the tray, with no administrator prompt.
- **Updates:** as on Android — at launch, once a day and with the button in "About". "Install" downloads the installer, checks its checksum, installs the new version silently and restarts the app. Settings and subscriptions are kept.
- **Uninstall:** "Settings → Apps → FixError → Uninstall". FixError's autostart and system proxy are removed with the app.

{% hint style="info" %}
**clash:// and mihomo:// links**

The installer offers to open these in FixError too. The box is unchecked by default so it doesn't take the links away from another client you already have.
{% endhint %}
