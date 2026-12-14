// Справочник заголовков ответа подписки для страницы «Заголовки».
// Один источник для русской и английской версии.

export type L = { ru: string; en: string }

export interface Header {
  name: string
  group: 'standard' | 'brand' | 'announce' | 'behaviour' | 'control'
  type: L
  purpose: L
  format: L
  default: L
  example: string
  /** Может ли человек изменить значение в приложении. */
  user: 'yes' | 'lockable' | 'no'
  /** Ключ для fixerror-lock, если настройку можно запретить менять. */
  lockKey?: string
}

const none: L = { ru: 'нет', en: 'none' }
const text: L = { ru: 'текст', en: 'text' }
const url: L = { ru: 'https-адрес', en: 'https URL' }
const plainOrB64: L = {
  ru: 'Обычный текст или `base64:` + UTF-8 в Base64 (для кириллицы и эмодзи).',
  en: 'Plain text, or `base64:` + UTF-8 in Base64 (for non-ASCII text).',
}
const httpsOnly: L = {
  ru: 'Только `https://`. Другие схемы игнорируются.',
  en: '`https://` only. Other schemes are ignored.',
}

export const headers: Header[] = [
  {
    name: 'profile-title',
    group: 'standard',
    type: text,
    purpose: { ru: 'Название подписки на карточке и в списке подписок.', en: 'Subscription name on the card and in the subscription list.' },
    format: plainOrB64,
    default: { ru: 'адрес сервера подписки', en: 'subscription host name' },
    example: 'base64:0JzQvtC5IFZQTg==',
    user: 'no',
  },
  {
    name: 'subscription-userinfo',
    group: 'standard',
    type: { ru: 'пары ключ=значение', en: 'key=value pairs' },
    purpose: {
      ru: 'Остаток трафика и срок подписки. По нему же приходят уведомления «трафик заканчивается» и «подписка заканчивается».',
      en: 'Traffic left and expiry date. Also drives the "traffic running out" and "subscription ending" notifications.',
    },
    format: {
      ru: '`upload`, `download`, `total` в байтах; `expire` — Unix-время в секундах. `total=0` — безлимит, `expire=0` — бессрочно.',
      en: '`upload`, `download`, `total` in bytes; `expire` in Unix seconds. `total=0` means unlimited, `expire=0` means no expiry.',
    },
    default: { ru: 'блок трафика скрыт', en: 'traffic block hidden' },
    example: 'upload=0; download=1073741824; total=107374182400; expire=1798675200',
    user: 'no',
  },
  {
    name: 'profile-update-interval',
    group: 'standard',
    type: { ru: 'целое, часы', en: 'integer, hours' },
    purpose: { ru: 'Как часто приложение само обновляет подписку.', en: 'How often the app refreshes the subscription on its own.' },
    format: { ru: 'От 1 до 168.', en: '1 to 168.' },
    default: { ru: '12', en: '12' },
    example: '6',
    user: 'lockable',
    lockKey: 'update',
  },
  {
    name: 'support-url',
    group: 'standard',
    type: url,
    purpose: { ru: 'Кнопка «Поддержка» на карточке подписки и в настройках.', en: '"Support" button on the subscription card and in settings.' },
    format: { ru: 'Ссылка `https://`, `tg://` или `mailto:`.', en: 'A `https://`, `tg://` or `mailto:` link.' },
    default: { ru: 'кнопки нет', en: 'no button' },
    example: 'https://t.me/example_support',
    user: 'no',
  },
  {
    name: 'profile-web-page-url',
    group: 'standard',
    type: url,
    purpose: { ru: 'Пункт «Личный кабинет» в настройках.', en: '"Account" item in settings.' },
    format: httpsOnly,
    default: { ru: 'пункта нет', en: 'no item' },
    example: 'https://example.org/account',
    user: 'no',
  },
  {
    name: 'fixerror-brand-name',
    group: 'brand',
    type: text,
    purpose: { ru: 'Название провайдера в шапке приложения вместо «FixError» и в заголовке уведомлений.', en: 'Provider name in the app header instead of "FixError", and in notification titles.' },
    format: plainOrB64,
    default: { ru: '`FixError`', en: '`FixError`' },
    example: 'base64:RXhhbXBsZSBWUE4=',
    user: 'no',
  },
  {
    name: 'fixerror-brand-logo',
    group: 'brand',
    type: url,
    purpose: { ru: 'Логотип провайдера в шапке приложения.', en: 'Provider logo in the app header.' },
    format: {
      ru: 'Только `https://`. SVG или PNG/WebP, квадрат, от 128×128. Загружается с вашего адреса.',
      en: '`https://` only. SVG or PNG/WebP, square, at least 128×128. Loaded from your address.',
    },
    default: { ru: 'значок FixError', en: 'FixError icon' },
    example: 'https://example.org/logo.svg',
    user: 'no',
  },
  {
    name: 'fixerror-brand-color',
    group: 'brand',
    type: { ru: 'цвет', en: 'colour' },
    purpose: { ru: 'Акцентный цвет: кнопка подключения, выбранный сервер, переключатели.', en: 'Accent colour: connect button, selected server, switches.' },
    format: { ru: '`#RRGGBB`.', en: '`#RRGGBB`.' },
    default: { ru: 'цвет FixError', en: 'FixError colour' },
    example: '#4F46E5',
    user: 'no',
  },
  {
    name: 'announce',
    group: 'announce',
    type: text,
    purpose: {
      ru: 'Объявление на главном экране. Новый текст приходит уведомлением, даже если приложение закрыто — так делаются рассылки.',
      en: 'Announcement on the home screen. A new text also arrives as a notification when the app is closed: this is how you send broadcasts.',
    },
    format: plainOrB64,
    default: { ru: 'объявления нет', en: 'no announcement' },
    example: 'base64:0KHQutC40LTQutCwIDIwJQ==',
    user: 'no',
  },
  {
    name: 'fixerror-announce-color',
    group: 'announce',
    type: { ru: 'одно из значений', en: 'one of' },
    purpose: { ru: 'Цвет карточки объявления.', en: 'Announcement card colour.' },
    format: { ru: '`info`, `success`, `warning`, `danger`.', en: '`info`, `success`, `warning`, `danger`.' },
    default: { ru: '`info`', en: '`info`' },
    example: 'warning',
    user: 'no',
  },
  {
    name: 'fixerror-announce-button-text',
    group: 'announce',
    type: text,
    purpose: { ru: 'Текст кнопки в объявлении. Кнопка видна, если задан и адрес.', en: 'Button label in the announcement. Shown only together with the URL.' },
    format: plainOrB64,
    default: { ru: '`Подробнее`', en: '`More`' },
    example: 'base64:0J/RgNC+0LTQu9C40YLRjA==',
    user: 'no',
  },
  {
    name: 'fixerror-announce-button-url',
    group: 'announce',
    type: url,
    purpose: { ru: 'Куда ведёт кнопка объявления и нажатие на уведомление о нём.', en: 'Where the announcement button and its notification lead.' },
    format: httpsOnly,
    default: { ru: 'кнопки нет', en: 'no button' },
    example: 'https://example.org/sale',
    user: 'no',
  },
  {
    name: 'fixerror-renew-url',
    group: 'announce',
    type: url,
    purpose: {
      ru: 'Кнопка «Продлить» на карточке подписки: видна за 7 дней до конца и при расходе 90% трафика. Сюда же ведут уведомления о сроке и трафике.',
      en: '"Renew" button on the subscription card, shown 7 days before expiry and at 90% traffic. Expiry and traffic notifications lead here too.',
    },
    format: httpsOnly,
    default: { ru: 'кнопки нет', en: 'no button' },
    example: 'https://t.me/example_bot?start=renew',
    user: 'no',
  },
  {
    name: 'fixerror-notify',
    group: 'announce',
    type: { ru: 'список', en: 'list' },
    purpose: {
      ru: 'Какие уведомления показывать в фоне. Приложение проверяет подписку раз в 6 часов и обращается только к вашему серверу.',
      en: 'Which background notifications to show. The app checks the subscription every 6 hours and only contacts your server.',
    },
    format: {
      ru: 'Через запятую: `announce`, `expiry` (за 3 дня, за сутки, в день окончания), `traffic` (90% и 100%). `off` — выключить все.',
      en: 'Comma-separated: `announce`, `expiry` (3 days, 1 day, on expiry), `traffic` (90% and 100%). `off` disables all.',
    },
    default: { ru: 'все три', en: 'all three' },
    example: 'expiry,traffic',
    user: 'yes',
  },
  {
    name: 'fixerror-main-group',
    group: 'behaviour',
    type: text,
    purpose: { ru: 'Группа шаблона, выбор которой показан на главном экране.', en: 'Template group whose choice is shown on the home screen.' },
    format: { ru: 'Имя группы из `proxy-groups`. Кириллица — через `base64:`.', en: 'Group name from `proxy-groups`. Use `base64:` for non-ASCII names.' },
    default: { ru: 'первая видимая группа `select`', en: 'first visible `select` group' },
    example: 'base64:0KHQtdGA0LLQtdGAIFZQTg==',
    user: 'no',
  },
  {
    name: 'fixerror-ping-url',
    group: 'behaviour',
    type: url,
    purpose: { ru: 'Адрес, по которому ядро меряет задержку серверов.', en: 'URL the core uses to measure server latency.' },
    format: { ru: 'Только `https://`, ответ 204 или 200.', en: '`https://` only, answering 204 or 200.' },
    default: { ru: '`https://www.gstatic.com/generate_204`', en: '`https://www.gstatic.com/generate_204`' },
    example: 'https://cp.cloudflare.com/generate_204',
    user: 'no',
  },
  {
    name: 'fixerror-auto-connect',
    group: 'behaviour',
    type: { ru: 'да/нет', en: 'boolean' },
    purpose: { ru: 'Подключаться при запуске приложения.', en: 'Connect when the app starts.' },
    format: { ru: '`1`, `true`, `yes`, `on` или `0`, `false`, `no`, `off`.', en: '`1`, `true`, `yes`, `on` or `0`, `false`, `no`, `off`.' },
    default: { ru: 'нет', en: 'off' },
    example: '1',
    user: 'lockable',
    lockKey: 'auto-connect',
  },
  {
    name: 'fixerror-split-mode',
    group: 'behaviour',
    type: { ru: 'одно из значений', en: 'one of' },
    purpose: { ru: 'Раздельное туннелирование по умолчанию (Android).', en: 'Default split tunnelling (Android).' },
    format: {
      ru: '`all` — всё через VPN; `exclude` — приложения из списка напрямую; `only` — через VPN только приложения из списка.',
      en: '`all` routes everything through VPN; `exclude` sends listed apps direct; `only` tunnels listed apps only.',
    },
    default: { ru: '`all`', en: '`all`' },
    example: 'exclude',
    user: 'lockable',
    lockKey: 'split',
  },
  {
    name: 'fixerror-split-apps',
    group: 'behaviour',
    type: { ru: 'список', en: 'list' },
    purpose: { ru: 'Приложения для `fixerror-split-mode`.', en: 'Apps for `fixerror-split-mode`.' },
    format: { ru: 'Имена пакетов Android через запятую.', en: 'Comma-separated Android package names.' },
    default: { ru: 'пусто', en: 'empty' },
    example: 'ru.sberbankmobile, ru.gosuslugi.pos',
    user: 'lockable',
    lockKey: 'split',
  },
  {
    name: 'fixerror-lock',
    group: 'control',
    type: { ru: 'список', en: 'list' },
    purpose: {
      ru: 'Что человек не может менять. Значение провайдера применяется, переключатель виден с замком.',
      en: 'What the user may not change. Your value applies; the control shows a lock.',
    },
    format: {
      ru: '`subscription` — ссылка; `profiles` — добавлять и переключать подписки; `servers` — выбор сервера; `split` — раздельное туннелирование; `auto-connect`; `update` — интервал обновления.',
      en: '`subscription` (URL); `profiles` (add and switch subscriptions); `servers` (server choice); `split`; `auto-connect`; `update` (refresh interval).',
    },
    default: { ru: 'всё можно менять', en: 'everything editable' },
    example: 'split, update',
    user: 'no',
  },
  {
    name: 'fixerror-hide',
    group: 'control',
    type: { ru: 'список', en: 'list' },
    purpose: { ru: 'Какие разделы интерфейса скрыть.', en: 'Which parts of the UI to hide.' },
    format: {
      ru: '`servers`, `profiles`, `split`, `connections`, `log`, `subscription`, `update`.',
      en: '`servers`, `profiles`, `split`, `connections`, `log`, `subscription`, `update`.',
    },
    default: { ru: 'всё видно', en: 'everything visible' },
    example: 'connections, log',
    user: 'no',
  },
]

export const groups: Record<Header['group'], L> = {
  standard: { ru: 'Стандартные', en: 'Standard' },
  brand: { ru: 'Оформление', en: 'Branding' },
  announce: { ru: 'Объявления и уведомления', en: 'Announcements and notifications' },
  behaviour: { ru: 'Поведение', en: 'Behaviour' },
  control: { ru: 'Управление', en: 'Control' },
}
