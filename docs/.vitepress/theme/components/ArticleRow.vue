<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps({
  article: { type: Object, required: true },
  compact: { type: Boolean, default: false },
})

const palettes = [
  ['#eef6ee', '#176b3a', '#f2a65a'],
  ['#fff4df', '#9a5b12', '#35a852'],
  ['#eef3ff', '#315a9c', '#f2a65a'],
  ['#fff0e8', '#a34a1d', '#2e8b57'],
  ['#f2f0e9', '#555044', '#e58b3a'],
]
const palette = computed(() => {
  const seed = [...props.article.url].reduce((sum, char) => sum + char.charCodeAt(0), 0)
  return palettes[seed % palettes.length]
})
const mark = computed(() => props.article.topic.replace(/\s/g, '').slice(0, 2))
</script>

<template>
  <a class="article-row" :class="{ compact }" :href="withBase(article.url)">
    <div class="copy">
      <div class="meta">
        <span>{{ article.topic }}</span>
        <span aria-hidden="true">·</span>
        <span>{{ article.readingMinutes }}분 읽기</span>
      </div>
      <h3>{{ article.title }}</h3>
      <p v-if="article.excerpt">{{ article.excerpt }}</p>
      <div class="byline">
        <img :src="withBase('/logo.svg')" alt="" width="22" height="22">
        <span>더넥스트웹리서치랩</span>
      </div>
    </div>
    <div
      class="thumb"
      aria-hidden="true"
      :style="{ '--thumb-bg': palette[0], '--thumb-ink': palette[1], '--thumb-accent': palette[2] }"
    >
      <span class="thumb-mark">{{ mark }}</span>
      <span class="node node-a" />
      <span class="node node-b" />
      <span class="node node-c" />
    </div>
  </a>
</template>

<style scoped>
.article-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 132px;
  gap: 28px;
  align-items: center;
  padding: 30px 0;
  border-bottom: 1px solid #e6e6e6;
  color: #242424;
  text-decoration: none;
}
.article-row:hover h3 { color: #116b35; }
.meta {
  display: flex;
  gap: 6px;
  align-items: center;
  color: #6b6b6b;
  font-size: 13px;
  font-weight: 650;
}
.meta span:first-child { color: #176b3a; }
h3 {
  margin: 8px 0 7px;
  font-size: 25px;
  line-height: 1.32;
  letter-spacing: -.035em;
  word-break: keep-all;
  transition: color .18s ease;
}
p {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  color: #6b6b6b;
  font-size: 15.5px;
  line-height: 1.62;
  word-break: keep-all;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.byline {
  display: flex;
  gap: 7px;
  align-items: center;
  margin-top: 16px;
  color: #6b6b6b;
  font-size: 13px;
  font-weight: 600;
}
.byline img { border-radius: 6px; }
.thumb {
  position: relative;
  width: 132px;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 4px;
  background:
    radial-gradient(circle at 82% 16%, color-mix(in srgb, var(--thumb-accent) 28%, transparent), transparent 34%),
    linear-gradient(145deg, var(--thumb-bg), #fffdf8);
}
.thumb::before,
.thumb::after {
  position: absolute;
  content: '';
  border: 1px solid color-mix(in srgb, var(--thumb-ink) 24%, transparent);
  border-radius: 50%;
}
.thumb::before { width: 112px; height: 112px; right: -42px; top: -38px; }
.thumb::after { width: 84px; height: 84px; left: -34px; bottom: -38px; }
.thumb-mark {
  position: absolute;
  left: 16px;
  bottom: 12px;
  color: var(--thumb-ink);
  font-family: 'Noto Serif KR', serif;
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -.08em;
}
.node {
  position: absolute;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--thumb-ink);
}
.node-a { right: 28px; top: 28px; }
.node-b { right: 58px; top: 58px; width: 6px; height: 6px; background: var(--thumb-accent); }
.node-c { right: 24px; top: 76px; width: 5px; height: 5px; opacity: .55; }
.article-row.compact { grid-template-columns: minmax(0, 1fr) 96px; gap: 20px; padding: 24px 0; }
.article-row.compact h3 { font-size: 21px; }
.article-row.compact .thumb { width: 96px; }
@media (max-width: 640px) {
  .article-row { grid-template-columns: minmax(0, 1fr) 88px; gap: 16px; padding: 24px 0; }
  h3 { font-size: 20px; line-height: 1.38; }
  p { font-size: 14px; line-height: 1.55; -webkit-line-clamp: 2; }
  .thumb { width: 88px; }
  .thumb-mark { left: 11px; bottom: 8px; font-size: 22px; }
  .byline { margin-top: 12px; }
  .article-row.compact { grid-template-columns: minmax(0, 1fr) 80px; }
  .article-row.compact .thumb { width: 80px; }
  .article-row.compact h3 { font-size: 19px; }
}
</style>
