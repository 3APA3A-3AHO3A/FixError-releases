import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import HeaderRef from './components/HeaderRef.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HeaderRef', HeaderRef)
  },
} satisfies Theme
