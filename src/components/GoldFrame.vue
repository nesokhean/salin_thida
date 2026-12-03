<script setup>
defineProps({
  light: { type: Boolean, default: false },
})
</script>

<template>
  <div class="gold-frame" :class="{ 'is-light': light }">
    <span class="gold-frame__corner gold-frame__corner--tl" aria-hidden="true"></span>
    <span class="gold-frame__corner gold-frame__corner--tr" aria-hidden="true"></span>
    <span class="gold-frame__corner gold-frame__corner--bl" aria-hidden="true"></span>
    <span class="gold-frame__corner gold-frame__corner--br" aria-hidden="true"></span>
    <div class="gold-frame__inner">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.gold-frame {
  position: relative;
  padding: clamp(9px, 1.4vw, 14px);
  color: var(--gold-deep);
}

.gold-frame.is-light {
  color: var(--gold-soft);
}

.gold-frame::before,
.gold-frame::after {
  content: '';
  position: absolute;
  pointer-events: none;
}

.gold-frame::before {
  inset: 0;
  border: 1px solid currentColor;
  opacity: 0.55;
}

.gold-frame::after {
  inset: 5px;
  border: 1px solid currentColor;
  opacity: 0.18;
}

.gold-frame__inner {
  position: relative;
  z-index: 1;
  height: 100%;
}

.gold-frame__corner {
  position: absolute;
  z-index: 2;
  width: 22px;
  height: 22px;
  border-color: currentColor;
  border-style: solid;
  pointer-events: none;
}

.gold-frame__corner::after {
  content: '';
  position: absolute;
  width: 4px;
  height: 4px;
  background: currentColor;
  transform: rotate(45deg);
}

.gold-frame__corner--tl {
  top: 3px;
  left: 3px;
  border-width: 1px 0 0 1px;
}

.gold-frame__corner--tl::after {
  top: 5px;
  left: 5px;
}

.gold-frame__corner--tr {
  top: 3px;
  right: 3px;
  border-width: 1px 1px 0 0;
}

.gold-frame__corner--tr::after {
  top: 5px;
  right: 5px;
}

.gold-frame__corner--bl {
  bottom: 3px;
  left: 3px;
  border-width: 0 0 1px 1px;
}

.gold-frame__corner--bl::after {
  bottom: 5px;
  left: 5px;
}

.gold-frame__corner--br {
  right: 3px;
  bottom: 3px;
  border-width: 0 1px 1px 0;
}

.gold-frame__corner--br::after {
  right: 5px;
  bottom: 5px;
}
</style>
