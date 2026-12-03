<script setup>
import { computed } from 'vue'

const props = defineProps({
  count: { type: Number, default: 20 },
  variant: { type: String, default: 'gold' },
})

const particles = computed(() =>
  Array.from({ length: props.count }, (_, index) => {
    const duration = 6 + (index % 6) * 1.7

    return {
      id: index,
      style: {
        '--particle-left': `${(index * 29 + 7) % 100}%`,
        '--particle-top': `${(index * 43 + 5) % 100}%`,
        '--particle-size': `${2 + (index % 3)}px`,
        '--particle-delay': `${((index * 0.9) % 8).toFixed(2)}s`,
        '--particle-duration': `${duration}s`,
        '--particle-drift-x': `${(index % 2 === 0 ? 1 : -1) * (8 + ((index * 7) % 28))}px`,
        '--particle-drift-y': `${-12 - ((index * 5) % 30)}px`,
        '--particle-opacity': (0.28 + (index % 5) * 0.12).toFixed(2),
      },
    }
  }),
)
</script>

<template>
  <div class="golden-particles" :class="`golden-particles--${variant}`" aria-hidden="true">
    <span
      v-for="particle in particles"
      :key="particle.id"
      class="golden-particle"
      :style="particle.style"
    ></span>
  </div>
</template>

<style scoped>
.golden-particles {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
}

.golden-particle {
  position: absolute;
  top: var(--particle-top);
  left: var(--particle-left);
  width: var(--particle-size);
  height: var(--particle-size);
  border-radius: 50%;
  background: radial-gradient(circle, #fff8d9 0%, #e7c678 38%, rgba(194, 162, 95, 0) 72%);
  box-shadow: 0 0 10px rgba(228, 210, 169, 0.55);
  opacity: 0;
  animation: golden-float var(--particle-duration) ease-in-out infinite;
  animation-delay: calc(var(--particle-delay) * -1);
}

.golden-particles--dark .golden-particle {
  box-shadow: 0 0 12px rgba(228, 210, 169, 0.42);
}

@keyframes golden-float {
  0%,
  100% {
    opacity: 0;
    transform: translate3d(0, 0, 0) scale(0.7);
  }

  22%,
  76% {
    opacity: var(--particle-opacity);
  }

  50% {
    opacity: var(--particle-opacity);
    transform: translate3d(var(--particle-drift-x), var(--particle-drift-y), 0) scale(1.2);
  }
}
</style>
