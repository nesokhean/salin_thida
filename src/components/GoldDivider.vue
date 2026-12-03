<script setup>
defineProps({
  light: { type: Boolean, default: false },
})
</script>

<template>
  <div class="gold-divider" :class="{ 'is-light': light }" aria-hidden="true">
    <span class="gold-divider__line"></span>
    <span class="gold-divider__diamond"></span>
    <svg class="gold-divider__lotus" viewBox="0 0 56 32" fill="none">
      <path
        d="M28 3c2.3 5 5 7.3 8.8 7.8-3 2.9-4.2 6.2-3.5 10.2-3-1.4-5.6-1.3-8.1.4-2.5-1.7-5.1-1.8-8.1-.4.7-4-.5-7.3-3.5-10.2C17.4 10.3 20.1 8 22.4 3c1.4 2.9 3.2 4.4 5.1 4.4S26.6 5.9 28 3Z"
        fill="currentColor"
        fill-opacity="0.22"
        stroke="currentColor"
        stroke-width="1"
        stroke-linejoin="round"
      />
      <path d="M5 16h9M42 16h9" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
    </svg>
    <span class="gold-divider__diamond"></span>
    <span class="gold-divider__line"></span>
  </div>
</template>

<style scoped>
.gold-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  width: min(300px, 100%);
  color: var(--gold-deep);
}

.gold-divider.is-light {
  color: var(--gold-soft);
}

.gold-divider__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, currentColor);
  opacity: 0.55;
}

.gold-divider__line:last-child {
  background: linear-gradient(90deg, currentColor, transparent);
}

.gold-divider__diamond {
  width: 5px;
  height: 5px;
  flex: 0 0 auto;
  border: 1px solid currentColor;
  transform: rotate(45deg);
}

.gold-divider__lotus {
  width: 52px;
  height: auto;
  flex: 0 0 auto;
  filter: drop-shadow(0 0 8px rgba(194, 162, 95, 0.24));
}
</style>
