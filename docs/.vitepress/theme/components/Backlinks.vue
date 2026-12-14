<script setup>
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import data from '../garden-data.json'

const route = useRoute()
const current = computed(() => {
  const path = route.path.replace(/\.html$/, '')
  return data.notes.find((note) => note.url === path || note.url === `${path}/`)
})
const related = computed(() => current.value?.related?.slice(0, 3) || [])
</script>

<template>
  <section v-if="related.length" class="related" aria-label="함께 읽으면 좋은 글">
    <h2>함께 읽으면 좋은 글</h2>
    <a v-for="article in related" :key="article.url" :href="withBase(article.url)">
      <span>{{ article.topic }} · {{ article.readingMinutes }}분 읽기</span>
      <strong>{{ article.title }}</strong>
      <p>{{ article.excerpt }}</p>
    </a>
  </section>
</template>

<style scoped>
.related {
  margin-top: 64px;
  padding-top: 36px;
  border-top: 1px solid #e6e6e6;
}
h2 {
  margin: 0 0 8px;
  font-family: 'Noto Serif KR', serif;
  font-size: 27px;
  letter-spacing: -.04em;
  color: #242424;
}
a {
  display: block;
  padding: 22px 0;
  border-bottom: 1px solid #eeeeee;
  color: #242424;
  text-decoration: none;
}
a:hover strong { color: #116b35; }
span {
  color: #176b3a;
  font-size: 13px;
  font-weight: 750;
}
strong {
  display: block;
  margin-top: 7px;
  font-size: 20px;
  line-height: 1.42;
  letter-spacing: -.03em;
  word-break: keep-all;
}
p {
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
