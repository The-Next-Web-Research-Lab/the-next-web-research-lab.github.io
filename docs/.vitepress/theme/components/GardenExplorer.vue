<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import GardenGraph from './GardenGraph.vue'
import data from '../garden-data.json'

const query = ref('')
const category = ref('전체')
const status = ref('전체')
const categories = ['전체', ...new Set(data.notes.map((note) => note.category))]
const statuses = [
  { value: '전체', label: '전체' },
  { value: 'seed', label: '씨앗' },
  { value: 'sprout', label: '새싹' },
  { value: 'evergreen', label: '상록수' },
]
const statusLabel = { seed: '씨앗', sprout: '새싹', evergreen: '상록수' }
const filtered = computed(() => data.notes.filter((note) => {
  const text = `${note.title} ${note.category} ${note.tags.join(' ')}`.toLowerCase()
  return (!query.value || text.includes(query.value.toLowerCase()))
    && (category.value === '전체' || note.category === category.value)
    && (status.value === '전체' || note.status === status.value)
}).slice(0, 120))
</script>

<template>
  <main class="explorer">
    <header>
      <span class="eyebrow">● DIGITAL GARDEN</span>
      <h1>생각이 자라는 정원</h1>
      <p>날짜순 목록이 아니라 주제와 연결로 탐색하는 연구 아카이브입니다. 짧은 메모부터 오래 다듬은 글까지, 상태와 함께 살펴보세요.</p>
    </header>
    <section class="map-card">
      <div class="label">LIVING GARDEN MAP</div>
      <GardenGraph />
    </section>
    <section class="controls" aria-label="노트 필터">
      <input v-model="query" type="search" placeholder="노트 검색" aria-label="노트 검색">
      <div class="filters">
        <button v-for="item in categories" :key="item" type="button" :class="{ active: category === item }" @click="category = item">{{ item }}</button>
      </div>
      <div class="filters">
        <button v-for="item in statuses" :key="item.value" type="button" :class="{ active: status === item.value }" @click="status = item.value">{{ item.label }}</button>
      </div>
    </section>
    <p class="count">{{ filtered.length }}개의 노트</p>
    <section class="notes">
      <a v-for="note in filtered" :key="note.url" class="note" :href="withBase(note.url)">
        <span class="status" :class="note.status">{{ statusLabel[note.status] || note.status }}</span>
        <strong>{{ note.title }}</strong>
        <span>{{ note.category }}<template v-if="note.backlinks.length"> · 백링크 {{ note.backlinks.length }}</template></span>
      </a>
    </section>
  </main>
</template>

<style scoped>
.explorer { width: min(1080px, calc(100% - 40px)); margin: 0 auto; padding: 42px 0 72px; }
.eyebrow { display: inline-flex; padding: 7px 11px; border: 1px solid #cdeeda; border-radius: 999px; background: #e9f7ec; color: #147a3d; font-size: 11px; font-weight: 900; letter-spacing: .16em; }
h1 { margin: 18px 0 14px; font-size: clamp(40px, 7vw, 68px); line-height: 1; letter-spacing: -.055em; color: #10231a; }
header p { max-width: 640px; color: #5b6a60; font-size: 16px; line-height: 1.7; word-break: keep-all; }
.map-card { margin-top: 28px; border: 1px solid rgba(16,35,26,.1); border-radius: 26px; background: rgba(255,255,255,.78); padding: 20px; box-shadow: 0 18px 42px rgba(16,35,26,.08); }
.label { margin-bottom: 12px; color: #1d9a50; font-size: 11px; font-weight: 950; letter-spacing: .16em; }
.controls { display: grid; gap: 12px; margin-top: 28px; }
input { width: 100%; border: 1px solid #ddd6c4; border-radius: 999px; background: #fff; padding: 14px 18px; color: #10231a; font: inherit; outline: none; }
input:focus { border-color: #1d9a50; box-shadow: 0 0 0 4px rgba(53,199,89,.16); }
.filters { display: flex; flex-wrap: wrap; gap: 8px; }
button { border: 1px solid #ddd6c4; border-radius: 999px; background: rgba(255,255,255,.72); padding: 8px 12px; color: #46564d; font: inherit; font-size: 13px; font-weight: 850; cursor: pointer; }
button.active { border-color: #10231a; background: #10231a; color: #fff; }
.count { color: #7a7568; font-size: 13px; font-weight: 800; }
.notes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.note { min-height: 138px; border: 1px solid rgba(16,35,26,.1); border-radius: 20px; background: rgba(255,255,255,.74); padding: 18px; color: #10231a; text-decoration: none; transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease; }
.note:hover { transform: translateY(-3px); border-color: rgba(29,154,80,.35); box-shadow: 0 16px 34px rgba(16,35,26,.1); }
.note strong { display: block; margin: 12px 0 10px; line-height: 1.4; letter-spacing: -.025em; word-break: keep-all; }
.note span:last-child { color: #7a7568; font-size: 13px; }
.status { font-size: 12px; font-weight: 950; color: #1d9a50; }
.status.seed { color: #b88600; } .status.sprout { color: #f0732f; }
:global(.dark) h1, :global(.dark) .note { color: #f2f5ef; }
:global(.dark) header p { color: #b9c4bb; }
:global(.dark) .map-card, :global(.dark) .note, :global(.dark) input, :global(.dark) button { background: rgba(255,255,255,.055); border-color: rgba(255,255,255,.12); color: #f2f5ef; }
@media (max-width: 860px) { .notes { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .explorer { width: calc(100% - 28px); } .notes { grid-template-columns: 1fr; } }
</style>
