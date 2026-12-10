<script setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import FlowerPetals from './FlowerPetals.vue'
import GoldDivider from './GoldDivider.vue'
import GoldenParticles from './GoldenParticles.vue'
import LotusDecoration from './LotusDecoration.vue'
import { wedding } from '../data/wedding'

const remaining = reactive({ days: 0, hours: 0, minutes: 0, seconds: 0 })
const finished = ref(false)
let timer = null

const pad = (value) => String(value).padStart(2, '0')

const units = computed(() => [
  { value: pad(remaining.days), label: 'DAYS', kh: 'ថ្ងៃ' },
  { value: pad(remaining.hours), label: 'HOURS', kh: 'ម៉ោង' },
  { value: pad(remaining.minutes), label: 'MINUTES', kh: 'នាទី' },
  { value: pad(remaining.seconds), label: 'SECONDS', kh: 'វិនាទី' },
])

const tick = () => {
  const distance = new Date(wedding.countdownTarget).getTime() - Date.now()

  if (distance <= 0) {
    finished.value = true
    clearInterval(timer)
    return
  }

  remaining.days = Math.floor(distance / (1000 * 60 * 60 * 24))
  remaining.hours = Math.floor(distance / (1000 * 60 * 60)) % 24
  remaining.minutes = Math.floor(distance / (1000 * 60)) % 60
  remaining.seconds = Math.floor(distance / 1000) % 60
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)
})

onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section id="countdown" class="section countdown-section countdown-section--premium">
    <div class="countdown-glow" aria-hidden="true"></div>
    <FlowerPetals :count="10" variant="dark" />
    <GoldenParticles :count="26" variant="dark" />
    <LotusDecoration tone="light" class="countdown-lotus countdown-lotus--left" />
    <LotusDecoration tone="light" class="countdown-lotus countdown-lotus--right" />

    <div class="container position-relative">
      <div class="text-center mb-5" v-reveal:fade-in>
        <p class="countdown-eyebrow">
          <span></span>Counting Down To Forever<span></span>
        </p>
        <h2 class="countdown-title">Until We Say “I Do”</h2>
        <p class="khmer countdown-subtitle">រាប់ថយក្រោយរង់ចាំថ្ងៃសំណព្វរបស់ពួកយើង</p>

        <div class="countdown-date-plaque">
          <span class="countdown-date-label">Main Reception</span>
          <p class="countdown-date">{{ wedding.reception.dateEn }}</p>
          <p class="countdown-date-kh khmer">{{ wedding.reception.dateKh }}</p>
          <p class="countdown-time">{{ wedding.reception.time }} <span class="khmer">({{ wedding.reception.timeKh }})</span></p>
          <p class="countdown-lunar khmer">{{ wedding.weddingDates.lunarKh }}</p>
          <GoldDivider light class="countdown-divider" />
        </div>
      </div>

      <div v-if="!finished" class="countdown-grid">
        <div
          v-for="(unit, index) in units"
          :key="unit.label"
          class="countdown-card"
          v-reveal:zoom-in="{ delay: index * 80 }"
        >
          <div class="countdown-value">{{ unit.value }}</div>
          <div class="countdown-label">{{ unit.label }}</div>
          <div class="countdown-label-kh khmer">{{ unit.kh }}</div>
        </div>
      </div>

      <p v-else class="countdown-finished" aria-live="polite">
        Today is our special day <span class="heart">❤</span>
      </p>
    </div>
  </section>
</template>
