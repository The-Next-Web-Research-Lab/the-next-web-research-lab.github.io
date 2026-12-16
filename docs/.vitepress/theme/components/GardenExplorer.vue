<script setup>
import { computed, onMounted, ref } from 'vue'
import ArticleRow from './ArticleRow.vue'
import data from '../garden-data.json'

const priority = ['개발 경험', '좋은 코드', '성능 최적화', 'Web API', 'JavaScript', '프레임워크', '디자인 패턴', '리팩터링', '프로젝트 관리', '프로그래밍 패러다임', 'AWS', '면접', '자기 관리']
const articles = data.notes
  .filter((note) => note.publishable)
  .sort((a, b) => priority.indexOf(a.topic) - priority.indexOf(b.topic) || b.readingMinutes - a.readingMinutes)
const query = ref('')
const topic = ref('전체')
const visibleCount = ref(30)
const topics = computed(() => {
  const counts = new Map()
  for (const article of articles) counts.set(article.topic, (counts.get(article.topic) || 0) + 1)
  return ['전체', ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name)]
})
const filtered = computed(() => articles.filter((article) => {
  const text = `${article.title} ${article.excerpt} ${article.topic} ${article.category}`.toLowerCase()
  return (topic.value === '전체' || article.topic === topic.value)
    && (!query.value || text.includes(query.value.toLowerCase()))
}))
const visible = computed(() => filtered.value.slice(0, visibleCount.value))

function selectTopic(next) {
  topic.value = next
  visibleCount.value = 30
}

onMounted(() => {
  const requested = new URLSearchParams(window.location.search).get('topic')
  if (requested && topics.value.includes(requested)) topic.value = requested
})
</script>

<template>
  <main class="archive">
    <header>
      <p class="kicker">ARCHIVE</p>
      <h1>전체 글</h1>
      <p>프런트엔드와 웹 기술에 관한 기록을 주제별로 살펴보세요.</p>
    </header>

    <div class="controls">
      <label class="search">
        <span aria-hidden="true">⌕</span>
        <input v-model="query" type="search" placeholder="글 제목이나 내용 검색" aria-label="글 검색">
      </label>
      <nav class="topics" aria-label="주제 필터">
        <button
          v-for="item in topics"
          :key="item"
          type="button"
          :class="{ active: topic === item }"
          @click="selectTopic(item)"
        >
          {{ item }}
        </button>
      </nav>
    </div>

    <p class="count">{{ filtered.length }}개의 글</p>
    <section v-if="visible.length" aria-label="글 목록">
      <ArticleRow v-for="article in visible" :key="article.url" :article="article" compact />
    </section>
    <p v-else class="empty">조건에 맞는 글이 없습니다.</p>
    <button
      v-if="visibleCount < filtered.length"
      class="more"
      type="button"
      @click="visibleCount += 30"
    >
      더 보기
    </button>
  </main>
</template>

<style scoped>
.archive {
  width: min(820px, calc(100% - 48px));
  margin: 0 auto;
  padding: 58px 0 88px;
  color: #2b211d;
}
.kicker {
  margin: 0 0 16px;
  color: #e85d2a;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .18em;
}
h1 {
  margin: 0;
  font-family: inherit;
  font-size: clamp(42px, 6vw, 64px);
  line-height: 1.15;
  letter-spacing: -.055em;
}
header p:last-child {
  margin: 18px 0 0;
  color: #7a675f;
  font-size: 18px;
  line-height: 1.7;
  word-break: keep-all;
}
.controls {
  margin-top: 42px;
  padding: 24px 0;
  border-top: 1px solid #2b211d;
  border-bottom: 1px solid #f0ddd2;
}
.search {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 13px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 999px;
  background: #fffaf6;
}
.search span { color: #7a675f; font-size: 20px; line-height: 1; }
.search input {
  width: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: #2b211d;
  font: inherit;
  font-size: 15px;
}
.search:focus-within {
  border-color: #e85d2a;
  box-shadow: 0 0 0 3px rgba(23, 107, 58, .12);
}
.topics {
  display: flex;
  gap: 8px;
  margin-top: 18px;
  overflow-x: auto;
  scrollbar-width: none;
}
.topics::-webkit-scrollbar { display: none; }
.topics button {
  flex: 0 0 auto;
  padding: 8px 14px;
  border: 0;
  border-radius: 999px;
  background: #fff1e8;
  color: #5f4c44;
  font: inherit;
  font-size: 14px;
  font-weight: 650;
  cursor: pointer;
}
.topics button.active { background: #2b211d; color: #fff; }
.count {
  margin: 28px 0 0;
  color: #7a675f;
  font-size: 14px;
  font-weight: 650;
}
.empty {
  padding: 64px 0;
  color: #7a675f;
  text-align: center;
}
.more {
  display: block;
  margin: 36px auto 0;
  padding: 12px 22px;
  border: 1px solid #2b211d;
  border-radius: 999px;
  background: #fffaf6;
  color: #2b211d;
  font: inherit;
  font-weight: 750;
  cursor: pointer;
}
.more:hover { background: #2b211d; color: #fff; }
@media (max-width: 640px) {
  .archive { width: calc(100% - 40px); padding-top: 38px; }
  h1 { font-size: 42px; }
  header p:last-child { font-size: 16.5px; }
  .controls { margin-top: 32px; }
}
</style>
