<script setup>
import { computed } from 'vue'

const props = defineProps({
  count: { type: Number, default: 12 },
  variant: { type: String, default: 'gold' },
})

const petals = computed(() =>
  Array.from({ length: props.count }, (_, index) => ({
    id: index,
    style: {
      '--petal-left': `${(index * 37 + 9) % 100}%`,
      '--petal-delay': `${(index * 1.8 + (index % 4) * 0.7).toFixed(2)}s`,
      '--petal-duration': `${9 + (index % 7) * 1.6}s`,
      '--petal-size': `${7 + (index % 5) * 2.5}px`,
      '--petal-drift': `${(index % 2 === 0 ? 1 : -1) * (24 + ((index * 11) % 90))}px`,
      '--petal-rotate': `${(index * 53) % 360}deg`,
      '--petal-opacity': (0.38 + (index % 4) * 0.14).toFixed(2),
    },
  })),
)
</script>

<template>
  <div class="flower-petals" :class="`flower-petals--${variant}`" aria-hidden="true">
    <span v-for="petal in petals" :key="petal.id" class="flower-petal" :style="petal.style"></span>
  </div>
</template>

<style scoped>
.flower-petals {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
}

.flower-petal {
  position: absolute;
  top: -10%;
  left: var(--petal-left);
  width: var(--petal-size);
  height: calc(var(--petal-size) * 1.35);
  border-radius: 62% 12% 62% 18%;
  background: linear-gradient(145deg, #f3e6f7, #c9abd9 55%, #9a77b5);
  opacity: 0;
  transform: rotate(var(--petal-rotate));
  animation: petal-fall var(--petal-duration) linear infinite;
  animation-delay: calc(var(--petal-delay) * -1);
  filter: drop-shadow(0 2px 4px rgba(60, 37, 72, 0.18));
}

.flower-petals--intro .flower-petal {
  background: linear-gradient(145deg, #fdf2cf, #d8b6e4 58%, #a077bd);
  box-shadow: 0 0 8px rgba(228, 210, 169, 0.2);
}

.flower-petals--dark .flower-petal {
  background: linear-gradient(145deg, #efe0f6, #b791cc);
}

@keyframes petal-fall {
  0% {
    opacity: 0;
    transform: translate3d(0, -8vh, 0) rotate(var(--petal-rotate));
  }

  10%,
  88% {
    opacity: var(--petal-opacity);
  }

  100% {
    opacity: 0;
    transform: translate3d(var(--petal-drift), 112vh, 0) rotate(calc(var(--petal-rotate) + 240deg));
  }
}
</style>
