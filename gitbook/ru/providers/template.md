# Шаблон mihomo

FixError показывает пользователю ваш шаблон как есть, поэтому от шаблона зависит, насколько удобно приложение.

## Что приложение меняет

Чтобы ядро работало на телефоне безопасно, приложение **перезаписывает**:

- `tun` — TUN через дескриптор VPN Android (ваши настройки `tun` не применяются);
- `external-controller`, `secret` — управление ядром только с `127.0.0.1` со случайным ключом;
- `port`, `socks-port`, `mixed-port` и т. п. — удаляются, `allow-lan: false`;
- `find-process-mode: off`, `profile.store-selected: true`.

Всё остальное — `proxies`, `proxy-groups`, `rules`, `rule-providers`, `dns` — остаётся вашим.

## Группы

- Порядок групп в приложении — как в `GLOBAL` (то есть как в шаблоне).
- Показываются группы типа `select`. Чтобы скрыть служебную группу, добавьте `hidden: true`.
- Значок группы — поле `icon` со ссылкой на SVG или PNG.
- Первая видимая группа считается главной: её выбор показан на главном экране.

```yaml
proxy-groups:
  - name: Сервер VPN
    type: select
    icon: https://example.org/icons/globe.svg
    proxies: [Авто, 🇩🇪 Германия, 🇳🇱 Нидерланды]
  - name: Авто
    type: url-test
    hidden: true
    url: https://www.gstatic.com/generate_204
    interval: 300
    proxies: [🇩🇪 Германия, 🇳🇱 Нидерланды]
```

## Названия серверов

Начинайте название с флага-эмодзи: приложение покажет его крупно на плитке сервера, а текст — отдельно.

## DNS

На Android нет системного `resolv.conf`, поэтому `system` в списках DNS не работает. Указывайте адреса или DoH:

```yaml
dns:
  enable: true
  enhanced-mode: fake-ip
  default-nameserver: [1.1.1.1, 8.8.8.8]
  nameserver: [https://1.1.1.1/dns-query, https://dns.google/dns-query]
```

Если секции `dns` нет, приложение включит `fake-ip` и DoH Cloudflare и Google.

## Правила и rule-providers

`rule-providers` загружаются при старте ядра. Если они качаются через прокси (`proxy: …`), а первый сервер группы недоступен, загрузка займёт время. Укажите для загрузки группу с проверкой (`url-test` или `fallback`), а не конкретный сервер.
