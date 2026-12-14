# Управление настройками

Провайдер решает, что человек может менять в приложении, а что нет. Для этого есть три уровня.

1. **Значение по умолчанию.** Заголовок вроде `fixerror-split-mode` или `fixerror-auto-connect` задаёт начальную настройку. Человек может её изменить. Пока он ничего не менял, действует значение провайдера, и его новые версии сразу применяются.
2. **Запрет менять.** Ключ в [`fixerror-lock`](/providers/headers#fixerror-lock) закрепляет значение провайдера. Переключатель остаётся виден, но с замком и подписью «Задал провайдер». Выбор человека, сделанный раньше, перестаёт действовать.
3. **Скрыть раздел.** Ключ в [`fixerror-hide`](/providers/headers#fixerror-hide) убирает раздел из интерфейса целиком.

| Что | Значение по умолчанию | Запретить менять | Скрыть |
| --- | --- | --- | --- |
| Ссылка подписки | — | `subscription` | `subscription` |
| Несколько подписок | — | `profiles` | `profiles` |
| Выбор сервера | `fixerror-main-group` | `servers` | `servers` |
| Раздельное туннелирование | `fixerror-split-mode`, `fixerror-split-apps` | `split` | `split` |
| Подключаться при запуске | `fixerror-auto-connect` | `auto-connect` | — |
| Автообновление | `profile-update-interval` | `update` | `update` |
| Соединения, журнал | — | — | `connections`, `log` |

::: tip Человек всегда может вернуться к вашим настройкам
В разделе раздельного туннелирования есть кнопка «Вернуть настройки провайдера». Она удаляет выбор человека, и снова действует ваше значение.
:::

## Пример: семейный тариф

Банки — напрямую, менять нельзя, лишнее скрыто:

```http
fixerror-split-mode: exclude
fixerror-split-apps: ru.sberbankmobile, ru.vtb24.mobilebanking.android, ru.gosuslugi.pos
fixerror-lock: split, servers
fixerror-hide: connections, log
```
