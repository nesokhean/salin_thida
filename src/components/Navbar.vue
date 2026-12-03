<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { Collapse } from 'bootstrap'
import { wedding } from '../data/wedding'

const { couple, navLinks } = wedding
const scrolled = ref(false)
const collapseEl = ref(null)

const groomInitial = couple.groom.english.charAt(0)
const brideInitial = couple.bride.english.charAt(0)

const updateScroll = () => {
  scrolled.value = window.scrollY > 50
}

const closeMenu = () => {
  if (!collapseEl.value) return
  const instance = Collapse.getInstance(collapseEl.value)
  if (instance) instance.hide()
}

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', updateScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
})
</script>

<template>
  <nav class="navbar navbar-expand-lg fixed-top site-nav" :class="{ 'is-scrolled': scrolled }">
    <div class="container">
      <a class="navbar-brand" href="#home" :aria-label="`${couple.groom.english} and ${couple.bride.english} wedding invitation`">
        <span class="brand-letter">{{ groomInitial }}</span>
        <span class="brand-heart">❤</span>
        <span class="brand-letter">{{ brideInitial }}</span>
      </a>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
        aria-controls="mainNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <i class="bi bi-list"></i>
      </button>

      <div id="mainNav" ref="collapseEl" class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto align-items-lg-center">
          <li v-for="link in navLinks" :key="link.href" class="nav-item">
            <a
              class="nav-link"
              :class="{ 'nav-link-cta': link.href === '#rsvp' }"
              :href="link.href"
              @click="closeMenu"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
