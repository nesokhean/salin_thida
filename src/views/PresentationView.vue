<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import GoldDivider from '../components/GoldDivider.vue'
import GoldenParticles from '../components/GoldenParticles.vue'
import KhmerWeddingFrame from '../components/KhmerWeddingFrame.vue'
import LotusDecoration from '../components/LotusDecoration.vue'
import { wedding } from '../data/wedding'
import { homePath, navigateTo } from '../router'

const { couple, hero, location, reception, weddingDates, hashtag } = wedding

const slideImages = [
  ...new Set([hero.image, ...wedding.gallery.map((photo) => photo.src).filter(Boolean)]),
]
const activeSlide = ref(0)
const fullscreenSupported = ref(false)
const isFullscreen = ref(false)

let slideTimer = null
let reduceMotion = false

const currentSlide = computed(() => slideImages[activeSlide.value] || hero.image)

const stopSlides = () => {
  clearInterval(slideTimer)
  slideTimer = null
}

const startSlides = () => {
  stopSlides()
  if (reduceMotion || slideImages.length < 2) return

  slideTimer = setInterval(() => {
    activeSlide.value = (activeSlide.value + 1) % slideImages.length
  }, 7000)
}

const syncFullscreen = () => {
  isFullscreen.value = Boolean(document.fullscreenElement)
}

const toggleFullscreen = async () => {
  if (!fullscreenSupported.value) return

  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen()
    } else {
      await document.documentElement.requestFullscreen()
    }
  } catch {
    fullscreenSupported.value = false
  }
}

const goHome = () => navigateTo('/')

onMounted(() => {
  document.title = `${couple.groom.fullNameEn || couple.groom.english} & ${couple.bride.fullNameEn || couple.bride.english} | Wedding Presentation`
  document.body.classList.remove(
    'admin-page-active',
    'guest-page-active',
    'invitation-locked',
    'intro-active',
    'invitation-opened',
  )
  document.body.classList.add('presentation-page-active')

  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  fullscreenSupported.value = Boolean(
    document.fullscreenEnabled && document.documentElement.requestFullscreen,
  )
  syncFullscreen()
  document.addEventListener('fullscreenchange', syncFullscreen)
  startSlides()
})

onBeforeUnmount(() => {
  stopSlides()
  document.removeEventListener('fullscreenchange', syncFullscreen)
  document.body.classList.remove('presentation-page-active')
})
</script>

<template>
  <main class="presentation-page">
    <div class="presentation-backdrop" aria-hidden="true">
      <Transition name="presentation-fade">
        <img :key="currentSlide" class="presentation-slide" :src="currentSlide" alt="" />
      </Transition>
      <div class="presentation-scrim"></div>
      <div class="presentation-pattern"></div>
    </div>

    <KhmerWeddingFrame />
    <GoldenParticles :count="24" />
    <LotusDecoration tone="light" class="presentation-lotus presentation-lotus--left" />
    <LotusDecoration tone="light" class="presentation-lotus presentation-lotus--right" />

    <nav class="presentation-controls" aria-label="Presentation controls">
      <a class="presentation-control" :href="homePath" @click.prevent="goHome">
        <i class="bi bi-arrow-left" aria-hidden="true"></i>
        <span>Back to Invitation</span>
      </a>

      <button
        v-if="fullscreenSupported"
        class="presentation-control presentation-control--primary"
        type="button"
        @click="toggleFullscreen"
      >
        <i
          class="bi"
          :class="isFullscreen ? 'bi-fullscreen-exit' : 'bi-arrows-fullscreen'"
          aria-hidden="true"
        ></i>
        <span>{{ isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen' }}</span>
      </button>
    </nav>

    <section class="presentation-content" aria-labelledby="presentation-title">
      <p class="presentation-kicker khmer-display">អាពាហ៍ពិពាហ៍</p>
      <p class="presentation-eyebrow">OUR WEDDING CELEBRATION</p>

      <h1 id="presentation-title" class="presentation-names">
        <span>{{ couple.groom.english }}</span>
        <span class="presentation-heart" aria-hidden="true"><i class="bi bi-heart-fill"></i></span>
        <span>{{ couple.bride.english }}</span>
      </h1>

      <p class="presentation-names-kh khmer-display">
        {{ couple.groom.khmer }} <span aria-hidden="true">❤</span> {{ couple.bride.khmer }}
      </p>

      <GoldDivider light class="presentation-divider" />

      <p class="presentation-date">{{ hero.dateEn }}</p>
      <p class="presentation-date-kh khmer">{{ hero.dateKh }}</p>
      <p class="presentation-lunar khmer">{{ hero.lunarKh }}</p>

      <div class="presentation-detail-grid">
        <article class="presentation-detail">
          <i class="bi bi-calendar-heart" aria-hidden="true"></i>
          <p class="presentation-detail-label">Main Reception</p>
          <p class="presentation-detail-main">{{ reception.dateEn }}</p>
          <p class="presentation-detail-main">{{ reception.time }}</p>
          <p class="presentation-detail-kh khmer">{{ reception.dateKh }}</p>
          <p class="presentation-detail-kh khmer">{{ reception.timeKh }}</p>
        </article>

        <article class="presentation-detail">
          <i class="bi bi-geo-alt" aria-hidden="true"></i>
          <p class="presentation-detail-label">Wedding Venue</p>
          <p class="presentation-detail-main">{{ location.venueEn }}</p>
          <p class="presentation-detail-kh khmer">{{ location.venue }}</p>
          <p class="presentation-detail-kh khmer">{{ location.khmer }}</p>
          <p class="presentation-detail-en">{{ location.english }}</p>
        </article>
      </div>

      <div class="presentation-days" aria-label="Wedding ceremony dates">
        <div class="presentation-day">
          <span class="presentation-day-label">Day 1</span>
          <p>{{ weddingDates.day1.dayLabelEn }}</p>
          <p class="khmer">{{ weddingDates.day1.dayLabelKh }}</p>
        </div>
        <div class="presentation-day">
          <span class="presentation-day-label">Day 2</span>
          <p>{{ weddingDates.day2.dayLabelEn }}</p>
          <p class="khmer">{{ weddingDates.day2.dayLabelKh }}</p>
        </div>
      </div>

      <p class="presentation-hashtag">{{ hashtag }}</p>
    </section>

    <p class="presentation-hint">
      <i class="bi bi-tv" aria-hidden="true"></i>
      <span>{{ isFullscreen ? 'Press Esc to leave fullscreen' : 'Use fullscreen for TV or projector' }}</span>
    </p>
  </main>
</template>

<style scoped>
.presentation-page {
  position: relative;
  display: grid;
  place-items: center;
  height: 100vh;
  height: 100dvh;
  min-height: 100vh;
  min-height: 100dvh;
  padding: clamp(4.6rem, 8vh, 7rem) clamp(1rem, 4vw, 4rem) clamp(3.2rem, 6vh, 5rem);
  overflow: hidden;
  background: #250309;
  color: #fff9f0;
  isolation: isolate;
}

.presentation-backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}

.presentation-slide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 32%;
  opacity: 0.3;
  filter: saturate(0.72) contrast(1.04);
  transform: scale(1.035);
}

.presentation-scrim {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% 42%, rgba(141, 27, 43, 0.16), rgba(37, 3, 9, 0.88) 68%),
    linear-gradient(180deg, rgba(37, 3, 9, 0.84) 0%, rgba(101, 13, 25, 0.36) 42%, rgba(37, 3, 9, 0.96) 100%);
}

.presentation-pattern {
  position: absolute;
  inset: 0;
  background-image: url('../assets/khmer-pattern.svg');
  background-size: 220px 220px;
  opacity: 0.1;
  mix-blend-mode: screen;
}

.presentation-fade-enter-active,
.presentation-fade-leave-active {
  transition: opacity 1.4s ease;
}

.presentation-fade-enter-from,
.presentation-fade-leave-to {
  opacity: 0;
}

.presentation-lotus {
  position: absolute;
  bottom: 3vh;
  z-index: 1;
  width: clamp(120px, 18vw, 250px);
  opacity: 0.42;
  pointer-events: none;
}

.presentation-lotus--left {
  left: -2vw;
  transform: rotate(-8deg);
}

.presentation-lotus--right {
  right: -2vw;
  transform: scaleX(-1) rotate(-8deg);
}

.presentation-controls {
  position: absolute;
  top: clamp(1rem, 2vw, 1.5rem);
  left: clamp(1rem, 2vw, 1.5rem);
  right: clamp(1rem, 2vw, 1.5rem);
  z-index: 6;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  pointer-events: none;
}

.presentation-control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 42px;
  padding: 0.62rem 1rem;
  border: 1px solid rgba(231, 209, 155, 0.4);
  border-radius: 999px;
  background: rgba(37, 3, 9, 0.64);
  color: #e7d19b;
  font-family: var(--font-sans);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-decoration: none;
  text-transform: uppercase;
  box-shadow: 0 12px 30px rgba(14, 2, 6, 0.26);
  backdrop-filter: blur(10px);
  pointer-events: auto;
  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease;
}

.presentation-control:hover,
.presentation-control:focus-visible {
  border-color: rgba(231, 209, 155, 0.8);
  background: rgba(101, 13, 25, 0.82);
  color: #fff9f0;
  outline: none;
  transform: translateY(-1px);
}

.presentation-control:active {
  transform: translateY(1px);
}

.presentation-control--primary {
  border-color: rgba(255, 249, 240, 0.42);
  background: linear-gradient(135deg, #f7e3a8 0%, #e7d19b 44%, #b58a3a 100%);
  color: #3a0711;
}

.presentation-control--primary:hover,
.presentation-control--primary:focus-visible {
  background: linear-gradient(135deg, #fff0bf 0%, #edd9a5 44%, #c49a4a 100%);
  color: #2b050c;
}

.presentation-content {
  position: relative;
  z-index: 4;
  display: grid;
  justify-items: center;
  width: min(1120px, 100%);
  text-align: center;
}

.presentation-kicker {
  margin: 0 0 0.35rem;
  color: #e7d19b;
  font-size: clamp(1.25rem, 2.4vw, 2rem);
  line-height: 1.9;
  text-shadow: 0 4px 28px rgba(14, 2, 6, 0.52);
}

.presentation-eyebrow {
  margin: 0 0 clamp(0.9rem, 2.2vh, 1.4rem);
  color: rgba(255, 249, 240, 0.7);
  font-family: var(--font-sans);
  font-size: clamp(0.62rem, 1vw, 0.78rem);
  font-weight: 500;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.presentation-names {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.2em 0.55em;
  margin: 0;
  color: #fff9f0;
  font-family: var(--font-serif);
  font-size: clamp(2.5rem, 6.6vw, 6.3rem);
  font-weight: 500;
  letter-spacing: 0.14em;
  line-height: 0.98;
  text-shadow: 0 10px 44px rgba(14, 2, 6, 0.58);
}

.presentation-heart {
  color: #e7d19b;
  font-size: 0.42em;
  transform: translateY(-0.04em);
}

.presentation-names-kh {
  margin: clamp(0.7rem, 1.6vh, 1rem) 0 0;
  color: #e7d19b;
  font-size: clamp(1.05rem, 2.2vw, 1.8rem);
  line-height: 1.9;
}

.presentation-names-kh span {
  font-size: 0.66em;
  opacity: 0.9;
}

.presentation-divider {
  width: min(360px, 72vw);
  margin: clamp(1rem, 2.2vh, 1.55rem) 0;
}

.presentation-date {
  margin: 0;
  color: #fff9f0;
  font-family: var(--font-serif);
  font-size: clamp(1.15rem, 2.2vw, 1.85rem);
  letter-spacing: 0.13em;
}

.presentation-date-kh {
  margin: 0.38rem 0 0;
  color: #e7d19b;
  font-size: clamp(0.9rem, 1.5vw, 1.15rem);
  line-height: 1.95;
}

.presentation-lunar {
  margin: 0.3rem 0 0;
  color: rgba(255, 249, 240, 0.65);
  font-size: clamp(0.78rem, 1.2vw, 0.98rem);
  line-height: 1.95;
}

.presentation-detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.8rem, 2vw, 1.4rem);
  width: min(900px, 100%);
  margin: clamp(1.25rem, 3vh, 2rem) 0 0;
}

.presentation-detail {
  display: grid;
  justify-items: center;
  align-content: start;
  min-width: 0;
  padding: clamp(1rem, 2.2vw, 1.5rem);
  border: 1px solid rgba(231, 209, 155, 0.3);
  border-radius: 4px;
  background: linear-gradient(180deg, rgba(101, 13, 25, 0.66), rgba(37, 3, 9, 0.62));
  box-shadow: 0 20px 50px rgba(14, 2, 6, 0.28);
  backdrop-filter: blur(8px);
}

.presentation-detail > i {
  margin-bottom: 0.45rem;
  color: #e7d19b;
  font-size: clamp(1.1rem, 1.8vw, 1.45rem);
}

.presentation-detail-label {
  margin: 0 0 0.55rem;
  color: #e7d19b;
  font-family: var(--font-sans);
  font-size: clamp(0.58rem, 0.9vw, 0.7rem);
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.presentation-detail-main {
  margin: 0;
  color: #fff9f0;
  font-family: var(--font-serif);
  font-size: clamp(1rem, 1.7vw, 1.35rem);
  line-height: 1.4;
  overflow-wrap: break-word;
}

.presentation-detail-kh {
  margin: 0.28rem 0 0;
  color: rgba(255, 249, 240, 0.84);
  font-size: clamp(0.78rem, 1.1vw, 0.94rem);
  line-height: 1.9;
  overflow-wrap: break-word;
}

.presentation-detail-en {
  margin: 0.4rem 0 0;
  color: rgba(255, 249, 240, 0.58);
  font-size: clamp(0.7rem, 0.92vw, 0.8rem);
  line-height: 1.6;
}

.presentation-days {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: clamp(0.7rem, 1.6vw, 1.15rem);
  width: min(900px, 100%);
  margin-top: clamp(0.9rem, 2vh, 1.35rem);
}

.presentation-day {
  flex: 1 1 260px;
  min-width: 0;
  padding: 0.7rem 0.9rem;
  border-top: 1px solid rgba(231, 209, 155, 0.28);
  color: rgba(255, 249, 240, 0.78);
  font-size: clamp(0.72rem, 1vw, 0.84rem);
  line-height: 1.65;
}

.presentation-day-label {
  display: block;
  margin-bottom: 0.2rem;
  color: #e7d19b;
  font-family: var(--font-sans);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.presentation-day p {
  margin: 0;
}

.presentation-day .khmer {
  color: rgba(255, 249, 240, 0.6);
  line-height: 1.9;
}

.presentation-hashtag {
  margin: clamp(0.9rem, 2vh, 1.35rem) 0 0;
  color: #e7d19b;
  font-family: var(--font-serif);
  font-size: clamp(0.95rem, 1.5vw, 1.2rem);
  letter-spacing: 0.14em;
}

.presentation-hint {
  position: absolute;
  right: clamp(1rem, 2vw, 1.5rem);
  bottom: clamp(0.9rem, 2vh, 1.35rem);
  z-index: 5;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0;
  color: rgba(255, 249, 240, 0.48);
  font-family: var(--font-sans);
  font-size: 0.68rem;
  letter-spacing: 0.04em;
}

.presentation-hint i {
  color: #e7d19b;
}

@media (max-width: 767.98px) {
  .presentation-page {
    align-items: start;
    height: auto;
    padding-top: 5.6rem;
    overflow: visible;
  }

  .presentation-names {
    font-size: clamp(2.15rem, 11vw, 3.3rem);
    letter-spacing: 0.08em;
  }

  .presentation-names span:not(.presentation-heart) {
    flex: 1 1 100%;
  }

  .presentation-heart {
    font-size: 0.36em;
  }

  .presentation-detail-grid {
    grid-template-columns: 1fr;
  }

  .presentation-days {
    flex-direction: column;
    gap: 0.45rem;
  }

  .presentation-day {
    flex-basis: auto;
  }

  .presentation-hint {
    display: none;
  }

  .presentation-lotus {
    opacity: 0.22;
  }
}

@media (max-width: 575.98px) {
  .presentation-controls {
    justify-content: center;
  }

  .presentation-control {
    flex: 1 1 auto;
    min-height: 40px;
    padding: 0.56rem 0.85rem;
    font-size: 0.64rem;
  }

  .presentation-kicker {
    font-size: 1.15rem;
  }

  .presentation-eyebrow {
    letter-spacing: 0.2em;
  }

  .presentation-date {
    font-size: 1rem;
    letter-spacing: 0.08em;
  }

  .presentation-detail {
    padding: 0.9rem 0.8rem;
  }
}

@media (max-width: 379.98px) {
  .presentation-page {
    padding-top: 7.25rem;
  }
}

@media (max-height: 1100px) and (min-width: 768px) {
  .presentation-page {
    padding-top: clamp(4rem, 6vh, 5rem);
    padding-bottom: clamp(2rem, 4vh, 3rem);
  }

  .presentation-kicker {
    margin-bottom: 0.2rem;
    font-size: clamp(1.15rem, 1.8vw, 1.65rem);
    line-height: 1.6;
  }

  .presentation-eyebrow {
    margin-bottom: clamp(0.5rem, 1.2vh, 0.85rem);
  }

  .presentation-names-kh {
    margin-top: 0.5rem;
    line-height: 1.65;
  }

  .presentation-divider {
    margin: clamp(0.55rem, 1.2vh, 0.85rem) 0;
  }

  .presentation-date {
    font-size: clamp(1.05rem, 1.8vw, 1.55rem);
  }

  .presentation-detail-grid {
    margin-top: clamp(0.75rem, 1.6vh, 1rem);
  }

  .presentation-detail {
    padding: clamp(0.8rem, 1.4vw, 1.1rem);
  }

  .presentation-days {
    margin-top: clamp(0.55rem, 1.2vh, 0.8rem);
  }

  .presentation-hashtag {
    margin-top: clamp(0.55rem, 1.2vh, 0.8rem);
  }
}

@media (max-height: 860px) and (min-width: 768px) {
  .presentation-days,
  .presentation-hashtag {
    display: none;
  }

  .presentation-detail-grid {
    margin-top: clamp(0.65rem, 1.4vh, 0.9rem);
  }

  .presentation-page {
    padding-top: 4rem;
    padding-bottom: 2rem;
  }
}

@media (max-height: 760px) and (min-width: 992px) {
  .presentation-page {
    padding-top: 3.5rem;
    padding-bottom: 1.5rem;
  }

  .presentation-detail-grid {
    margin-top: 0.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .presentation-fade-enter-active,
  .presentation-fade-leave-active {
    transition: none;
  }
}
</style>
