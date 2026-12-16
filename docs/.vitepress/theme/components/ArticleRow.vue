<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps({
  article: { type: Object, required: true },
  compact: { type: Boolean, default: false },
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
    <div class="thumb" aria-hidden="true">
      <span class="thumb-mark">{{ mark }}</span>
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
}
.thumb-mark {
  color: #e85d2a;
  font-size: 34px;
  font-weight: 800;
  letter-spacing: -.06em;
}
.article-row.compact { grid-template-columns: minmax(0, 1fr) 96px; gap: 20px; padding: 24px 0; }
.article-row.compact h3 { font-size: 21px; }
.article-row.compact .thumb { width: 96px; }
@media (max-width: 640px) {
  .article-row { grid-template-columns: minmax(0, 1fr) 88px; gap: 16px; padding: 24px 0; }
  h3 { font-size: 20px; line-height: 1.38; }
  p { font-size: 14px; line-height: 1.55; -webkit-line-clamp: 2; }
  .thumb { width: 88px; }
  .thumb-mark { font-size: 24px; }
  .byline { margin-top: 12px; }
  .article-row.compact { grid-template-columns: minmax(0, 1fr) 80px; }
  .article-row.compact .thumb { width: 80px; }
  .article-row.compact h3 { font-size: 19px; }
}
</style>
