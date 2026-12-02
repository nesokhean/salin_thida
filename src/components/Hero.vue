<script setup>
import { couple, wedding } from '../data/wedding'

const hero = wedding.hero
</script>

<template>
  <section
    id="home"
    class="hero"
    :style="{ backgroundImage: `url(${hero.image})` }"
    aria-label="SALIN and THYDA wedding invitation"
  >
    <div class="hero-overlay"></div>
    <div class="hero-pattern"></div>
    <div class="hero-frame d-none d-sm-block" aria-hidden="true"></div>

    <div class="container hero-inner">
      <p class="hero-eyebrow" v-reveal>{{ hero.eyebrow }}</p>

      <h1 class="hero-names" v-reveal="{ delay: 120 }">
        <span class="name-en">{{ couple.groom.en }}</span>
        <span class="hero-heart" aria-hidden="true"><i class="bi bi-heart-fill"></i></span>
        <span class="name-en">{{ couple.bride.en }}</span>
      </h1>

      <p class="hero-names-kh khmer" v-reveal="{ delay: 180 }">
        {{ couple.groom.kh }} <span class="heart">❤</span> {{ couple.bride.kh }}
      </p>

      <div class="hero-divider" v-reveal="{ delay: 230 }">
        <span></span>
        <i class="bi bi-flower1"></i>
        <span></span>
      </div>

      <p class="hero-date" v-reveal="{ delay: 290 }">
        17 <span>•</span> 01 <span>•</span> 2027
      </p>
      <p class="hero-date-kh khmer" v-reveal="{ delay: 320 }">{{ hero.dateKh }}</p>

      <p class="hero-invite khmer" v-reveal="{ delay: 350 }">{{ hero.invitationKh }}</p>

      <a class="btn btn-gold hero-btn" href="#story" v-reveal="{ delay: 410 }">
        Discover Our Story
        <i class="bi bi-arrow-down"></i>
      </a>
    </div>

    <a class="scroll-indicator" href="#countdown" aria-label="Scroll to countdown">
      <span class="khmer">រំកិលចុះក្រោម</span>
      <span class="scroll-line"><span class="scroll-dot"></span></span>
    </a>
  </section>
</template>
