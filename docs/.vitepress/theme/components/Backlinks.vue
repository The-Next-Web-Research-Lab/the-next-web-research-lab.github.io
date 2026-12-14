<script setup>
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import data from '../garden-data.json'

const route = useRoute()
const statusLabel = { seed: '씨앗', sprout: '새싹', evergreen: '상록수' }
const current = computed(() => {
  const path = route.path.replace(/\.html$/, '')
  return data.notes.find((note) => note.url === path || note.url === `${path}/`)
})
const hasLinks = computed(() => current.value && (current.value.backlinks.length || current.value.related.length))
</script>

<template>
  <section v-if="hasLinks" class="garden-links" aria-label="연결된 노트">
    <div v-if="current.related.length">
      <h2>관련 노트</h2>
      <div class="grid">
        <a v-for="note in current.related" :key="note.url" :href="withBase(note.url)">
          <span>{{ statusLabel[note.status] || note.status }} · {{ note.category }}</span>
          <strong>{{ note.title }}</strong>
        </a>
      </div>
    </div>
    <div v-if="current.backlinks.length">
      <h2>이 노트를 참조한 글</h2>
      <div class="grid">
        <a v-for="note in current.backlinks" :key="note.url" :href="withBase(note.url)">
          <span>{{ statusLabel[note.status] || note.status }} · {{ note.category }}</span>
          <strong>{{ note.title }}</strong>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.garden-links { display: grid; gap: 28px; margin-top: 56px; padding-top: 30px; border-top: 1px solid rgba(16,35,26,.12); }
h2 { margin: 0 0 14px; font-size: 22px; letter-spacing: -.035em; color: #10231a; }
.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
a { border: 1px solid rgba(16,35,26,.1); border-radius: 16px; background: rgba(255,255,255,.72); padding: 15px; color: #10231a; text-decoration: none; transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease; }
a:hover { transform: translateY(-2px); border-color: rgba(29,154,80,.35); box-shadow: 0 12px 26px rgba(16,35,26,.09); }
span { display: block; margin-bottom: 7px; color: #1d9a50; font-size: 11px; font-weight: 900; letter-spacing: .08em; }
strong { line-height: 1.45; letter-spacing: -.02em; word-break: keep-all; }
:global(.dark) h2, :global(.dark) a { color: #f2f5ef; }
:global(.dark) a { background: rgba(255,255,255,.055); border-color: rgba(255,255,255,.12); }
@media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
</style>
