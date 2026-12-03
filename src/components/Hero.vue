<script setup>
import { wedding } from '../data/wedding'

const { couple, hero } = wedding
</script>

<template>
  <section id="home" class="hero" aria-label="SALIN and THYDA wedding invitation">
    <img class="hero-image" :src="hero.image" alt="" aria-hidden="true" fetchpriority="high" />
    <div class="hero-overlay"></div>
    <div class="hero-pattern"></div>
    <div class="hero-frame d-none d-sm-block" aria-hidden="true"></div>

    <div class="container hero-inner">
      <p class="hero-eyebrow" v-reveal:fade-in>{{ hero.eyebrow }}</p>

      <h1 class="hero-names" v-reveal:fade-in="{ delay: 120 }">
        <span class="name-en">{{ couple.groom.english }}</span>
        <span class="hero-heart" aria-hidden="true"><i class="bi bi-heart-fill"></i></span>
        <span class="name-en">{{ couple.bride.english }}</span>
      </h1>

      <p class="hero-names-kh khmer" v-reveal:fade-in="{ delay: 180 }">
        {{ couple.groom.khmer }} <span class="heart">❤</span> {{ couple.bride.khmer }}
      </p>

      <div class="hero-divider" v-reveal:zoom-in="{ delay: 230 }">
        <span></span>
        <i class="bi bi-flower1"></i>
        <span></span>
      </div>

      <p class="hero-date" v-reveal:zoom-in="{ delay: 290 }">{{ hero.dateDisplay }}</p>
      <p class="hero-date-kh khmer" v-reveal:fade-in="{ delay: 320 }">{{ hero.dateKh }}</p>

      <div class="hero-invite khmer" v-reveal:fade-in="{ delay: 350 }">
        <span v-for="line in hero.invitationLinesKh" :key="line">{{ line }}</span>
      </div>

      <a class="btn btn-gold hero-btn" href="#story" v-reveal:fade-in="{ delay: 410 }">
        DISCOVER OUR STORY
        <i class="bi bi-arrow-down"></i>
      </a>
    </div>

    <a class="scroll-indicator" href="#couple" aria-label="Scroll to the couple introduction">
      <span class="khmer">រំកិលចុះក្រោម</span>
      <span class="scroll-line"><span class="scroll-dot"></span></span>
    </a>
  </section>
</template>
