<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { Collapse } from 'bootstrap'
import { wedding } from '../data/wedding'

const { couple, navLinks } = wedding
const scrolled = ref(false)
const collapseEl = ref(null)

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
      <a class="navbar-brand brand-logo" href="#home" :aria-label="`${couple.groom.english} and ${couple.bride.english} wedding invitation`">
        <span class="brand-logo-ornament" aria-hidden="true">
          <svg viewBox="0 0 64 28" xmlns="http://www.w3.org/2000/svg" focusable="false">
            <g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M32 24c0-6 4-9 9-13 2.5-2 4-4.2 4-7 0-1.8-1-3.2-2.6-3.2-2 0-3.4 1.8-3.4 4 0 1.6.8 3 2.2 3.8"/>
              <path d="M32 24c0-6-4-9-9-13-2.5-2-4-4.2-4-7 0-1.8 1-3.2 2.6-3.2 2 0 3.4 1.8 3.4 4 0 1.6-.8 3-2.2 3.8"/>
              <path d="M32 24V10"/>
              <path d="M24 23c-5 0-9-1.5-13-4.5M40 23c5 0 9-1.5 13-4.5"/>
              <path d="M14 20c-2.5-.5-4.8-1.8-7-3.5M50 20c2.5-.5 4.8-1.8 7-3.5"/>
              <path d="M20 8.5c-2-1.2-4.5-1.8-7.5-1.8M44 8.5c2-1.2 4.5-1.8 7.5-1.8"/>
              <circle cx="32" cy="8" r="1.2" fill="currentColor" stroke="none"/>
            </g>
          </svg>
        </span>
        <span class="brand-logo-text">មង្គលសិរី</span>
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
            <a class="nav-link" :href="link.href" @click="closeMenu">
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
