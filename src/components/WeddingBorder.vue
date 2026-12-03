<script setup>
defineProps({
  tone: { type: String, default: 'light' },
})
</script>

<template>
  <div class="wedding-border" :class="`wedding-border--${tone}`" aria-hidden="true">
    <span class="wedding-border__corner wedding-border__corner--tl"></span>
    <span class="wedding-border__corner wedding-border__corner--tr"></span>
    <span class="wedding-border__corner wedding-border__corner--bl"></span>
    <span class="wedding-border__corner wedding-border__corner--br"></span>
    <span class="wedding-border__mid wedding-border__mid--top"></span>
    <span class="wedding-border__mid wedding-border__mid--bottom"></span>
  </div>
</template>

<style scoped>
.wedding-border {
  position: absolute;
  inset: clamp(12px, 2.4vw, 26px);
  z-index: 0;
  pointer-events: none;
  color: var(--gold-soft);
}

.wedding-border--gold {
  color: var(--gold);
}

.wedding-border--burgundy {
  color: var(--burgundy);
}

.wedding-border::before,
.wedding-border::after {
  content: '';
  position: absolute;
  pointer-events: none;
}

.wedding-border::before {
  inset: 0;
  border: 1px solid currentColor;
  opacity: 0.42;
}

.wedding-border::after {
  inset: 6px;
  border: 1px solid currentColor;
  opacity: 0.16;
}

.wedding-border__corner {
  position: absolute;
  width: clamp(34px, 5vw, 62px);
  height: clamp(34px, 5vw, 62px);
  border-color: currentColor;
  border-style: solid;
  opacity: 0.9;
}

.wedding-border__corner::after {
  content: '';
  position: absolute;
  width: 6px;
  height: 6px;
  background: currentColor;
  transform: rotate(45deg);
}

.wedding-border__corner--tl {
  top: 0;
  left: 0;
  border-width: 2px 0 0 2px;
}

.wedding-border__corner--tl::after {
  top: 9px;
  left: 9px;
}

.wedding-border__corner--tr {
  top: 0;
  right: 0;
  border-width: 2px 2px 0 0;
}

.wedding-border__corner--tr::after {
  top: 9px;
  right: 9px;
}

.wedding-border__corner--bl {
  bottom: 0;
  left: 0;
  border-width: 0 0 2px 2px;
}

.wedding-border__corner--bl::after {
  bottom: 9px;
  left: 9px;
}

.wedding-border__corner--br {
  right: 0;
  bottom: 0;
  border-width: 0 2px 2px 0;
}

.wedding-border__corner--br::after {
  right: 9px;
  bottom: 9px;
}

.wedding-border__mid {
  position: absolute;
  left: 50%;
  width: 8px;
  height: 8px;
  border: 1px solid currentColor;
  background: rgba(40, 12, 18, 0.4);
  transform: translateX(-50%) rotate(45deg);
  opacity: 0.8;
}

.wedding-border__mid--top {
  top: -4px;
}

.wedding-border__mid--bottom {
  bottom: -4px;
}

@media (max-width: 575.98px) {
  .wedding-border {
    inset: 10px;
  }

  .wedding-border__corner {
    width: 30px;
    height: 30px;
  }
}
</style>
