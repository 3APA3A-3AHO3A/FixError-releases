<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { headers, groups, type Header, type L } from '../headers'

const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const t = (v: L) => (en.value ? v.en : v.ru)

const labels = computed(() =>
  en.value
    ? { type: 'Type', format: 'Format', def: 'Default', example: 'Example', yes: 'User can turn off', lockable: 'Lockable', no: 'Provider only' }
    : { type: 'Тип', format: 'Формат', def: 'По умолчанию', example: 'Пример', yes: 'Человек может выключить', lockable: 'Можно запретить менять', no: 'Задаёт только провайдер' },
)

const sections = computed(() =>
  (Object.keys(groups) as Header['group'][]).map((g) => ({
    id: g,
    title: t(groups[g]),
    items: headers.filter((h) => h.group === g),
  })),
)

// Простейшая разметка `код` внутри описаний.
const md = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
</script>

<template>
  <div class="hr">
    <section v-for="s in sections" :key="s.id">
      <h2 :id="'group-' + s.id" tabindex="-1">{{ s.title }}</h2>
      <article v-for="h in s.items" :id="h.name" :key="h.name" class="hr-card">
        <header class="hr-head">
          <a class="hr-name" :href="'#' + h.name">{{ h.name }}</a>
          <span class="hr-type">{{ t(h.type) }}</span>
          <span class="hr-user" :class="'is-' + h.user">
            {{ labels[h.user] }}<template v-if="h.lockKey">: <code>{{ h.lockKey }}</code></template>
          </span>
        </header>
        <p class="hr-purpose" v-html="md(t(h.purpose))" />
        <dl class="hr-meta">
          <dt>{{ labels.format }}</dt>
          <dd v-html="md(t(h.format))" />
          <dt>{{ labels.def }}</dt>
          <dd v-html="md(t(h.default))" />
          <dt>{{ labels.example }}</dt>
          <dd><code class="hr-example">{{ h.name }}: {{ h.example }}</code></dd>
        </dl>
      </article>
    </section>
  </div>
</template>

<style scoped>
.hr-card {
  margin: 16px 0;
  padding: 18px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  scroll-margin-top: calc(var(--vp-nav-height) + 16px);
}
.hr-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}
.hr-name {
  font-family: var(--vp-font-family-mono);
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  text-decoration: none;
}
.hr-name:hover {
  color: var(--vp-c-brand-1);
}
.hr-type {
  font-size: 12px;
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  padding: 1px 8px;
}
.hr-user {
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  border-radius: 6px;
  padding: 2px 8px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-default-soft);
}
.hr-user.is-lockable {
  color: var(--vp-c-warning-1);
  background: var(--vp-c-warning-soft);
}
.hr-user.is-yes {
  color: var(--vp-c-success-1);
  background: var(--vp-c-success-soft);
}
.hr-purpose {
  margin: 10px 0 12px;
  line-height: 1.6;
}
.hr-meta {
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 6px 16px;
  margin: 0;
  font-size: 14px;
}
.hr-meta dt {
  color: var(--vp-c-text-2);
}
.hr-meta dd {
  margin: 0;
  min-width: 0;
}
.hr-example {
  display: inline-block;
  max-width: 100%;
  overflow-x: auto;
  white-space: nowrap;
  vertical-align: top;
}
@media (max-width: 640px) {
  .hr-meta {
    grid-template-columns: 1fr;
  }
  .hr-meta dd {
    margin-bottom: 6px;
  }
  .hr-user {
    margin-left: 0;
  }
}
</style>
