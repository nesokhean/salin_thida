<script setup>
defineProps({
  light: { type: Boolean, default: false },
  small: { type: Boolean, default: false },
})
</script>

<template>
  <div class="khmer-ornament" :class="{ 'is-light': light, 'is-small': small }" aria-hidden="true">
    <span class="khmer-ornament__line"></span>
    <svg class="khmer-ornament__mark" viewBox="0 0 96 32" fill="none">
      <path
        d="M48 4c2.9 5.4 6.4 7.8 11.2 8.2-3.9 3.1-5.4 6.8-4.7 11.5-3.7-1.5-6.6-1.4-9.8.5-3.2-1.9-6.1-2-9.8-.5.7-4.7-.8-8.4-4.7-11.5C35.1 11.8 38.6 9.4 41.5 4c1.7 3.2 3.8 4.9 6.2 4.9S46.3 7.2 48 4Z"
        fill="currentColor"
        fill-opacity="0.16"
        stroke="currentColor"
        stroke-width="1.1"
        stroke-linejoin="round"
      />
      <path
        d="M8 16c5.3 0 8.7-1.5 11.2-5.2 2.5 3.7 5.9 5.2 11.2 5.2M88 16c-5.3 0-8.7-1.5-11.2-5.2-2.5 3.7-5.9 5.2-11.2 5.2M13 16c3.1 0 5.1-.9 6.6-3M83 16c-3.1 0-5.1-.9-6.6-3"
        stroke="currentColor"
        stroke-width="1.1"
        stroke-linecap="round"
      />
      <path d="M48 25.5v3M44 27h8" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
      <circle cx="48" cy="27" r="1.4" fill="currentColor" />
    </svg>
    <span class="khmer-ornament__line"></span>
  </div>
</template>

<style scoped>
.khmer-ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  width: min(220px, 100%);
  color: var(--gold-deep);
}

.khmer-ornament.is-light {
  color: var(--gold-soft);
}

.khmer-ornament__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, currentColor);
  opacity: 0.55;
}

.khmer-ornament__line:last-child {
  background: linear-gradient(90deg, currentColor, transparent);
}

.khmer-ornament__mark {
  flex: 0 0 auto;
  width: 68px;
  height: auto;
  filter: drop-shadow(0 0 9px rgba(194, 162, 95, 0.28));
}

.khmer-ornament.is-small .khmer-ornament__mark {
  width: 48px;
}

@media (max-width: 575.98px) {
  .khmer-ornament {
    width: min(180px, 100%);
  }

  .khmer-ornament__mark {
    width: 56px;
  }
}
</style>
