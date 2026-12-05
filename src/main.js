import { createApp } from 'vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './style.css'
import App from './App.vue'
import { isAdminRoute, isGuestRoute } from './router'

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
)

const initialPath = window.location.hash.startsWith('#/')
  ? window.location.hash.slice(1)
  : window.location.pathname
const isAdminPage = isAdminRoute(initialPath)
const isGuestPage = isGuestRoute(initialPath)

if (!isAdminPage && isGuestPage) {
  document.body.classList.add('invitation-locked', 'intro-active')
} else {
  document.body.classList.remove('invitation-locked', 'intro-active', 'invitation-opened')
}

const app = createApp(App)

app.directive('reveal', {
  mounted(el, binding) {
    const variant = binding.value?.variant || binding.arg || 'fade-up'

    if (prefersReducedMotion) {
      el.classList.add('is-visible')
      return
    }

    el.classList.add('reveal', `reveal--${variant}`)
    const delay = binding.value?.delay ?? 0
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)
    revealObserver.observe(el)
  },
  unmounted(el) {
    revealObserver.unobserve(el)
  },
})

app.mount('#app')
