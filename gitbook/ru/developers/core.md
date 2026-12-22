# Ядро и правки

FixError использует **[Prizrak-Core](https://github.com/legiz-ru/Prizrak-Core)** — ядро на основе mihomo с поддержкой XHTTP, постквантового обмена ключами в uTLS и REALITY. Лицензия ядра — GPL-3.0, поэтому его исходники и наши правки открыты в отдельном репозитории [remnawave-client-core](https://github.com/3APA3A-3AHO3A/remnawave-client-core). Там же выходят его сборки.

## Что лежит в remnawave-client-core

| Путь | Что это |
| --- | --- |
| `core/VERSION` | Закреплённый тег и коммит Prizrak-Core, номер нашей ревизии. |
| `patches/` | Наши правки поверх ядра, по одной на файл. |
| `scripts/build-core.sh` | Сборка ядра: скачать исходники, проверить коммит, применить правки, собрать. |
| `.github/workflows/core.yml` | CI: сборка для Linux, Windows, Android и выпуск с исходниками и `SHA256SUMS`. |

## Версии

Выпуски ядра называются `core-v<версия Prizrak-Core>-fx<ревизия>`, например `core-v1.19.34-r4-fx2`. Ревизия растёт при каждой новой правке.

## Правки

| Правка | Зачем |
| --- | --- |
| `0001-android-tun-without-package-manager` | Обычное приложение Android не может прочитать системный список пакетов. Без правки ядро не поднимает TUN. Правка пропускает этот шаг, если в конфиге нет `include-package` / `exclude-package`. |

## Собрать самому

```bash
git clone https://github.com/3APA3A-3AHO3A/remnawave-client-core
cd remnawave-client-core
./scripts/build-core.sh out   # бинарники появятся в папке out
```

Нужны git и Go 1.26+. Для сборок под Android задайте путь к NDK в `ANDROID_NDK_HOME` — без него собираются только Linux и Windows.
