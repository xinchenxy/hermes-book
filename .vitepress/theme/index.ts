import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import Mermaid from 'vitepress-plugin-mermaid/Mermaid.vue'
import './mermaid-zoom.css'

// Force vite to bundle this module - dynamic import in enhanceApp
const zoomModule = () => import('./mermaid-zoom-init')

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router }: any) {
    app.component('Mermaid', Mermaid)

    // Register zoom after each route change (client only)
    if (typeof window !== 'undefined') {
      // Initial load
      const init = () => {
        zoomModule().then(m => {
          m.initMermaidZoom()
        })
      }

      // Wait for page to be ready
      if (document.readyState === 'complete') {
        setTimeout(init, 500)
      } else {
        window.addEventListener('load', () => setTimeout(init, 500))
      }

      // Re-add hints on SPA navigation
      if (router) {
        router.onAfterRouteChanged = (to: string) => {
          setTimeout(() => {
            document.querySelectorAll('.mermaid').forEach((el) => {
              if (el.querySelector('.mermaid-zoom-hint')) return
              el.classList.add('mermaid-wrapper')
              const hint = document.createElement('span')
              hint.className = 'mermaid-zoom-hint'
              hint.textContent = '🔍 点击放大'
              el.appendChild(hint)
            })
          }, 1500)
        }
      }
    }
  },
} as any
