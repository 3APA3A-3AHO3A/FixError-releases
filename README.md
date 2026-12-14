<p align="center">
  <img src="docs/banner.svg" alt="FixError · релизы — сборки приложения и открытое ядро Prizrak-Core" width="100%">
</p>

<p align="center">
  <a href="https://github.com/3APA3A-3AHO3A/FixError-releases/releases"><img alt="release" src="https://img.shields.io/github/v/release/3APA3A-3AHO3A/FixError-releases?label=core&color=1f6feb"></a>
  <a href="https://github.com/3APA3A-3AHO3A/FixError-releases/actions/workflows/core.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/3APA3A-3AHO3A/FixError-releases/core.yml?branch=main&label=CI"></a>
  <img alt="platforms" src="https://img.shields.io/badge/platforms-Android%20%C2%B7%20Windows%20%C2%B7%20Linux-3fb950">
  <a href="https://github.com/legiz-ru/Prizrak-Core"><img alt="upstream" src="https://img.shields.io/badge/upstream-Prizrak--Core-8957e5"></a>
  <a href="LICENSE"><img alt="license" src="https://img.shields.io/badge/license-GPL--3.0-blue"></a>
</p>

<p align="center">
  <a href="https://github.com/3APA3A-3AHO3A/FixError-releases/releases">⬇️ Релизы</a> &nbsp;·&nbsp; <a href="#что-здесь">📦 Что здесь</a> &nbsp;·&nbsp; <a href="#проверка">🔐 Проверка</a> &nbsp;·&nbsp; <a href="https://github.com/3APA3A-3AHO3A/FixError-APP">📱 Приложение</a> &nbsp;·&nbsp; <a href="README.en.md">🇬🇧 English</a>
</p>

Открытая часть VPN-клиента **[FixError](https://github.com/3APA3A-3AHO3A/FixError-APP)**: ядро, на котором он работает, его исходники и готовые сборки.

> [!TIP]
> **Нужно само приложение?** Тестовая сборка для Android лежит на странице [FixError](https://github.com/3APA3A-3AHO3A/FixError-APP/releases/tag/android-test). Здесь — ядро для тех, кому интересно, что внутри.

## Что здесь

| | |
|---|---|
| 🧩 **Ядро** | [Prizrak-Core](https://github.com/legiz-ru/Prizrak-Core), форк mihomo, закреплён по тегу и коммиту |
| 🛠️ **Наши правки** | папка `patches/`: TUN на Android без чтения системного списка пакетов |
| 📦 **Сборки** | Android (arm64, armv7, x86_64), Windows (x64, arm64), Linux (x64) в релизах `core-…` |
| 📜 **Исходники** | полный архив исходников в каждом релизе, ровно то, из чего собраны файлы |

Ядро — отдельная программа: приложение запускает его отдельным процессом, не встраивая в себя.

## Проверка

Каждый релиз собирается здесь же, в GitHub Actions, из открытого скрипта, и содержит `SHA256SUMS`. Сборка останавливается, если тег автора ядра указывает на другой коммит.

## Благодарности

Ядро — работа авторов [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) и [Prizrak-Core](https://github.com/legiz-ru/Prizrak-Core). Исправления, полезные всем, отправляем им.

## Лицензия

[GPL-3.0](LICENSE) для ядра, правок и скриптов сборки. Приложение FixError — отдельная закрытая программа.

<details>
<summary><b>Собрать самому</b></summary>

```bash
scripts/build-core.sh dist    # git, Go 1.26+, для Android — NDK
```

</details>
