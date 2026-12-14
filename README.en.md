<p align="center">
  <img src="docs/banner.en.svg" alt="FixError · releases — app builds and the open Prizrak-Core core" width="100%">
</p>

<p align="center">
  <a href="https://github.com/3APA3A-3AHO3A/FixError-releases/releases"><img alt="release" src="https://img.shields.io/github/v/release/3APA3A-3AHO3A/FixError-releases?label=core&color=1f6feb"></a>
  <a href="https://github.com/3APA3A-3AHO3A/FixError-releases/actions/workflows/core.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/3APA3A-3AHO3A/FixError-releases/core.yml?branch=main&label=CI"></a>
  <img alt="platforms" src="https://img.shields.io/badge/platforms-Android%20%C2%B7%20Windows%20%C2%B7%20Linux-3fb950">
  <a href="https://github.com/legiz-ru/Prizrak-Core"><img alt="upstream" src="https://img.shields.io/badge/upstream-Prizrak--Core-8957e5"></a>
  <a href="LICENSE"><img alt="license" src="https://img.shields.io/badge/license-GPL--3.0-blue"></a>
</p>

<p align="center">
  <a href="https://github.com/3APA3A-3AHO3A/FixError-releases/releases">⬇️ Releases</a> &nbsp;·&nbsp; <a href="#whats-here">📦 What's here</a> &nbsp;·&nbsp; <a href="#verification">🔐 Verification</a> &nbsp;·&nbsp; <a href="https://github.com/3APA3A-3AHO3A/FixError-APP">📱 App</a> &nbsp;·&nbsp; <a href="README.md">🇷🇺 Русский</a>
</p>

The open part of the **[FixError](https://github.com/3APA3A-3AHO3A/FixError-APP)** VPN client: the core it runs on, its source and ready builds.

> [!TIP]
> **Looking for the app?** The Android test build is on the [FixError](https://github.com/3APA3A-3AHO3A/FixError-APP/releases/tag/android-test) page. This repo holds the core, for those curious about what's inside.

## What's here

| | |
|---|---|
| 🧩 **Core** | [Prizrak-Core](https://github.com/legiz-ru/Prizrak-Core), a mihomo fork, pinned by tag and commit |
| 🛠️ **Our patches** | `patches/` folder: Android TUN without reading the system package list |
| 📦 **Builds** | Android (arm64, armv7, x86_64), Windows (x64, arm64), Linux (x64) in `core-…` releases |
| 📜 **Source** | full source archive in every release, exactly what the binaries are built from |

The core is a separate program: the app runs it as a separate process and does not embed it.

## Verification

Every release is built right here in GitHub Actions from an open script and ships `SHA256SUMS`. The build stops if the core author's tag points to a different commit.

## Thanks

The core is the work of [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) and [Prizrak-Core](https://github.com/legiz-ru/Prizrak-Core) authors. Fixes useful to everyone go back to them.

## License

[GPL-3.0](LICENSE) for the core, patches and build scripts. The FixError app is a separate closed program.

<details>
<summary><b>Build it yourself</b></summary>

```bash
scripts/build-core.sh dist    # git, Go 1.26+, NDK for Android
```

</details>
