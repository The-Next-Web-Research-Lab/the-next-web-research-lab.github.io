<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps({
  article: { type: Object, required: true },
  compact: { type: Boolean, default: false },
})

const mark = computed(() => props.article.topic)
const markClass = computed(() => {
  const units = [...props.article.topic].reduce((sum, char) => {
    if (/[가-힣]/.test(char)) return sum + 1
    if (char === ' ') return sum + 0.3
    return sum + 0.58
  }, 0)
  if (units <= 3) return 'thumb-mark--short'
  if (units <= 4.2) return 'thumb-mark--medium'
  if (units <= 5.5) return 'thumb-mark--long'
  return 'thumb-mark--xlong'
})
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
    <div class="thumb" aria-hidden="true">
      <span class="thumb-mark" :class="markClass">{{ mark }}</span>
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
  border-bottom: 1px solid #f0ddd2;
  color: #2b211d;
  text-decoration: none;
}
.article-row:hover h3 { color: #d94f20; }
.meta {
  display: flex;
  gap: 6px;
  align-items: center;
  color: #7a675f;
  font-size: 13px;
  font-weight: 650;
}
.meta span:first-child { color: #e85d2a; }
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
  color: #7a675f;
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
  color: #7a675f;
  font-size: 13px;
  font-weight: 600;
}
.byline img { border-radius: 6px; }
.thumb {
  display: grid;
  place-items: center;
  width: 132px;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 22px;
  background: #ffd9c7;
  padding: 12px;
}
.thumb-mark {
  color: #e85d2a;
  font-weight: 800;
  letter-spacing: -.045em;
  line-height: 1.25;
  text-align: center;
  word-break: keep-all;
}
.thumb-mark--short { font-size: 30px; }
.thumb-mark--medium { font-size: 24px; }
.thumb-mark--long { font-size: 20px; }
.thumb-mark--xlong { font-size: 17px; }
.article-row.compact .thumb { padding: 6px; }
.article-row.compact .thumb-mark--short { font-size: 22px; }
.article-row.compact .thumb-mark--medium { font-size: 16px; }
.article-row.compact .thumb-mark--long { font-size: 15px; }
.article-row.compact .thumb-mark--xlong { font-size: 13px; }
.article-row.compact { grid-template-columns: minmax(0, 1fr) 96px; gap: 20px; padding: 24px 0; }
.article-row.compact h3 { font-size: 21px; }
.article-row.compact .thumb { width: 96px; }
@media (max-width: 640px) {
  .article-row { grid-template-columns: minmax(0, 1fr) 88px; gap: 16px; padding: 24px 0; }
  h3 { font-size: 20px; line-height: 1.38; }
  p { font-size: 14px; line-height: 1.55; -webkit-line-clamp: 2; }
  .thumb { width: 88px; }
  .thumb { padding: 6px; }
  .thumb-mark--short { font-size: 22px; }
  .thumb-mark--medium { font-size: 16px; }
  .thumb-mark--long { font-size: 15px; }
  .thumb-mark--xlong { font-size: 13px; }
  .byline { margin-top: 12px; }
  .thumb-mark--short { font-size: 30px; }
.thumb-mark--medium { font-size: 24px; }
.thumb-mark--long { font-size: 20px; }
.thumb-mark--xlong { font-size: 17px; }
.article-row.compact .thumb { padding: 6px; }
.article-row.compact .thumb-mark--short { font-size: 22px; }
.article-row.compact .thumb-mark--medium { font-size: 16px; }
.article-row.compact .thumb-mark--long { font-size: 15px; }
.article-row.compact .thumb-mark--xlong { font-size: 13px; }
.article-row.compact { grid-template-columns: minmax(0, 1fr) 80px; }
  .article-row.compact .thumb { width: 80px; }
  .article-row.compact h3 { font-size: 19px; }
}
</style>
