<script setup>
const props = defineProps({
  light: { type: Boolean, default: false },
  width: { type: [Number, String], default: 420 },
  title: { type: String, default: '' },
})

const uid = `kd-${Math.random().toString(36).slice(2, 9)}`
</script>

<template>
  <div class="khmer-divider" :class="{ 'is-light': light }" :style="{ maxWidth: typeof width === 'number' ? width + 'px' : width }">
    <svg
      class="khmer-divider__svg"
      viewBox="0 0 520 110"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      :aria-hidden="title ? undefined : 'true'"
      :role="title ? 'img' : 'presentation'"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <title v-if="title">{{ title }}</title>
      <defs>
        <linearGradient :id="uid+'-line'" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#8c5d19" stop-opacity="0" />
          <stop offset="15%" stop-color="#d8ab4e" />
          <stop offset="50%" stop-color="#f9e29c" />
          <stop offset="85%" stop-color="#d8ab4e" />
          <stop offset="100%" stop-color="#8c5d19" stop-opacity="0" />
        </linearGradient>
        <linearGradient :id="uid+'-gold'" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f9e29c" />
          <stop offset="45%" stop-color="#d8ab4e" />
          <stop offset="100%" stop-color="#8c5d19" />
        </linearGradient>
        <linearGradient :id="uid+'-leaf'" x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stop-color="#f9e29c" stop-opacity="0.95"/>
          <stop offset="40%" stop-color="#d8ab4e" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#7a4f14" stop-opacity="0.95"/>
        </linearGradient>
        <radialGradient :id="uid+'-core'" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#fff3c4" />
          <stop offset="45%" stop-color="#e2b85a" />
          <stop offset="100%" stop-color="#8c5d19" />
        </radialGradient>
        <filter :id="uid+'-glow'" x="-6%" y="-20%" width="112%" height="150%" color-interpolation-filters="sRGB">
          <feDropShadow dx="0" dy="1" stdDeviation="1.5" flood-color="#6b4310" flood-opacity="0.3" />
          <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#f5d98a" flood-opacity="0.16" />
        </filter>
      </defs>

      <!-- Main lines -->
      <path d="M14 55 H190" :stroke="`url(#${uid+'-line'})`" stroke-width="2" stroke-linecap="round" />
      <path d="M330 55 H506" :stroke="`url(#${uid+'-line'})`" stroke-width="2" stroke-linecap="round" />
      <path d="M48 62 H184" :stroke="`url(#${uid+'-line'})`" stroke-width="0.9" stroke-linecap="round" opacity="0.6" />
      <path d="M336 62 H472" :stroke="`url(#${uid+'-line'})`" stroke-width="0.9" stroke-linecap="round" opacity="0.6" />

      <!-- End diamonds -->
      <path d="M28 55 L36 48 L44 55 L36 62 Z" :fill="`url(#${uid+'-gold'})`" fill-opacity="0.45" :stroke="`url(#${uid+'-gold'})`" stroke-width="1"/>
      <path d="M476 55 L484 48 L492 55 L484 62 Z" :fill="`url(#${uid+'-gold'})`" fill-opacity="0.45" :stroke="`url(#${uid+'-gold'})`" stroke-width="1"/>

      <g :filter="`url(#${uid+'-glow'})`">
        <!-- Left scroll / vine -->
        <path d="M190 55 C206 55 214 46 228 40 C242 34 252 38 258 48" :stroke="`url(#${uid+'-gold'})`" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M190 55 C206 55 214 64 228 70 C242 76 252 72 258 62" :stroke="`url(#${uid+'-gold'})`" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M208 40 C198 30 198 16 212 10 C226 14 228 28 218 38" :fill="`url(#${uid+'-leaf'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.1"/>
        <path d="M212 20 C218 22 222 28 220 34" stroke="#f9e29c" stroke-width="0.8" stroke-linecap="round" opacity="0.9"/>
        <path d="M208 70 C198 80 198 94 212 100 C226 96 228 82 218 72" :fill="`url(#${uid+'-leaf'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.1"/>
        <path d="M212 90 C218 88 222 82 220 76" stroke="#f9e29c" stroke-width="0.8" stroke-linecap="round" opacity="0.9"/>
        <path d="M170 44 C162 36 164 24 176 22 C184 28 182 40 174 46" :fill="`url(#${uid+'-leaf'})`" fill-opacity="0.8" :stroke="`url(#${uid+'-gold'})`" stroke-width="1"/>
        <path d="M170 66 C162 74 164 86 176 88 C184 82 182 70 174 64" :fill="`url(#${uid+'-leaf'})`" fill-opacity="0.8" :stroke="`url(#${uid+'-gold'})`" stroke-width="1"/>

        <!-- Right scroll / vine -->
        <path d="M330 55 C314 55 306 46 292 40 C278 34 268 38 262 48" :stroke="`url(#${uid+'-gold'})`" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M330 55 C314 55 306 64 292 70 C278 76 268 72 262 62" :stroke="`url(#${uid+'-gold'})`" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M312 40 C322 30 322 16 308 10 C294 14 292 28 302 38" :fill="`url(#${uid+'-leaf'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.1"/>
        <path d="M308 20 C302 22 298 28 300 34" stroke="#f9e29c" stroke-width="0.8" stroke-linecap="round" opacity="0.9"/>
        <path d="M312 70 C322 80 322 94 308 100 C294 96 292 82 302 72" :fill="`url(#${uid+'-leaf'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.1"/>
        <path d="M308 90 C302 88 298 82 300 76" stroke="#f9e29c" stroke-width="0.8" stroke-linecap="round" opacity="0.9"/>
        <path d="M350 44 C358 36 356 24 344 22 C336 28 338 40 346 46" :fill="`url(#${uid+'-leaf'})`" fill-opacity="0.8" :stroke="`url(#${uid+'-gold'})`" stroke-width="1"/>
        <path d="M350 66 C358 74 356 86 344 88 C336 82 338 70 346 64" :fill="`url(#${uid+'-leaf'})`" fill-opacity="0.8" :stroke="`url(#${uid+'-gold'})`" stroke-width="1"/>

        <!-- Central lotus -->
        <g transform="translate(260 55)">
          <path v-for="a in [0,60,120,180,240,300]" :key="'o'+a" :transform="`rotate(${a})`" d="M0-12 C-10-22-12-38 0-52 C12-38 10-22 0-12 Z" :fill="`url(#${uid+'-leaf'})`" fill-opacity="0.72" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.2"/>
          <path v-for="a in [30,90,150,210,270,330]" :key="'i'+a" :transform="`rotate(${a})`" d="M0-9 C-7-16-8-30 0-40 C8-30 7-16 0-9 Z" :fill="`url(#${uid+'-gold'})`" fill-opacity="0.62" :stroke="`url(#${uid+'-gold'})`" stroke-width="1"/>
          <circle r="10" :fill="`url(#${uid+'-core'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.2"/>
          <circle r="4" fill="#8c5d19" opacity="0.35"/>
          <circle r="2.5" fill="#fff0b8"/>
          <!-- side flourishes -->
          <path d="M-16 0 C-28 -6 -42 -6 -54 0 C-42 6 -28 6 -16 0 Z" :fill="`url(#${uid+'-leaf'})`" fill-opacity="0.55" :stroke="`url(#${uid+'-gold'})`" stroke-width="1"/>
          <path d="M16 0 C28 -6 42 -6 54 0 C42 6 28 6 16 0 Z" :fill="`url(#${uid+'-leaf'})`" fill-opacity="0.55" :stroke="`url(#${uid+'-gold'})`" stroke-width="1"/>
          <path d="M-30 -2 C-36 -8 -44 -10 -52 -8" stroke="#f9e29c" stroke-width="0.8" stroke-linecap="round" opacity="0.85"/>
          <path d="M30 -2 C36 -8 44 -10 52 -8" stroke="#f9e29c" stroke-width="0.8" stroke-linecap="round" opacity="0.85"/>
        </g>
      </g>

      <!-- accent dots -->
      <circle cx="150" cy="55" r="2" :fill="`url(#${uid+'-core'})`" />
      <circle cx="370" cy="55" r="2" :fill="`url(#${uid+'-core'})`" />
      <circle cx="96" cy="55" r="1.5" :fill="`url(#${uid+'-gold'})`" opacity="0.8"/>
      <circle cx="424" cy="55" r="1.5" :fill="`url(#${uid+'-gold'})`" opacity="0.8"/>
    </svg>
  </div>
</template>

<style scoped>
.khmer-divider {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  color: #d8ab4e;
}

.khmer-divider__svg {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 3px 8px rgba(75, 45, 10, 0.24));
}

.khmer-divider.is-light {
  filter: brightness(1.03) saturate(1.02);
}
</style>
