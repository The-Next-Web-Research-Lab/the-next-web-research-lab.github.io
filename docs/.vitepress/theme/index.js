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
  enhanceApp({ app }) {
    app.component('GardenHome', GardenHome)
    app.component('GardenExplorer', GardenExplorer)
  },
}
