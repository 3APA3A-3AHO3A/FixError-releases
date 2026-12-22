# How the app works

```
┌──────────────────────────── Android ────────────────────────────┐
│  UI (Flutter)                                                    │
│    │  subscription: GET with FixError User-Agent, provider headers│
│    │  config.yaml: provider template + TUN + local control       │
│    ▼                                                             │
│  VpnService (Kotlin) ── TUN fd ──► Prizrak-Core (separate process)
│    ▲                                 │  REST API 127.0.0.1       │
│    └──── groups, latency, speed ◄────┘                           │
└──────────────────────────────────────────────────────────────────┘
```

## Principles

- **The core is a separate process.** The app doesn't link the core: it starts the built binary and talks to it over a REST API on `127.0.0.1` with a random key. The core can be updated or rolled back on its own.
- **Connections go only to the provider.** The app contacts nothing but the subscription address and what the provider's config says. The exceptions are on GitHub: app updates, geo databases and the DB-IP country database for the map (branch `geoip` of this repository, refreshed monthly).
- **The provider's template rules.** The app changes only what the platform needs.

## Android

- `FixVpnService` creates the TUN (`172.19.0.1/30`, `fdfe:dcba:9876::1/126`, MTU 9000), excludes the app itself from the VPN and hands the descriptor to the core as fd 3 (`tun.file-descriptor: 3`).
- The core ships in the APK as `libprizrak.so` in `nativeLibraryDir` and is started by a tiny native launcher (fork/exec).
- Split tunnelling uses `VpnService.Builder` (`addAllowedApplication` / `addDisallowedApplication`).
- The Quick Settings tile is a `TileService`; the notification comes from a `specialUse` foreground service.

## Talking to the core

| Request | Purpose |
| --- | --- |
| `GET /proxies` | Groups, selection, latency history. |
| `PUT /proxies/{group}` | Select a server. |
| `GET /group/{group}/delay` | Group latency test. |
| `GET /traffic` | Speed (a JSON stream, once a second). |
| `GET /connections`, `DELETE /connections/{id}` | List and close connections; also feeds the Network summary. |
| `GET /rules/match?host=` | Check a site: rule, chain and exit (remnawave-client-core patch 0002). |
| `GET /rules`, `GET /providers/rules`, `PUT /providers/rules/{name}` | Rules and rule sets, rule set update. |
| `GET /dns/query?name=` | A site's address for the map when the connection has none. |
| `PUT /configs?force=true` | Reload the config after a subscription refresh without dropping the VPN. |

## Builds

CI builds the app: checks (`flutter analyze`, `flutter test`) on every PR, per-architecture APKs from `main`. The core is downloaded from this repository's releases at a pinned version and verified by SHA-256.
