<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { wedding } from '../data/wedding'

const photos = wedding.gallery
const activeIndex = ref(0)
const isOpen = ref(false)
const closeButton = ref(null)
let lastFocused = null

const activePhoto = computed(() => photos[activeIndex.value])

const openLightbox = async (index) => {
  activeIndex.value = index
  isOpen.value = true
  await nextTick()
  closeButton.value?.focus()
}

const closeLightbox = () => {
  isOpen.value = false
}

const nextPhoto = () => {
  activeIndex.value = (activeIndex.value + 1) % photos.length
}

const prevPhoto = () => {
  activeIndex.value = (activeIndex.value - 1 + photos.length) % photos.length
}

const onKeydown = (event) => {
  if (!isOpen.value) return

  if (event.key === 'Escape') closeLightbox()
  if (event.key === 'ArrowRight') nextPhoto()
  if (event.key === 'ArrowLeft') prevPhoto()
}

watch(isOpen, async (open) => {
  document.body.classList.toggle('no-scroll', open)

  if (open) {
    lastFocused = document.activeElement
    return
  }

  await nextTick()
  lastFocused?.focus?.()
  lastFocused = null
})

onMounted(() => window.addEventListener('keydown', onKeydown))

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.classList.remove('no-scroll')
})
</script>

<template>
  <section id="gallery" class="section section--cream section-pattern">
    <div class="container">
      <SectionHeading
        eyebrow="Moments"
        title="PRE-WEDDING GALLERY"
        title-kh="វិចិត្រសាលរូបថតមុនអាពាហ៍ពិពាហ៍"
        description="A collection of quiet glances, joyful laughter and the little moments that led us here."
      />

      <div class="gallery-grid">
        <button
          v-for="(photo, index) in photos"
          :key="photo.src"
          type="button"
          class="gallery-item"
          :class="{ 'gallery-item--featured': photo.featured }"
          v-reveal="{ delay: (index % 3) * 70, variant: photo.featured ? 'zoom-in' : 'fade-in' }"
          :aria-label="`View photo: ${photo.caption}`"
          @click="openLightbox(index)"
        >
          <img :src="photo.src" :alt="photo.alt" loading="lazy" decoding="async" />
          <span class="gallery-overlay">
            <span class="gallery-caption">{{ photo.caption }}</span>
            <span class="gallery-zoom"><i class="bi bi-arrows-fullscreen"></i></span>
          </span>
        </button>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="isOpen && activePhoto"
          class="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          :aria-label="activePhoto.caption"
          @click.self="closeLightbox"
        >
          <button
            ref="closeButton"
            class="lightbox-btn lightbox-close"
            type="button"
            aria-label="Close gallery"
            @click="closeLightbox"
          >
            <i class="bi bi-x-lg"></i>
          </button>
          <button class="lightbox-btn lightbox-prev" type="button" aria-label="Previous photo" @click="prevPhoto">
            <i class="bi bi-chevron-left"></i>
          </button>
          <button class="lightbox-btn lightbox-next" type="button" aria-label="Next photo" @click="nextPhoto">
            <i class="bi bi-chevron-right"></i>
          </button>

          <div class="lightbox-content" @click.stop>
            <img class="lightbox-image" :src="activePhoto.src" :alt="activePhoto.alt" />
            <div class="lightbox-caption">{{ activePhoto.caption }}</div>
            <div class="lightbox-counter">{{ activeIndex + 1 }} / {{ photos.length }}</div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
