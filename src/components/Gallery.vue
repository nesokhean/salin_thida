<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { galleryPhotos } from '../data/wedding'

const activeIndex = ref(0)
const isOpen = ref(false)
const activePhoto = computed(() => galleryPhotos[activeIndex.value])

const openLightbox = (index) => {
  activeIndex.value = index
  isOpen.value = true
}

const closeLightbox = () => {
  isOpen.value = false
}

const nextPhoto = () => {
  activeIndex.value = (activeIndex.value + 1) % galleryPhotos.length
}

const prevPhoto = () => {
  activeIndex.value = (activeIndex.value - 1 + galleryPhotos.length) % galleryPhotos.length
}

const onKeydown = (event) => {
  if (!isOpen.value) return
  if (event.key === 'Escape') closeLightbox()
  if (event.key === 'ArrowRight') nextPhoto()
  if (event.key === 'ArrowLeft') prevPhoto()
}

watch(isOpen, (open) => {
  document.body.classList.toggle('no-scroll', open)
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
        title="Our Gallery"
        title-kh="វិចិត្រសាលរបស់ពួកយើង"
        description="A collection of quiet glances, joyful laughter and the little moments that led us here."
      />

      <div class="gallery-grid">
        <button
          v-for="(photo, index) in galleryPhotos"
          :key="photo.src"
          type="button"
          class="gallery-item"
          v-reveal="{ delay: (index % 3) * 70 }"
          :aria-label="`View photo: ${photo.caption}`"
          @click="openLightbox(index)"
        >
          <img :src="photo.src" :alt="photo.alt" loading="lazy" />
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
          v-if="isOpen"
          class="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          :aria-label="activePhoto.caption"
          @click.self="closeLightbox"
        >
          <button class="lightbox-btn lightbox-close" type="button" aria-label="Close gallery" @click="closeLightbox">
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
            <div class="lightbox-counter">{{ activeIndex + 1 }} / {{ galleryPhotos.length }}</div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
