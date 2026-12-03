<script setup>
import KhmerOrnament from './KhmerOrnament.vue'

defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, default: '' },
  titleKh: { type: String, default: '' },
  description: { type: String, default: '' },
  light: { type: Boolean, default: false },
})
</script>

<template>
  <div class="section-heading" :class="{ 'section-heading--light': light }">
    <p v-if="eyebrow" class="section-eyebrow" v-reveal>
      <span></span>{{ eyebrow }}<span></span>
    </p>
    <h2 v-if="title" v-reveal="{ delay: 70 }">{{ title }}</h2>
    <p v-if="titleKh" class="khmer section-title-kh" v-reveal="{ delay: 120 }">{{ titleKh }}</p>
    <KhmerOrnament class="heading-ornament" :light="light" v-reveal="{ delay: 160 }" />
    <p v-if="description" class="section-description" v-reveal="{ delay: 200 }">{{ description }}</p>
  </div>
</template>
