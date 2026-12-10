<script setup>
const props = defineProps({
  light: { type: Boolean, default: true },
})

const uid = `kcta-${Math.random().toString(36).slice(2, 9)}`
</script>

<template>
  <div class="khmer-cta-frame" :class="{ 'is-light': light }">
    <span class="khmer-cta-frame__corner khmer-cta-frame__corner--tl" aria-hidden="true">
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient :id="uid+'-tl'" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f9e29c"/><stop offset="45%" stop-color="#d8ab4e"/><stop offset="100%" stop-color="#8c5d19"/>
          </linearGradient>
          <linearGradient :id="uid+'-tlf'" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#8c5d19" stop-opacity="0.85"/><stop offset="50%" stop-color="#d8ab4e"/><stop offset="100%" stop-color="#f9e29c"/>
          </linearGradient>
        </defs>
        <path d="M6 54 L6 20 C6 12 12 6 20 6 L54 6" :stroke="`url(#${uid+'-tl'})`" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 48 L14 24 C14 18 18 14 24 14 L48 14" :stroke="`url(#${uid+'-tl'})`" stroke-width="1" stroke-linecap="round" opacity="0.75"/>
        <path d="M8 34 C14 24 24 14 36 10 C44 8 52 12 52 20 C52 26 46 28 42 24 C38 20 42 16 46 18" :stroke="`url(#${uid+'-tl'})`" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M12 30 C18 20 28 14 38 16 C32 24 22 30 12 30 Z" :fill="`url(#${uid+'-tlf'})`" fill-opacity="0.55" :stroke="`url(#${uid+'-tl'})`" stroke-width="1"/>
        <path d="M20 14 C24 10 30 10 36 12" stroke="#f9e29c" stroke-width="0.9" stroke-linecap="round" opacity="0.9"/>
        <circle cx="6" cy="58" r="2.2" :fill="`url(#${uid+'-tl'})`"/>
        <circle cx="58" cy="6" r="2.2" :fill="`url(#${uid+'-tl'})`"/>
        <circle cx="28" cy="28" r="1.6" fill="#f9e29c" opacity="0.85"/>
      </svg>
    </span>
    <span class="khmer-cta-frame__corner khmer-cta-frame__corner--tr" aria-hidden="true">
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient :id="uid+'-tr'" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f9e29c"/><stop offset="45%" stop-color="#d8ab4e"/><stop offset="100%" stop-color="#8c5d19"/>
          </linearGradient>
          <linearGradient :id="uid+'-trf'" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#8c5d19" stop-opacity="0.85"/><stop offset="50%" stop-color="#d8ab4e"/><stop offset="100%" stop-color="#f9e29c"/>
          </linearGradient>
        </defs>
        <path d="M6 54 L6 20 C6 12 12 6 20 6 L54 6" :stroke="`url(#${uid+'-tr'})`" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 48 L14 24 C14 18 18 14 24 14 L48 14" :stroke="`url(#${uid+'-tr'})`" stroke-width="1" stroke-linecap="round" opacity="0.75"/>
        <path d="M8 34 C14 24 24 14 36 10 C44 8 52 12 52 20 C52 26 46 28 42 24 C38 20 42 16 46 18" :stroke="`url(#${uid+'-tr'})`" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M12 30 C18 20 28 14 38 16 C32 24 22 30 12 30 Z" :fill="`url(#${uid+'-trf'})`" fill-opacity="0.55" :stroke="`url(#${uid+'-tr'})`" stroke-width="1"/>
        <path d="M20 14 C24 10 30 10 36 12" stroke="#f9e29c" stroke-width="0.9" stroke-linecap="round" opacity="0.9"/>
        <circle cx="6" cy="58" r="2.2" :fill="`url(#${uid+'-tr'})`"/>
        <circle cx="58" cy="6" r="2.2" :fill="`url(#${uid+'-tr'})`"/>
        <circle cx="28" cy="28" r="1.6" fill="#f9e29c" opacity="0.85"/>
      </svg>
    </span>
    <span class="khmer-cta-frame__corner khmer-cta-frame__corner--bl" aria-hidden="true">
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient :id="uid+'-bl'" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f9e29c"/><stop offset="45%" stop-color="#d8ab4e"/><stop offset="100%" stop-color="#8c5d19"/>
          </linearGradient>
          <linearGradient :id="uid+'-blf'" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#8c5d19" stop-opacity="0.85"/><stop offset="50%" stop-color="#d8ab4e"/><stop offset="100%" stop-color="#f9e29c"/>
          </linearGradient>
        </defs>
        <path d="M6 54 L6 20 C6 12 12 6 20 6 L54 6" :stroke="`url(#${uid+'-bl'})`" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 48 L14 24 C14 18 18 14 24 14 L48 14" :stroke="`url(#${uid+'-bl'})`" stroke-width="1" stroke-linecap="round" opacity="0.75"/>
        <path d="M8 34 C14 24 24 14 36 10 C44 8 52 12 52 20 C52 26 46 28 42 24 C38 20 42 16 46 18" :stroke="`url(#${uid+'-bl'})`" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M12 30 C18 20 28 14 38 16 C32 24 22 30 12 30 Z" :fill="`url(#${uid+'-blf'})`" fill-opacity="0.55" :stroke="`url(#${uid+'-bl'})`" stroke-width="1"/>
        <path d="M20 14 C24 10 30 10 36 12" stroke="#f9e29c" stroke-width="0.9" stroke-linecap="round" opacity="0.9"/>
        <circle cx="6" cy="58" r="2.2" :fill="`url(#${uid+'-bl'})`"/>
        <circle cx="58" cy="6" r="2.2" :fill="`url(#${uid+'-bl'})`"/>
        <circle cx="28" cy="28" r="1.6" fill="#f9e29c" opacity="0.85"/>
      </svg>
    </span>
    <span class="khmer-cta-frame__corner khmer-cta-frame__corner--br" aria-hidden="true">
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient :id="uid+'-br'" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f9e29c"/><stop offset="45%" stop-color="#d8ab4e"/><stop offset="100%" stop-color="#8c5d19"/>
          </linearGradient>
          <linearGradient :id="uid+'-brf'" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#8c5d19" stop-opacity="0.85"/><stop offset="50%" stop-color="#d8ab4e"/><stop offset="100%" stop-color="#f9e29c"/>
          </linearGradient>
        </defs>
        <path d="M6 54 L6 20 C6 12 12 6 20 6 L54 6" :stroke="`url(#${uid+'-br'})`" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 48 L14 24 C14 18 18 14 24 14 L48 14" :stroke="`url(#${uid+'-br'})`" stroke-width="1" stroke-linecap="round" opacity="0.75"/>
        <path d="M8 34 C14 24 24 14 36 10 C44 8 52 12 52 20 C52 26 46 28 42 24 C38 20 42 16 46 18" :stroke="`url(#${uid+'-br'})`" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M12 30 C18 20 28 14 38 16 C32 24 22 30 12 30 Z" :fill="`url(#${uid+'-brf'})`" fill-opacity="0.55" :stroke="`url(#${uid+'-br'})`" stroke-width="1"/>
        <path d="M20 14 C24 10 30 10 36 12" stroke="#f9e29c" stroke-width="0.9" stroke-linecap="round" opacity="0.9"/>
        <circle cx="6" cy="58" r="2.2" :fill="`url(#${uid+'-br'})`"/>
        <circle cx="58" cy="6" r="2.2" :fill="`url(#${uid+'-br'})`"/>
        <circle cx="28" cy="28" r="1.6" fill="#f9e29c" opacity="0.85"/>
      </svg>
    </span>

    <!-- side flourishes -->
    <span class="khmer-cta-frame__side khmer-cta-frame__side--left" aria-hidden="true">
      <svg viewBox="0 0 56 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient :id="uid+'-sl'" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="#8c5d19" stop-opacity="0"/>
            <stop offset="35%" stop-color="#d8ab4e"/>
            <stop offset="70%" stop-color="#f9e29c"/>
            <stop offset="100%" stop-color="#d8ab4e"/>
          </linearGradient>
        </defs>
        <path d="M2 20 H54" :stroke="`url(#${uid+'-sl'})`" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M18 20 C24 12 34 10 44 14 C38 16 32 20 38 24 C32 28 24 26 18 20 Z" :fill="`url(#${uid+'-sl'})`" fill-opacity="0.45" :stroke="`url(#${uid+'-sl'})`" stroke-width="1"/>
        <path d="M30 14 C36 14 40 16 44 18" stroke="#f9e29c" stroke-width="0.8" stroke-linecap="round" opacity="0.9"/>
        <circle cx="48" cy="20" r="2" fill="#f9e29c" opacity="0.9"/>
      </svg>
    </span>
    <span class="khmer-cta-frame__side khmer-cta-frame__side--right" aria-hidden="true">
      <svg viewBox="0 0 56 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient :id="uid+'-sr'" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="#8c5d19" stop-opacity="0"/>
            <stop offset="35%" stop-color="#d8ab4e"/>
            <stop offset="70%" stop-color="#f9e29c"/>
            <stop offset="100%" stop-color="#d8ab4e"/>
          </linearGradient>
        </defs>
        <path d="M2 20 H54" :stroke="`url(#${uid+'-sr'})`" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M18 20 C24 12 34 10 44 14 C38 16 32 20 38 24 C32 28 24 26 18 20 Z" :fill="`url(#${uid+'-sr'})`" fill-opacity="0.45" :stroke="`url(#${uid+'-sr'})`" stroke-width="1"/>
        <path d="M30 14 C36 14 40 16 44 18" stroke="#f9e29c" stroke-width="0.8" stroke-linecap="round" opacity="0.9"/>
        <circle cx="48" cy="20" r="2" fill="#f9e29c" opacity="0.9"/>
      </svg>
    </span>

    <div class="khmer-cta-frame__body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.khmer-cta-frame {
  position: relative;
  display: inline-flex;
  padding: 14px 22px;
  isolation: isolate;
}

.khmer-cta-frame__body {
  position: relative;
  z-index: 2;
  display: inline-flex;
}

.khmer-cta-frame__corner {
  position: absolute;
  width: 54px;
  height: 54px;
  z-index: 3;
  pointer-events: none;
  filter: drop-shadow(0 2px 4px rgba(60, 35, 10, 0.32));
}

.khmer-cta-frame__corner svg {
  display: block;
  width: 100%;
  height: 100%;
}

.khmer-cta-frame__corner--tl { top: 0; left: 0; }
.khmer-cta-frame__corner--tr { top: 0; right: 0; transform: scaleX(-1); }
.khmer-cta-frame__corner--bl { bottom: 0; left: 0; transform: scaleY(-1); }
.khmer-cta-frame__corner--br { bottom: 0; right: 0; transform: scale(-1); }

.khmer-cta-frame__side {
  position: absolute;
  top: 50%;
  width: 56px;
  height: 40px;
  transform: translateY(-50%);
  z-index: 1;
  pointer-events: none;
  filter: drop-shadow(0 1px 3px rgba(60, 35, 10, 0.25));
}

.khmer-cta-frame__side svg {
  display: block;
  width: 100%;
  height: 100%;
}

.khmer-cta-frame__side--left { left: -34px; }
.khmer-cta-frame__side--right { right: -34px; transform: translateY(-50%) scaleX(-1); }

@media (max-width: 520px) {
  .khmer-cta-frame { padding: 12px 16px; width: min(100%, 340px); justify-content: center; }
  .khmer-cta-frame__corner { width: 46px; height: 46px; }
  .khmer-cta-frame__side { width: 40px; opacity: 0.9; }
  .khmer-cta-frame__side--left { left: -20px; }
  .khmer-cta-frame__side--right { right: -20px; }
}

@media (max-width: 420px) {
  .khmer-cta-frame { padding: 10px 10px; width: min(100%, 320px); }
  .khmer-cta-frame__corner { width: 40px; height: 40px; }
  .khmer-cta-frame__side { display: none; }
}

@media (max-width: 360px) {
  .khmer-cta-frame { padding: 9px 8px; width: 100%; }
  .khmer-cta-frame__corner { width: 36px; height: 36px; }
}
</style>
