<script setup>
defineProps({
  tone: { type: String, default: 'gold' },
})
</script>

<template>
  <svg
    class="lotus-decoration"
    :class="`lotus-decoration--${tone}`"
    viewBox="0 0 200 120"
    fill="none"
    aria-hidden="true"
  >
    <g fill="currentColor">
      <path d="M100 108C65 103 34 84 20 55c30 7 58 25 80 53Z" opacity="0.46" />
      <path d="M100 108c35-5 66-24 80-53-30 7-58 25-80 53Z" opacity="0.46" />
      <path d="M100 108C73 95 52 72 42 43c24 16 44 38 58 65Z" opacity="0.7" />
      <path d="M100 108c27-13 48-36 58-65-24 16-44 38-58 65Z" opacity="0.7" />
      <path d="M100 109C81 86 72 60 78 28c12 19 19 44 22 81Z" opacity="0.58" />
      <path d="M100 109c19-23 28-49 22-81-12 19-19 44-22 81Z" opacity="0.58" />
      <path d="M100 108c9-26 10-53 0-86-10 33-9 60 0 86Z" opacity="0.9" />
      <ellipse cx="100" cy="110" rx="35" ry="2.8" opacity="0.4" />
    </g>
  </svg>
</template>

<style scoped>
.lotus-decoration {
  display: block;
  width: clamp(100px, 13vw, 190px);
  height: auto;
  color: var(--gold);
  opacity: 0.58;
  filter: drop-shadow(0 10px 22px rgba(62, 16, 25, 0.16));
}

.lotus-decoration--light {
  color: var(--gold-soft);
}

.lotus-decoration--dark {
  color: var(--burgundy-deep);
}
</style>
