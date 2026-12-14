<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'
import ArticleRow from './ArticleRow.vue'
import data from '../garden-data.json'

const articles = data.notes.filter((note) => note.publishable)
const byUrl = new Map(articles.map((article) => [article.url, article]))
const pick = (urls) => urls.map((url) => byUrl.get(url)).filter(Boolean)

const featured = byUrl.get('/fe-dev/good-code/2023') || articles[0]
const feed = pick([
  '/next-web-research/scheduling-api',
  '/fe-dev/optimization/performance-optimization-process',
  '/essay/fe-two-hats',
  '/essay/commit-message',
  '/fe-dev/javascript/concurrency-and-parallelism',
  '/be-dev/aws/nginx-disk-buffer-overflow',
  '/essay/design-guide',
  '/fe-dev/good-code/code-position',
])
const editors = pick([
  '/essay/cors-and-http-cookie',
  '/fe-dev/optimization/web-vitals',
  '/essay/authentication-and-authorization',
  '/fe-dev/refactoring/legacy-code-to-easy-code',
])
const topics = computed(() => {
  const counts = new Map()
  for (const article of articles) counts.set(article.topic, (counts.get(article.topic) || 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 9)
})
</script>

<template>
  <main class="blog-home">
    <section class="masthead">
      <p class="kicker">THE NEXT WEB RESEARCH LAB</p>
      <h1>웹을 깊이 이해하기 위한 기록</h1>
      <p class="standfirst">
        프런트엔드 기술, 브라우저의 동작, 좋은 코드에 대한 판단을
        실제 경험과 실험을 바탕으로 정리합니다.
      </p>
    </section>

    <a v-if="featured" class="featured" :href="withBase(featured.url)">
      <div class="featured-copy">
        <p class="section-label">대표 글</p>
        <h2>{{ featured.title }}</h2>
        <p>{{ featured.excerpt }}</p>
        <div class="featured-meta">
          <img :src="withBase('/logo.svg')" alt="" width="26" height="26">
          <span>더넥스트웹리서치랩</span>
          <span aria-hidden="true">·</span>
          <span>{{ featured.readingMinutes }}분 읽기</span>
        </div>
      </div>
      <div class="featured-visual" aria-hidden="true">
        <img :src="withBase('/logo.svg')" alt="">
        <span class="visual-word">Good<br>Code</span>
        <span class="orbit orbit-a" />
        <span class="orbit orbit-b" />
      </div>
    </a>

    <nav class="topic-strip" aria-label="주제">
      <a :href="withBase('/garden/')">전체 글</a>
      <a v-for="[topic] in topics.slice(0, 7)" :key="topic" :href="withBase(`/garden/?topic=${encodeURIComponent(topic)}`)">
        {{ topic }}
      </a>
    </nav>

    <div class="layout">
      <section class="feed" aria-label="추천 글">
        <div class="feed-head">
          <h2>읽어볼 만한 글</h2>
          <a :href="withBase('/garden/')">전체 보기</a>
        </div>
        <ArticleRow v-for="article in feed" :key="article.url" :article="article" />
      </section>

      <aside class="rail">
        <section>
          <h2>주제 탐색</h2>
          <div class="topic-list">
            <a v-for="[topic, count] in topics" :key="topic" :href="withBase(`/garden/?topic=${encodeURIComponent(topic)}`)">
              <span>{{ topic }}</span><span>{{ count }}</span>
            </a>
          </div>
        </section>
        <section class="editors">
          <h2>에디터 추천</h2>
          <a v-for="(article, index) in editors" :key="article.url" :href="withBase(article.url)">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
            <strong>{{ article.title }}</strong>
          </a>
        </section>
        <section class="about">
          <img :src="withBase('/logo.svg')" alt="" width="42" height="42">
          <h2>더넥스트웹리서치랩</h2>
          <p>새로운 웹 기술을 직접 써보고, 오래 남을 판단으로 정리하는 개인 연구 기록입니다.</p>
        </section>
      </aside>
    </div>
  </main>
</template>

<style scoped>
.blog-home {
  width: min(1120px, calc(100% - 48px));
  margin: 0 auto;
  padding: 58px 0 88px;
  color: #242424;
}
.masthead {
  max-width: 820px;
  padding-bottom: 42px;
}
.kicker,
.section-label {
  margin: 0 0 18px;
  color: #176b3a;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .18em;
}
.masthead h1 {
  margin: 0;
  font-family: 'Noto Serif KR', serif;
  font-size: clamp(42px, 6vw, 68px);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -.055em;
  word-break: keep-all;
}
.standfirst {
  max-width: 680px;
  margin: 22px 0 0;
  color: #595959;
  font-size: 19px;
  line-height: 1.72;
  word-break: keep-all;
}
.featured {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(340px, .92fr);
  min-height: 390px;
  overflow: hidden;
  border-top: 1px solid #242424;
  border-bottom: 1px solid #e6e6e6;
  color: #242424;
  text-decoration: none;
}
.featured-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 48px 56px 48px 0;
}
.featured h2 {
  margin: 0;
  font-family: 'Noto Serif KR', serif;
  font-size: clamp(32px, 4vw, 46px);
  line-height: 1.3;
  letter-spacing: -.045em;
  word-break: keep-all;
}
.featured-copy > p:not(.section-label) {
  display: -webkit-box;
  margin: 20px 0 0;
  overflow: hidden;
  color: #595959;
  font-size: 17px;
  line-height: 1.72;
  word-break: keep-all;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}
.featured-meta {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-top: 30px;
  color: #6b6b6b;
  font-size: 14px;
  font-weight: 650;
}
.featured-meta img { border-radius: 7px; }
.featured-visual {
  position: relative;
  min-height: 390px;
  overflow: hidden;
  background:
    radial-gradient(circle at 78% 18%, rgba(255, 194, 75, .42), transparent 30%),
    radial-gradient(circle at 18% 88%, rgba(53, 199, 89, .24), transparent 36%),
    #f4f1e8;
}
.featured-visual img {
  position: absolute;
  left: 42px;
  top: 42px;
  width: 76px;
  height: 76px;
  border-radius: 18px;
  box-shadow: 0 18px 38px rgba(16, 35, 26, .18);
}
.visual-word {
  position: absolute;
  right: 38px;
  bottom: 34px;
  color: #173d28;
  font-family: 'Noto Serif KR', serif;
  font-size: 58px;
  font-weight: 900;
  line-height: .98;
  letter-spacing: -.06em;
  text-align: right;
}
.orbit {
  position: absolute;
  border: 1px solid rgba(23, 107, 58, .28);
  border-radius: 50%;
}
.orbit-a { width: 330px; height: 330px; right: -110px; top: -130px; }
.orbit-b { width: 230px; height: 230px; left: -90px; bottom: -110px; }
.topic-strip {
  display: flex;
  gap: 10px;
  padding: 24px 0;
  overflow-x: auto;
  border-bottom: 1px solid #e6e6e6;
  scrollbar-width: none;
}
.topic-strip::-webkit-scrollbar { display: none; }
.topic-strip a {
  flex: 0 0 auto;
  padding: 9px 15px;
  border-radius: 999px;
  background: #f2f2f2;
  color: #242424;
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
}
.topic-strip a:hover { background: #e8f3eb; color: #116b35; }
.layout {
  display: grid;
  grid-template-columns: minmax(0, 720px) 300px;
  gap: 72px;
  align-items: start;
}
.feed-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-top: 38px;
}
.feed-head h2,
.rail h2 {
  margin: 0;
  font-size: 20px;
  letter-spacing: -.03em;
}
.feed-head a {
  color: #176b3a;
  font-size: 14px;
  font-weight: 750;
  text-decoration: none;
}
.rail {
  position: sticky;
  top: 96px;
  padding-top: 38px;
}
.rail section + section {
  margin-top: 42px;
  padding-top: 34px;
  border-top: 1px solid #e6e6e6;
}
.topic-list { margin-top: 16px; }
.topic-list a {
  display: flex;
  justify-content: space-between;
  padding: 9px 0;
  color: #424242;
  font-size: 14.5px;
  text-decoration: none;
}
.topic-list a:hover { color: #116b35; }
.topic-list span:last-child { color: #9a9a9a; }
.editors a {
  display: grid;
  grid-template-columns: 30px 1fr;
  gap: 10px;
  padding: 15px 0;
  border-bottom: 1px solid #eeeeee;
  color: #242424;
  text-decoration: none;
}
.editors a span {
  color: #b3b3b1;
  font-family: 'Noto Serif KR', serif;
  font-size: 20px;
  font-weight: 800;
}
.editors strong {
  font-size: 15.5px;
  line-height: 1.48;
  letter-spacing: -.025em;
  word-break: keep-all;
}
.about img { border-radius: 11px; }
.about h2 { margin-top: 16px; }
.about p {
  margin: 10px 0 0;
  color: #6b6b6b;
  font-size: 14.5px;
  line-height: 1.68;
  word-break: keep-all;
}
@media (max-width: 960px) {
  .layout { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .rail { position: static; }
}
@media (max-width: 720px) {
  .blog-home { width: calc(100% - 40px); padding-top: 38px; }
  .masthead { padding-bottom: 32px; }
  .masthead h1 { font-size: 40px; }
  .standfirst { font-size: 17px; }
  .featured { grid-template-columns: 1fr; }
  .featured-visual { order: -1; min-height: 230px; }
  .featured-visual img { left: 26px; top: 26px; width: 58px; height: 58px; border-radius: 14px; }
  .visual-word { right: 26px; bottom: 24px; font-size: 42px; }
  .featured-copy { padding: 30px 0 34px; }
  .featured h2 { font-size: 31px; }
  .featured-copy > p:not(.section-label) { font-size: 16px; }
}
</style>
