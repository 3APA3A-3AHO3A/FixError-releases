# Core and patches

FixError uses **[Prizrak-Core](https://github.com/legiz-ru/Prizrak-Core)**, a mihomo-based core with XHTTP, post-quantum key exchange in uTLS and REALITY. The core is GPL-3.0, so its source and our patches are public in a separate repository, [remnawave-client-core](https://github.com/3APA3A-3AHO3A/remnawave-client-core). Its builds are released there too.

## Repository layout

| Path | What it is |
| --- | --- |
| `core/VERSION` | Pinned Prizrak-Core tag and commit, our revision number. |
| `patches/` | Our patches on top of the core, one per file. |
| `scripts/build-core.sh` | Build: fetch the source, check the commit, apply patches, compile. |
| `.github/workflows/core.yml` | CI: Linux, Windows and Android builds and a release with source and `SHA256SUMS`. |

## Versions

Core releases are named `core-v<Prizrak-Core version>-fx<revision>`, for example `core-v1.19.34-r4-fx2`. The revision grows with each new patch.

## Patches

| Patch | Why |
| --- | --- |
| `0001-android-tun-without-package-manager` | A regular Android app can't read the system package list, so without this patch the core can't bring up TUN. The patch skips that step when the config has no `include-package` / `exclude-package`. |

## Build it yourself

```bash
git clone https://github.com/3APA3A-3AHO3A/remnawave-client-core
cd remnawave-client-core
./scripts/build-core.sh out   # binaries land in ./out
```

You need git and Go 1.26+. For Android builds set `ANDROID_NDK_HOME` to your NDK; without it only Linux and Windows are built.
