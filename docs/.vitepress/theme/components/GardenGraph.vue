<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

const canvas = ref(null)
let frame = 0
let cleanup = () => {}

const home = [
  [0.5, 0.52], [0.18, 0.28], [0.82, 0.25], [0.22, 0.78], [0.8, 0.76], [0.5, 0.14],
]
const nodes = [
  { label: 'Frontend', href: '/fe-dev/javascript/', r: 19, bg: '#10231a', fg: '#ffffff' },
  { label: 'JavaScript', href: '/fe-dev/javascript/', r: 12, bg: '#dff5e5', fg: '#14532d' },
  { label: 'Web API', href: '/next-web-research/', r: 13, bg: '#fff0bd', fg: '#713f12' },
  { label: 'Good Code', href: '/fe-dev/good-code/', r: 12, bg: '#e9f7ec', fg: '#14532d' },
  { label: 'Performance', href: '/fe-dev/optimization/', r: 13, bg: '#ffe8d6', fg: '#8a3b12' },
  { label: 'Essay', href: '/essay/', r: 10, bg: '#ffffff', fg: '#10231a' },
].map((node, index) => ({ ...node, x: home[index][0], y: home[index][1], vx: 0, vy: 0 }))
const links = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 5], [2, 4]]
let drag = null
let moved = false

function shake() {
  nodes.forEach((node) => {
    node.vx += (Math.random() - 0.5) * 0.028
    node.vy += (Math.random() - 0.5) * 0.028
  })
}

onMounted(() => {
  const el = canvas.value
  const ctx = el.getContext('2d')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const resize = () => {
    const rect = el.getBoundingClientRect()
    const dpr = window.devicePixelRatio || 1
    el.width = rect.width * dpr
    el.height = rect.height * dpr
    return { width: rect.width, height: rect.height, dpr }
  }

  const draw = () => {
    const { width, height, dpr } = resize()
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)
    links.forEach(([a, b]) => {
      ctx.beginPath()
      ctx.moveTo(nodes[a].x * width, nodes[a].y * height)
      ctx.lineTo(nodes[b].x * width, nodes[b].y * height)
      ctx.strokeStyle = 'rgba(29,154,80,.34)'
      ctx.lineWidth = 1.5
      ctx.stroke()
    })
    nodes.forEach((node, index) => {
      if (drag !== index && !reduced) {
        node.x += node.vx
        node.y += node.vy
        node.vx *= 0.92
        node.vy *= 0.92
        node.x += (home[index][0] - node.x) * 0.014
        node.y += (home[index][1] - node.y) * 0.014
      }
      const x = node.x * width
      const y = node.y * height
      ctx.beginPath()
      ctx.arc(x, y, node.r, 0, Math.PI * 2)
      ctx.fillStyle = node.bg
      ctx.fill()
      ctx.strokeStyle = 'rgba(16,35,26,.14)'
      ctx.stroke()
      ctx.fillStyle = node.fg
      ctx.font = `800 ${index === 0 ? 11 : 9}px Pretendard, system-ui, sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(node.label, x, y + node.r + 13)
    })
    frame = requestAnimationFrame(draw)
  }

  const pointer = (event) => {
    const rect = el.getBoundingClientRect()
    return { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height }
  }
  const down = (event) => {
    const point = pointer(event)
    moved = false
    nodes.forEach((node, index) => {
      if (Math.hypot(node.x - point.x, node.y - point.y) < 0.1) drag = index
    })
    if (drag !== null) el.setPointerCapture(event.pointerId)
  }
  const move = (event) => {
    if (drag === null) return
    const point = pointer(event)
    moved = true
    nodes[drag].x = Math.max(0.07, Math.min(0.93, point.x))
    nodes[drag].y = Math.max(0.1, Math.min(0.9, point.y))
  }
  const up = () => {
    if (drag !== null && !moved) window.location.href = withBase(nodes[drag].href)
    drag = null
  }

  el.addEventListener('pointerdown', down)
  el.addEventListener('pointermove', move)
  el.addEventListener('pointerup', up)
  cleanup = () => {
    cancelAnimationFrame(frame)
    el.removeEventListener('pointerdown', down)
    el.removeEventListener('pointermove', move)
    el.removeEventListener('pointerup', up)
  }
  frame = requestAnimationFrame(draw)
})

onBeforeUnmount(() => cleanup())
defineExpose({ shake })
</script>

<template>
  <canvas ref="canvas" class="garden-graph" aria-label="노트 연결 지도" />
</template>

<style scoped>
.garden-graph {
  display: block;
  width: 100%;
  height: 210px;
  border-radius: 18px;
  background:
    radial-gradient(circle at 50% 45%, rgba(53, 199, 89, .14), transparent 44%),
    #fffdf7;
  touch-action: none;
  cursor: grab;
}
.garden-graph:active { cursor: grabbing; }
</style>
