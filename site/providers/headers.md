---
outline: [2, 2]
---

# Заголовки ответа

Всё, что FixError показывает и как он себя ведёт, провайдер задаёт заголовками HTTP-ответа подписки. Все заголовки необязательны: без них приложение работает с настройками по умолчанию.

Заголовки ответа задаются в панели. В Remnawave — в настройках подписки, раздел дополнительных заголовков ответа. Они общие для всех пользователей панели.

## Как читать справочник

- **Тип и формат** — что можно передать. Значение, которое не подходит под формат, приложение пропускает, как будто заголовка нет.
- **По умолчанию** — что будет, если заголовка нет.
- **Задаёт только провайдер** — человек не может изменить значение в приложении.
- **Можно запретить менять** — значение провайдера служит настройкой по умолчанию, человек может его изменить. Если ключ из метки указан в [`fixerror-lock`](#fixerror-lock), остаётся только значение провайдера.
- **Текст на русском** передавайте в Base64 с префиксом `base64:` — HTTP-заголовки допускают только ASCII. Remnawave кодирует название и объявление сам.

<HeaderRef />

## Пример набора

```http
profile-title: base64:RXhhbXBsZSBWUE4=
subscription-userinfo: upload=0; download=1073741824; total=107374182400; expire=1798675200
profile-update-interval: 6
support-url: https://t.me/example_support
fixerror-brand-name: base64:RXhhbXBsZSBWUE4=
fixerror-brand-logo: https://example.org/logo.svg
fixerror-brand-color: #4F46E5
fixerror-renew-url: https://t.me/example_bot?start=renew
fixerror-split-mode: exclude
fixerror-split-apps: ru.sberbankmobile, ru.gosuslugi.pos
fixerror-lock: split
fixerror-hide: connections, log
```
