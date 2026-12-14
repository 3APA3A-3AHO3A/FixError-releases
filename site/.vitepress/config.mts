import { defineConfig } from 'vitepress'

const repo = 'https://github.com/3APA3A-3AHO3A/FixError-releases'

const ruSidebar = [
  {
    text: 'Пользователям',
    items: [
      { text: 'Установка', link: '/guide/install' },
      { text: 'Первое подключение', link: '/guide/connect' },
      { text: 'Серверы и группы', link: '/guide/servers' },
      { text: 'Раздельное туннелирование', link: '/guide/split-tunnel' },
      { text: 'Плитка и уведомление', link: '/guide/quick-tile' },
      { text: 'Если не работает', link: '/guide/troubleshooting' },
    ],
  },
  {
    text: 'Провайдерам',
    items: [
      { text: 'Обзор', link: '/providers/' },
      { text: 'Запрос подписки', link: '/providers/request' },
      { text: 'Заголовки ответа', link: '/providers/headers' },
      { text: 'Управление настройками', link: '/providers/control' },
      { text: 'Объявления и уведомления', link: '/providers/notifications' },
      { text: 'Настройка Remnawave', link: '/providers/remnawave' },
      { text: 'Шаблон mihomo', link: '/providers/template' },
      { text: 'Ссылки для импорта', link: '/providers/deep-links' },
    ],
  },
  {
    text: 'Разработчикам',
    items: [
      { text: 'Устройство приложения', link: '/developers/architecture' },
      { text: 'Ядро и правки', link: '/developers/core' },
    ],
  },
]

const enSidebar = [
  {
    text: 'For users',
    items: [
      { text: 'Install', link: '/en/guide/install' },
      { text: 'First connection', link: '/en/guide/connect' },
      { text: 'Servers and groups', link: '/en/guide/servers' },
      { text: 'Split tunnelling', link: '/en/guide/split-tunnel' },
      { text: 'Tile and notification', link: '/en/guide/quick-tile' },
      { text: 'Troubleshooting', link: '/en/guide/troubleshooting' },
    ],
  },
  {
    text: 'For providers',
    items: [
      { text: 'Overview', link: '/en/providers/' },
      { text: 'Subscription request', link: '/en/providers/request' },
      { text: 'Response headers', link: '/en/providers/headers' },
      { text: 'Managing settings', link: '/en/providers/control' },
      { text: 'Announcements and notifications', link: '/en/providers/notifications' },
      { text: 'Remnawave setup', link: '/en/providers/remnawave' },
      { text: 'mihomo template', link: '/en/providers/template' },
      { text: 'Import links', link: '/en/providers/deep-links' },
    ],
  },
  {
    text: 'For developers',
    items: [
      { text: 'How the app works', link: '/en/developers/architecture' },
      { text: 'Core and patches', link: '/en/developers/core' },
    ],
  },
]

export default defineConfig({
  title: 'FixError',
  base: process.env.DOCS_BASE || '/FixError-releases/',
  cleanUrls: true,
  lastUpdated: true,
  appearance: 'dark',
  head: [['link', { rel: 'icon', href: `${process.env.DOCS_BASE || '/FixError-releases/'}logo.svg` }]],
  themeConfig: {
    logo: '/logo.svg',
    socialLinks: [{ icon: 'github', link: repo }],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Поиск', buttonAriaLabel: 'Поиск' },
              modal: {
                noResultsText: 'Ничего не найдено',
                resetButtonTitle: 'Сбросить',
                footer: { selectText: 'выбрать', navigateText: 'перейти', closeText: 'закрыть' },
              },
            },
          },
        },
      },
    },
  },
  locales: {
    root: {
      label: 'Русский',
      lang: 'ru',
      description: 'VPN-клиент для подписок любого провайдера на Remnawave',
      themeConfig: {
        nav: [
          { text: 'Пользователям', link: '/guide/install' },
          { text: 'Провайдерам', link: '/providers/' },
          { text: 'Разработчикам', link: '/developers/architecture' },
          { text: 'Скачать', link: `${repo}/releases` },
        ],
        sidebar: ruSidebar,
        outline: { label: 'На странице', level: [2, 3] },
        docFooter: { prev: 'Назад', next: 'Дальше' },
        lastUpdated: { text: 'Обновлено' },
        darkModeSwitchLabel: 'Тема',
        sidebarMenuLabel: 'Меню',
        returnToTopLabel: 'Наверх',
        langMenuLabel: 'Язык',
        editLink: { pattern: `${repo}/edit/main/site/:path`, text: 'Предложить правку' },
        footer: { message: 'Приложение подключается только к вашему провайдеру.' },
      },
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      description: 'VPN client for subscriptions from any Remnawave provider',
      themeConfig: {
        nav: [
          { text: 'Users', link: '/en/guide/install' },
          { text: 'Providers', link: '/en/providers/' },
          { text: 'Developers', link: '/en/developers/architecture' },
          { text: 'Download', link: `${repo}/releases` },
        ],
        sidebar: enSidebar,
        editLink: { pattern: `${repo}/edit/main/site/:path`, text: 'Suggest an edit' },
        footer: { message: 'The app talks only to your provider.' },
      },
    },
  },
})
