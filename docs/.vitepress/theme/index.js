import { h } from 'vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import GardenHome from './components/GardenHome.vue'
import GardenExplorer from './components/GardenExplorer.vue'
import Backlinks from './components/Backlinks.vue'
import './custom.css'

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
