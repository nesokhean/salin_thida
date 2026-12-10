<script setup>
const props = defineProps({
  size: { type: [Number, String], default: 180 },
  title: { type: String, default: '' },
})

const uid = `kco-${Math.random().toString(36).slice(2, 9)}`
</script>

<template>
  <svg
    class="khmer-corner-ornament"
    :width="size"
    :height="size"
    viewBox="0 0 220 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :aria-hidden="title ? undefined : 'true'"
    :role="title ? 'img' : 'presentation'"
    focusable="false"
  >
    <title v-if="title">{{ title }}</title>
    <defs>
      <linearGradient :id="uid+'-gold'" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f9e29c" />
        <stop offset="38%" stop-color="#d8ab4e" />
        <stop offset="100%" stop-color="#8c5d19" />
      </linearGradient>
      <linearGradient :id="uid+'-gold2'" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#f9e29c" />
        <stop offset="45%" stop-color="#e0b85a" />
        <stop offset="100%" stop-color="#9a651f" />
      </linearGradient>
      <linearGradient :id="uid+'-leaf'" x1="0%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stop-color="#f9e29c" stop-opacity="0.95" />
        <stop offset="35%" stop-color="#d8ab4e" stop-opacity="0.9" />
        <stop offset="100%" stop-color="#7a4f14" stop-opacity="0.95" />
      </linearGradient>
      <linearGradient :id="uid+'-leaf2'" x1="20%" y1="0%" x2="100%" y2="90%">
        <stop offset="0%" stop-color="#fae9b0" />
        <stop offset="50%" stop-color="#d8ab4e" />
        <stop offset="100%" stop-color="#8c5d19" />
      </linearGradient>
      <radialGradient :id="uid+'-core'" cx="35%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#fff3c4" />
        <stop offset="45%" stop-color="#e2b85a" />
        <stop offset="100%" stop-color="#8c5d19" />
      </radialGradient>
      <filter :id="uid+'-glow'" x="-12%" y="-12%" width="130%" height="140%" color-interpolation-filters="sRGB">
        <feDropShadow dx="0" dy="1.5" stdDeviation="1.8" flood-color="#6b4310" flood-opacity="0.35" />
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#f5d98a" flood-opacity="0.18" />
      </filter>
    </defs>

    <g :filter="`url(#${uid}-glow)`">
      <!-- Main L scroll spine -->
      <path d="M18 136 L18 58 C18 34 34 18 58 18 L136 18" :stroke="`url(#${uid+'-gold'})`" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M28 126 L28 62 C28 42 42 28 62 28 L126 28" :stroke="`url(#${uid+'-gold2'})`" stroke-width="1.2" stroke-linecap="round" opacity="0.9"/>

      <!-- Outer curl tips -->
      <path d="M136 18 C150 18 162 14 176 20 C188 26 190 40 180 46 C172 50 164 44 168 38 C172 32 180 36 178 42" :stroke="`url(#${uid+'-gold'})`" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M18 136 C18 150 14 162 20 176 C26 188 40 190 46 180 C50 172 44 164 38 168 C32 172 36 180 42 178" :stroke="`url(#${uid+'-gold'})`" stroke-width="2.6" stroke-linecap="round"/>

      <!-- Top arm: bold scroll vine -->
      <path d="M56 44 C70 30 96 26 116 34 C132 40 136 58 124 66 C112 74 98 64 102 54 C106 44 118 48 116 56" :fill="`url(#${uid+'-leaf'})`" fill-opacity="0.18" :stroke="`url(#${uid+'-gold'})`" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M92 30 C108 18 136 16 156 28 C170 38 168 54 156 58 C146 61 140 52 146 46" :stroke="`url(#${uid+'-gold'})`" stroke-width="2" stroke-linecap="round"/>
      <path d="M160 28 L198 20" :stroke="`url(#${uid+'-gold'})`" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M186 24 C194 18 204 18 208 24 C204 30 194 32 186 24 Z" :fill="`url(#${uid+'-leaf2'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="1" />
      <circle cx="212" cy="20" r="2.8" :fill="`url(#${uid+'-core'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="0.6"/>

      <!-- Top leaf cluster -->
      <path d="M120 24 C130 8 154 4 170 16 C160 34 140 40 120 24 Z" :fill="`url(#${uid+'-leaf'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.2"/>
      <path d="M130 14 C142 14 154 18 162 26" stroke="#f9e29c" stroke-width="0.9" stroke-linecap="round" opacity="0.9"/>
      <path d="M98 40 C102 24 118 16 134 22 C126 36 112 42 98 40 Z" :fill="`url(#${uid+'-leaf2'})`" fill-opacity="0.85" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.1"/>
      <path d="M104 30 C112 28 122 30 128 36" stroke="#f9e29c" stroke-width="0.8" stroke-linecap="round" opacity="0.85"/>

      <!-- Left arm: bold scroll vine (mirror) -->
      <path d="M44 56 C30 70 26 96 34 116 C40 132 58 136 66 124 C74 112 64 98 54 102 C44 106 48 118 56 116" :fill="`url(#${uid+'-leaf'})`" fill-opacity="0.18" :stroke="`url(#${uid+'-gold'})`" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M30 92 C18 108 16 136 28 156 C38 170 54 168 58 156 C61 146 52 140 46 146" :stroke="`url(#${uid+'-gold'})`" stroke-width="2" stroke-linecap="round"/>
      <path d="M28 160 L20 198" :stroke="`url(#${uid+'-gold'})`" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M24 186 C18 194 18 204 24 208 C30 204 32 194 24 186 Z" :fill="`url(#${uid+'-leaf2'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="1" />
      <circle cx="20" cy="212" r="2.8" :fill="`url(#${uid+'-core'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="0.6"/>

      <!-- Left leaf cluster -->
      <path d="M24 120 C8 130 4 154 16 170 C34 160 40 140 24 120 Z" :fill="`url(#${uid+'-leaf'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.2"/>
      <path d="M14 130 C14 142 18 154 26 162" stroke="#f9e29c" stroke-width="0.9" stroke-linecap="round" opacity="0.9"/>
      <path d="M40 98 C24 102 16 118 22 134 C36 126 42 112 40 98 Z" :fill="`url(#${uid+'-leaf2'})`" fill-opacity="0.85" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.1"/>
      <path d="M30 104 C28 112 30 122 36 128" stroke="#f9e29c" stroke-width="0.8" stroke-linecap="round" opacity="0.85"/>

      <!-- Corner rosette (bold lotus) -->
      <g transform="translate(62 62)">
        <g>
          <path v-for="a in [0,45,90,135,180,225,270,315]" :key="'o'+a" :transform="`rotate(${a})`" d="M0-10 C-9-20-11-38 0-52 C11-38 9-20 0-10 Z" :fill="`url(#${uid+'-leaf'})`" fill-opacity="0.72" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.15"/>
        </g>
        <g>
          <path v-for="a in [22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5]" :key="'i'+a" :transform="`rotate(${a})`" d="M0-8 C-6-15-7-28 0-38 C7-28 6-15 0-8 Z" :fill="`url(#${uid+'-leaf2'})`" fill-opacity="0.82" :stroke="`url(#${uid+'-gold'})`" stroke-width="0.9"/>
        </g>
        <circle r="10" :fill="`url(#${uid+'-core'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="1.2"/>
        <circle r="4" fill="#8c5d19" opacity="0.35"/>
        <circle r="2.6" fill="#fff0b8"/>
      </g>

      <!-- Jewel beads and accents -->
      <circle cx="84" cy="20" r="2.4" :fill="`url(#${uid+'-core'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="0.5"/>
      <circle cx="20" cy="84" r="2.4" :fill="`url(#${uid+'-core'})`" :stroke="`url(#${uid+'-gold'})`" stroke-width="0.5"/>
      <circle cx="148" cy="44" r="1.8" :fill="`url(#${uid+'-core'})`" opacity="0.95"/>
      <circle cx="44" cy="148" r="1.8" :fill="`url(#${uid+'-core'})`" opacity="0.95"/>
      <path d="M18 18 C26 10 38 10 48 16 C38 28 24 28 18 18 Z" :fill="`url(#${uid+'-leaf2'})`" fill-opacity="0.75" :stroke="`url(#${uid+'-gold'})`" stroke-width="1"/>
      <path d="M28 12 C34 16 40 20 44 26" stroke="#f9e29c" stroke-width="0.8" stroke-linecap="round" opacity="0.9"/>
    </g>
  </svg>
</template>

<style scoped>
.khmer-corner-ornament {
  display: block;
  max-width: 100%;
  height: auto;
  overflow: visible;
}
</style>
