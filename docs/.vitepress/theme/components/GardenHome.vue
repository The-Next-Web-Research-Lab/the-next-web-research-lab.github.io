<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'
import ArticleRow from './ArticleRow.vue'
import data from '../garden-data.json'

const articles = data.notes.filter((note) => note.publishable)
const byUrl = new Map(articles.map((article) => [article.url, article]))
const pick = (urls) => urls.map((url) => byUrl.get(url)).filter(Boolean)

const featured = byUrl.get('/ai/game-development/paldo-and-ashen-oath-showcase') || articles[0]
const feed = pick([
  '/ai/assistant/drive-gmail-image-agent-loop',
  '/ai/dev-agents/muse-channel-team-roles',
  '/ai/game-development/pickle-ten-games-nine-days',
  '/ai/assistant/muse-slack-email-figma-work',
  '/ai/game-development/sprite-motion-creation-review',
  '/ai/game-development/cog-garden-performance-optimization',
  '/ai/game-development/pixel-frontier-performance-optimization',
  '/next-web-research/scheduling-api',
])
const editors = pick([
  '/essay/dpop-sso-authentication',
  '/ai/game-development/sprite-motion-creation-review',
  '/essay/cors-and-http-cookie',
  '/fe-dev/optimization/web-vitals',
])
const series = [
  {
    tag: '좋은 코드',
    title: '이해하기 쉬운 코드',
    description: '이름 짓기부터 함수와 코드의 자리까지, 코드 리뷰에서 다듬은 기준을 모았습니다.',
    href: '/fe-dev/good-code/',
    links: pick([
      '/fe-dev/good-code/easy-code',
      '/fe-dev/good-code/date-helper-development',
      '/fe-dev/good-code/2023',
    ]),
  },
  {
    tag: '경험 정리',
    title: '설계 · 협업 · 에세이',
    description: '새 서비스를 시작하며 세운 구조와, 동료와 일하는 방법을 정리했습니다.',
    href: '/essay/',
    links: pick([
      '/essay/2019-new-service-building',
      '/essay/fe-two-hats',
      '/essay/non-functional-requirements',
    ]),
  },
  {
    tag: 'AI 실험',
    title: '웹 실험 · 성능 · AI 제작',
    description: '피클로 게임을 만들고, 병목을 재어 줄이고, 이미지 요청을 돌린 최근 기록입니다.',
    href: '/ai/',
    links: pick([
      '/ai/game-development/pickle-ten-games-nine-days',
      '/ai/game-development/cog-garden-performance-optimization',
      '/ai/assistant/drive-gmail-image-agent-loop',
    ]),
  },
]
const topics = computed(() => {
  const counts = new Map()
  for (const article of articles) counts.set(article.topic, (counts.get(article.topic) || 0) + 1)
  const pinned = ['AI 개발 에이전트', 'AI 게임 제작', 'AI 비서']
  return [...counts.entries()]
    .sort((a, b) => {
      const pinDiff = (pinned.includes(b[0]) ? 1 : 0) - (pinned.includes(a[0]) ? 1 : 0)
      if (pinDiff) return pinDiff
      if (pinned.includes(a[0]) && pinned.includes(b[0])) return pinned.indexOf(a[0]) - pinned.indexOf(b[0])
      return b[1] - a[1]
    })
    .slice(0, 9)
})
</script>

<template>
  <main class="blog-home">
    <section class="masthead">
      <div class="masthead-copy">
        <p class="kicker">THE NEXT WEB RESEARCH LAB</p>
        <h1>이해하기 쉬운 코드 위에,<br>직접 만들고 재어 봅니다.</h1>
        <p class="standfirst">
          2013년부터 프론트엔드 개발자로 일하며, 이해하기 쉬운 코드와
          성능 최적화를 고민하고 있습니다.
        </p>
      </div>
      <aside class="profile-card">
        <img :src="withBase('/logo.svg')" alt="조용구 로고">
        <h2>조용구 · ChoDragon9</h2>
        <p>시니어 프론트엔드 개발자<br>고양이집사</p>
        <a href="https://github.com/ChoDragon9" target="_blank" rel="noreferrer">GitHub에서 보기 →</a>
      </aside>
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
        <span class="visual-word">AI<br>게임 제작</span>
      </div>
    </a>

    <nav class="topic-strip" aria-label="주제">
      <a :href="withBase('/garden/')">전체 글</a>
      <a v-for="[topic] in topics.slice(0, 7)" :key="topic" :href="withBase(`/garden/?topic=${encodeURIComponent(topic)}`)">
        {{ topic }}
      </a>
    </nav>

    <section class="series" aria-labelledby="series-title">
      <div class="series-head">
        <div>
          <p class="section-label">대표 시리즈</p>
          <h2 id="series-title">오래 읽히는 글</h2>
        </div>
        <p class="series-lead">최신 글 아래에 묻혀 있던 오래된 기록을 세 갈래로 골랐습니다.</p>
      </div>
      <div class="series-grid">
        <article v-for="group in series" :key="group.title" class="series-card">
          <p class="series-tag">{{ group.tag }}</p>
          <h3>{{ group.title }}</h3>
          <p class="series-desc">{{ group.description }}</p>
          <ol class="series-list">
            <li v-for="(article, index) in group.links" :key="article.url">
              <a :href="withBase(article.url)">
                <span class="series-num">{{ String(index + 1).padStart(2, '0') }}</span>
                <span class="series-copy">
                  <strong>{{ article.title }}</strong>
                  <small>{{ article.readingMinutes }}분 읽기</small>
                </span>
              </a>
            </li>
          </ol>
          <a class="series-more" :href="withBase(group.href)">모아 보기 →</a>
        </article>
      </div>
    </section>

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

      </aside>
    </div>
  </main>
</template>

<style scoped>
.blog-home {
  width: min(1120px, calc(100% - 48px));
  margin: 0 auto;
  padding: 58px 0 88px;
  color: #2b211d;
}
.masthead {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(280px, .65fr);
  gap: 56px;
  align-items: center;
  padding-bottom: 54px;
}
.profile-card {
  padding: 34px;
  border: 1px solid #ffd9c7;
  border-radius: 32px;
  background: #fff1e8;
  text-align: center;
}
.profile-card img {
  display: block;
  width: 230px;
  height: 230px;
  margin: 0 auto;
  border-radius: 52px;
}
.profile-card h2 {
  margin: 24px 0 10px;
  font-weight: 800;
  font-size: 24px;
  letter-spacing: -.035em;
}
.profile-card p {
  margin: 0;
  color: #7a675f;
  line-height: 1.65;
}
.profile-card a {
  display: inline-block;
  margin-top: 18px;
  color: #e85d2a;
  font-weight: 800;
  text-decoration: none;
}
.kicker,
.section-label {
  margin: 0 0 18px;
  color: #e85d2a;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .18em;
}
.masthead h1 {
  margin: 0;
  font-family: inherit;
  font-size: clamp(42px, 5.2vw, 58px);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -.055em;
  word-break: keep-all;
}
.standfirst {
  max-width: 680px;
  margin: 22px 0 0;
  color: #7a675f;
  font-size: 19px;
  line-height: 1.72;
  word-break: keep-all;
}
.featured {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(340px, .92fr);
  min-height: 390px;
  overflow: hidden;
  border-top: 1px solid #2b211d;
  border-bottom: 1px solid #f0ddd2;
  color: #2b211d;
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
  font-family: inherit;
  font-size: clamp(32px, 4vw, 46px);
  line-height: 1.3;
  letter-spacing: -.045em;
  word-break: keep-all;
}
.featured-copy > p:not(.section-label) {
  display: -webkit-box;
  margin: 20px 0 0;
  overflow: hidden;
  color: #7a675f;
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
  color: #7a675f;
  font-size: 14px;
  font-weight: 650;
}
.featured-meta img { border-radius: 7px; }
.featured-visual {
  position: relative;
  min-height: 390px;
  overflow: hidden;
  background: #ffd9c7;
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
  color: #e85d2a;
  font-family: inherit;
  font-size: 58px;
  font-weight: 900;
  line-height: .98;
  letter-spacing: -.06em;
  text-align: right;
}
.topic-strip {
  display: flex;
  gap: 10px;
  padding: 24px 0;
  overflow-x: auto;
  border-bottom: 1px solid #f0ddd2;
  scrollbar-width: none;
}
.topic-strip::-webkit-scrollbar { display: none; }
.topic-strip a {
  flex: 0 0 auto;
  padding: 9px 15px;
  border-radius: 999px;
  background: #fff1e8;
  color: #2b211d;
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
}
.topic-strip a:hover { background: #ffd9c7; color: #d94f20; }
.series {
  padding: 46px 0 54px;
  border-bottom: 1px solid #f0ddd2;
}
.series-head {
  display: flex;
  gap: 24px;
  justify-content: space-between;
  align-items: flex-end;
}
.series-head .section-label {
  margin-bottom: 12px;
}
.series-head h2 {
  margin: 0;
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -.045em;
}
.series-lead {
  max-width: 360px;
  margin: 0 0 3px;
  color: #7a675f;
  font-size: 15px;
  line-height: 1.65;
  text-align: right;
  word-break: keep-all;
}
.series-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-top: 26px;
}
.series-card {
  display: flex;
  flex-direction: column;
  padding: 26px 26px 22px;
  border: 1px solid #f0ddd2;
  border-radius: 26px;
  background: #fff7f0;
}
.series-tag {
  margin: 0;
  color: #e85d2a;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .14em;
}
.series-card h3 {
  margin: 10px 0 0;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -.04em;
  word-break: keep-all;
}
.series-desc {
  margin: 10px 0 0;
  color: #7a675f;
  font-size: 14.5px;
  line-height: 1.62;
  word-break: keep-all;
}
.series-list {
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid #f0ddd2;
}
.series-list li {
  border-bottom: 1px solid #f0ddd2;
}
.series-list a {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  gap: 8px;
  align-items: baseline;
  padding: 13px 0;
  color: #2b211d;
  text-decoration: none;
}
.series-num {
  color: #c9afa2;
  font-size: 15px;
  font-weight: 800;
}
.series-copy {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.series-copy strong {
  font-size: 15px;
  font-weight: 750;
  line-height: 1.45;
  letter-spacing: -.025em;
  word-break: keep-all;
  transition: color .18s ease;
}
.series-list a:hover strong { color: #d94f20; }
.series-copy small {
  color: #7a675f;
  font-size: 12.5px;
  font-weight: 600;
}
.series-more {
  align-self: flex-start;
  margin-top: auto;
  padding-top: 16px;
  color: #e85d2a;
  font-size: 13.5px;
  font-weight: 750;
  text-decoration: none;
}
.series-more:hover { color: #d94f20; }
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
  color: #e85d2a;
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
  border-top: 1px solid #f0ddd2;
}
.topic-list { margin-top: 16px; }
.topic-list a {
  display: flex;
  justify-content: space-between;
  padding: 9px 0;
  color: #5f4c44;
  font-size: 14.5px;
  text-decoration: none;
}
.topic-list a:hover { color: #d94f20; }
.topic-list span:last-child { color: #b49a8e; }
.editors a {
  display: grid;
  grid-template-columns: 30px 1fr;
  gap: 10px;
  padding: 15px 0;
  border-bottom: 1px solid #f5e6dc;
  color: #2b211d;
  text-decoration: none;
}
.editors a span {
  color: #c9afa2;
  font-family: inherit;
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
  color: #7a675f;
  font-size: 14.5px;
  line-height: 1.68;
  word-break: keep-all;
}
@media (max-width: 960px) {
  .layout { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .rail { position: static; }
  .series-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .series-card:last-child:nth-child(odd) { grid-column: 1 / -1; }
}
@media (max-width: 720px) {
  .blog-home { width: calc(100% - 40px); padding-top: 38px; }
  .masthead { grid-template-columns: 1fr; gap: 30px; padding-bottom: 38px; }
  .profile-card { padding: 26px; }
  .profile-card img { width: 190px; height: 190px; }
  .masthead h1 { font-size: 40px; }
  .standfirst { font-size: 17px; }
  .featured { grid-template-columns: 1fr; }
  .featured-visual { order: -1; min-height: 230px; }
  .featured-visual img { left: 26px; top: 26px; width: 58px; height: 58px; border-radius: 14px; }
  .visual-word { right: 26px; bottom: 24px; font-size: 42px; }
  .featured-copy { padding: 30px 0 34px; }
  .featured h2 { font-size: 31px; }
  .featured-copy > p:not(.section-label) { font-size: 16px; }
  .series { padding: 36px 0 42px; }
  .series-head { flex-direction: column; gap: 10px; align-items: flex-start; }
  .series-head h2 { font-size: 24px; }
  .series-lead { max-width: none; text-align: left; font-size: 14.5px; }
  .series-grid { grid-template-columns: 1fr; gap: 14px; margin-top: 20px; }
  .series-card:last-child:nth-child(odd) { grid-column: auto; }
  .series-card { padding: 22px 20px 18px; }
  .series-card h3 { font-size: 20px; }
}
</style>
