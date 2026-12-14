<script setup>
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import ArticleRow from './ArticleRow.vue'
import data from '../garden-data.json'

const route = useRoute()
const current = computed(() => {
  const path = route.path.replace(/\.html$/, '')
  return data.notes.find((note) => note.url === path || note.url === `${path}/`)
})
const children = computed(() => {
  if (!current.value || current.value.kind !== 'index') return []
  if (['home', 'garden'].includes(current.value.section)) return []
  return data.notes
    .filter((note) => note.url !== current.value.url
      && note.url.startsWith(current.value.url)
      && note.kind !== 'index'
      && !/\/README$/i.test(note.url))
    .sort((a, b) => Number(b.publishable) - Number(a.publishable) || b.readingMinutes - a.readingMinutes)
    .slice(0, 40)
})
const related = computed(() => current.value?.related?.slice(0, 3) || [])
</script>

<template>
  <section v-if="children.length" class="category-articles" aria-label="하위 글 목록">
    <div class="category-head">
      <h2>하위 글</h2>
      <span>{{ children.length }}개</span>
    </div>
    <ArticleRow
      v-for="article in children"
      :key="article.url"
      :article="article"
      compact
    />
  </section>

  <section v-else-if="related.length" class="related" aria-label="함께 읽으면 좋은 글">
    <h2>함께 읽으면 좋은 글</h2>
    <a v-for="article in related" :key="article.url" :href="withBase(article.url)">
      <span>{{ article.topic }} · {{ article.readingMinutes }}분 읽기</span>
      <strong>{{ article.title }}</strong>
      <p v-if="article.excerpt">{{ article.excerpt }}</p>
    </a>
  </section>
</template>

<style scoped>
.category-articles,
.related {
  margin-top: 56px;
  padding-top: 34px;
  border-top: 1px solid #e6e6e6;
}
.category-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.category-head span {
  color: #6b6b6b;
  font-size: 14px;
  font-weight: 650;
}
h2 {
  margin: 0 0 8px;
  font-family: 'Noto Serif KR', serif;
  font-size: 27px;
  letter-spacing: -.04em;
  color: #242424;
}
.related a {
  display: block;
  padding: 22px 0;
  border-bottom: 1px solid #eeeeee;
  color: #242424;
  text-decoration: none;
}
.related a:hover strong { color: #116b35; }
.related span {
  color: #176b3a;
  font-size: 13px;
  font-weight: 750;
}
.related strong {
  display: block;
  margin-top: 7px;
  font-size: 20px;
  line-height: 1.42;
  letter-spacing: -.03em;
  word-break: keep-all;
}
.related p {
  display: -webkit-box;
  margin: 7px 0 0;
  overflow: hidden;
  color: #6b6b6b;
  font-size: 14.5px;
  line-height: 1.6;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
</style>
