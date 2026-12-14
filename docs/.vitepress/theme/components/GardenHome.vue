<script setup>
import { ref } from 'vue'
import { withBase } from 'vitepress'
import GardenGraph from './GardenGraph.vue'
import data from '../garden-data.json'

const graph = ref(null)
const categories = [
  { title: '프런트엔드', href: '/fe-dev/javascript/', count: data.counts['fe-dev'], text: 'JavaScript, 프레임워크, 좋은 코드와 성능 최적화' },
  { title: '선행개발', href: '/next-web-research/', count: data.counts['next-web-research'], text: '브라우저 API를 직접 실험하고 기록하는 연구 노트' },
  { title: '경험정리', href: '/essay/', count: data.counts.essay, text: '개발 과정과 판단, 시행착오를 정리한 에세이' },
  { title: '백엔드', href: '/be-dev/', count: data.counts['be-dev'], text: 'AWS와 서버 운영에서 얻은 실전 기록' },
]
const notes = [
  { status: '상록수', title: '성능 최적화 노트', href: '/fe-dev/optimization/', category: 'FE Dev' },
  { status: '새싹', title: '메인 스레드 최적화를 위한 Scheduling API', href: '/next-web-research/scheduling-api', category: 'Web Research' },
  { status: '상록수', title: '좋은 코드의 기준', href: '/fe-dev/good-code/', category: 'Good Code' },
  { status: '새싹', title: '개발자의 두 개의 모자', href: '/essay/fe-two-hats', category: 'Essay' },
]
</script>

<template>
  <main class="garden-home">
    <section class="hero">
      <div class="orb orb-a" />
      <div class="orb orb-b" />
      <span class="eyebrow">● INTERACTIVE DIGITAL GARDEN</span>
      <h1>웹을 실험하고,<br><span class="green">생각</span>을 <span class="accent">키웁니다.</span></h1>
      <p>프런트엔드 기술과 브라우저 API, 좋은 코드에 대한 연구 노트. 완성된 글과 자라는 메모가 서로 연결된, 밝고 정교한 디지털 정원입니다.</p>
      <div class="actions">
        <a class="button primary" :href="withBase('/garden/')">정원 둘러보기</a>
        <a class="button" :href="withBase('/next-web-research/')">대표 글 읽기</a>
        <button class="button subtle" type="button" @click="graph?.shake()">정원 흔들어보기</button>
      </div>
    </section>

    <section class="showcase">
      <article class="card featured">
        <div class="label">FEATURED RESEARCH</div>
        <h2>브라우저 API로 어디까지 만들 수 있을까?</h2>
        <p>File System, Scheduling, Share API를 직접 실험하며 정리한 연구 시리즈. 읽는 글에서 직접 만져보는 웹으로 확장합니다.</p>
        <div class="chips">
          <span class="chip">상록수</span>
          <span class="chip orange">Web API</span>
          <span class="chip amber">실험 노트</span>
        </div>
      </article>
      <aside class="card">
        <div class="label green-label">LIVING GARDEN MAP</div>
        <GardenGraph ref="graph" />
        <p class="hint">노드를 드래그하거나 클릭해 주제 입구로 이동할 수 있어요.</p>
      </aside>
    </section>

    <div class="marquee" aria-hidden="true">
      <span>VIEW TRANSITIONS</span><span>CANVAS GRAPH</span><span>LINK PREVIEW</span><span>COMMAND PALETTE</span><span>WEB API DEMO</span>
    </div>

    <section class="categories" aria-label="카테고리">
      <a v-for="category in categories" :key="category.title" class="category" :href="withBase(category.href)">
        <span>{{ category.count }} notes</span>
        <strong>{{ category.title }}</strong>
        <p>{{ category.text }}</p>
      </a>
    </section>

    <section class="notes" aria-label="추천 노트">
      <div class="section-head">
        <div>
          <div class="label">START HERE</div>
          <h2>처음이라면 여기서 시작하세요</h2>
        </div>
        <a :href="withBase('/garden/')">전체 노트 보기 →</a>
      </div>
      <a v-for="note in notes" :key="note.href" class="note-row" :href="withBase(note.href)">
        <span class="status" :class="{ seed: note.status === '새싹' }">{{ note.status }}</span>
        <strong>{{ note.title }}</strong>
        <span>{{ note.category }}</span>
      </a>
    </section>
  </main>
</template>

<style scoped>
.garden-home { width: min(1180px, calc(100% - 40px)); margin: 0 auto; padding: 28px 0 72px; }
.hero { position: relative; overflow: hidden; padding: 54px 8px 34px; }
.orb { position: absolute; border-radius: 50%; pointer-events: none; }
.orb-a { width: 340px; height: 340px; right: -110px; top: -150px; background: radial-gradient(circle, rgba(126,226,160,.34), transparent 68%); }
.orb-b { width: 300px; height: 300px; left: -120px; bottom: -170px; background: radial-gradient(circle, rgba(255,194,75,.34), transparent 68%); }
.hero > *:not(.orb) { position: relative; z-index: 1; }
.eyebrow { display: inline-flex; padding: 7px 11px; border: 1px solid #cdeeda; border-radius: 999px; background: #e9f7ec; color: #147a3d; font-size: 11px; font-weight: 900; letter-spacing: .16em; }
h1 { margin: 20px 0 18px; font-size: clamp(42px, 7vw, 76px); line-height: .98; letter-spacing: -.06em; color: #10231a; }
.green { color: #1d9a50; } .accent { color: #f0732f; }
.hero p { max-width: 620px; margin: 0; color: #5b6a60; font-size: 17px; line-height: 1.7; word-break: keep-all; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px; }
.button { display: inline-flex; align-items: center; border: 1px solid #ddd6c4; border-radius: 999px; background: #fff; color: #10231a; padding: 12px 17px; font: inherit; font-weight: 900; text-decoration: none; cursor: pointer; transition: transform .2s ease, box-shadow .2s ease; }
.button:hover { transform: translateY(-2px); box-shadow: 0 14px 30px rgba(16,35,26,.12); }
.button.primary { border-color: #10231a; background: #10231a; color: #fff; }
.button.subtle { background: transparent; }
.showcase { display: grid; grid-template-columns: 1.2fr .9fr; gap: 14px; }
.card { border: 1px solid rgba(16,35,26,.1); border-radius: 26px; background: rgba(255,255,255,.78); padding: 24px; box-shadow: 0 18px 42px rgba(16,35,26,.08); backdrop-filter: blur(14px); }
.label { color: #f0732f; font-size: 11px; font-weight: 950; letter-spacing: .16em; }
.green-label { color: #1d9a50; }
.card h2 { margin: 12px 0 10px; font-size: clamp(26px, 4vw, 38px); line-height: 1.15; letter-spacing: -.04em; color: #10231a; word-break: keep-all; }
.card p, .hint { color: #5b6a60; line-height: 1.65; }
.hint { margin: 10px 2px 0; font-size: 13px; }
.chips { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 18px; }
.chip { border-radius: 999px; background: #e9f7ec; color: #14532d; padding: 6px 9px; font-size: 11px; font-weight: 900; }
.chip.orange { background: #ffe8d6; color: #8a3b12; } .chip.amber { background: #fff0bd; color: #713f12; }
.marquee { display: flex; gap: 10px; overflow: hidden; padding: 18px 0 4px; color: #7a7568; font-size: 11px; font-weight: 900; letter-spacing: .13em; white-space: nowrap; }
.marquee span { border: 1px solid #e5e0d2; border-radius: 999px; background: rgba(255,255,255,.68); padding: 8px 11px; }
.categories { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 18px; }
.category { border: 1px solid rgba(16,35,26,.1); border-radius: 22px; background: rgba(255,255,255,.72); padding: 20px; color: #10231a; text-decoration: none; transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease; }
.category:hover { transform: translateY(-3px); border-color: rgba(29,154,80,.35); box-shadow: 0 16px 34px rgba(16,35,26,.1); }
.category span { color: #f0732f; font-size: 11px; font-weight: 900; letter-spacing: .12em; text-transform: uppercase; }
.category strong { display: block; margin: 10px 0 8px; font-size: 21px; letter-spacing: -.03em; }
.category p { margin: 0; color: #5b6a60; font-size: 14px; line-height: 1.6; word-break: keep-all; }
.notes { margin-top: 54px; }
.section-head { display: flex; justify-content: space-between; align-items: end; gap: 20px; margin-bottom: 12px; }
.section-head h2 { margin: 8px 0 0; font-size: clamp(28px, 4vw, 42px); letter-spacing: -.045em; color: #10231a; }
.section-head a { color: #147a3d; font-weight: 900; text-decoration: none; white-space: nowrap; }
.note-row { display: grid; grid-template-columns: 92px 1fr auto; gap: 14px; align-items: center; padding: 17px 4px; border-top: 1px solid rgba(16,35,26,.1); color: #10231a; text-decoration: none; transition: padding-left .2s ease, background .2s ease; }
.note-row:hover { padding-left: 12px; background: rgba(255,255,255,.55); }
.note-row strong { letter-spacing: -.025em; }
.note-row span:last-child { color: #7a7568; font-size: 13px; }
.status { color: #1d9a50; font-size: 12px; font-weight: 950; }
.status.seed { color: #b88600; }
:global(.dark) .garden-home h1, :global(.dark) .card h2, :global(.dark) .section-head h2, :global(.dark) .category, :global(.dark) .note-row { color: #f2f5ef; }
:global(.dark) .hero p, :global(.dark) .card p, :global(.dark) .category p { color: #b9c4bb; }
:global(.dark) .card, :global(.dark) .category { background: rgba(255,255,255,.055); border-color: rgba(255,255,255,.12); }
@media (max-width: 860px) { .showcase { grid-template-columns: 1fr; } .categories { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .garden-home { width: calc(100% - 28px); padding-top: 8px; } .hero { padding-top: 34px; } .categories { grid-template-columns: 1fr; } .note-row { grid-template-columns: 70px 1fr; } .note-row span:last-child { display: none; } .section-head { align-items: start; flex-direction: column; } }
@media (prefers-reduced-motion: reduce) { .button, .category, .note-row { transition: none; } }
</style>
