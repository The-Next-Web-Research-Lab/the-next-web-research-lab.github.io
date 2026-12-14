import { h } from 'vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import GardenHome from './components/GardenHome.vue'
import GardenExplorer from './components/GardenExplorer.vue'
import Backlinks from './components/Backlinks.vue'
import gardenData from './garden-data.json'
import './custom.css'

function setupLinkPreview() {
  if (typeof window === 'undefined') return
  const notes = new Map(gardenData.notes.map((note) => [note.url, note]))
  const preview = document.createElement('div')
  preview.className = 'link-preview'
  preview.setAttribute('role', 'tooltip')
  document.body.appendChild(preview)

  document.addEventListener('mouseover', (event) => {
    const link = event.target.closest?.('a[href^="/"]')
    if (!link || link.closest('.garden-home, .explorer, .garden-links')) return
    const url = new URL(link.href).pathname.replace(/\.html$/, '')
    const note = notes.get(url) || notes.get(`${url}/`)
    if (!note) return
    const status = { seed: '씨앗', sprout: '새싹', evergreen: '상록수' }[note.status] || note.status
    preview.innerHTML = `<span>${status} · ${note.category}</span><strong></strong>`
    preview.querySelector('strong').textContent = note.title
    const rect = link.getBoundingClientRect()
    preview.style.left = `${Math.min(rect.left, window.innerWidth - 300)}px`
    preview.style.top = `${rect.bottom + 10}px`
    preview.classList.add('visible')
  })
  document.addEventListener('mouseout', (event) => {
    if (event.target.closest?.('a[href^="/"]')) preview.classList.remove('visible')
  })
}

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-after': () => h(Backlinks),
    })
  },
  enhanceApp({ app, router }) {
    app.component('GardenHome', GardenHome)
    app.component('GardenExplorer', GardenExplorer)
    if (typeof window !== 'undefined') {
      setupLinkPreview()
      const original = router.onBeforeRouteChange
      router.onBeforeRouteChange = async (to) => {
        if (original && await original(to) === false) return false
        if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          document.startViewTransition(() => {})
        }
      }
    }
  },
}
