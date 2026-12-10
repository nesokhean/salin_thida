<script setup>
import { wedding } from '../data/wedding'
import AngkorSilhouette from './AngkorSilhouette.vue'
import FlowerPetals from './FlowerPetals.vue'
import GoldDivider from './GoldDivider.vue'
import GoldenParticles from './GoldenParticles.vue'
import LotusDecoration from './LotusDecoration.vue'
import WeddingBorder from './WeddingBorder.vue'

const { couple, hero } = wedding
</script>

<template>
  <section
    id="home"
    class="hero"
    :aria-label="`${couple.groom.english} and ${couple.bride.english} wedding invitation`"
  >
    <img class="hero-image" :src="hero.image" alt="" aria-hidden="true" fetchpriority="high" />
    <div class="hero-overlay"></div>
    <div class="hero-pattern"></div>
    <AngkorSilhouette class="hero-angkor" />
    <WeddingBorder tone="light" class="hero-wedding-border d-none d-sm-block" />
    <GoldenParticles :count="26" />
    <FlowerPetals :count="14" variant="hero" />
    <LotusDecoration class="hero-lotus hero-lotus--left" />
    <LotusDecoration class="hero-lotus hero-lotus--right" />

    <div class="container hero-inner">
      <p class="hero-khmer-kicker khmer-display" v-reveal:fade-in>អាពាហ៍ពិពាហ៍</p>
      <p class="hero-eyebrow" v-reveal:fade-in>OUR WEDDING DAY</p>

      <h1 class="hero-names" v-reveal:fade-in="{ delay: 120 }">
        <span class="name-en">{{ couple.groom.english }}</span>
        <span class="hero-heart" aria-hidden="true"><i class="bi bi-heart-fill"></i></span>
        <span class="name-en">{{ couple.bride.english }}</span>
      </h1>

      <p class="hero-names-kh khmer" v-reveal:fade-in="{ delay: 180 }">
        {{ couple.groom.khmer }} <span class="heart">❤</span> {{ couple.bride.khmer }}
      </p>

      <GoldDivider light class="hero-divider" v-reveal:zoom-in="{ delay: 230 }" />

      <div class="hero-date-plaque" v-reveal:zoom-in="{ delay: 290 }">
        <span class="hero-date-label">Save the Date</span>
        <p class="hero-date">{{ hero.dateDisplay }}</p>
        <p class="hero-date-kh khmer">{{ hero.dateKh }}</p>
        <p v-if="hero.lunarKh" class="hero-date-lunar khmer">{{ hero.lunarKh }}</p>
      </div>

      <div class="hero-invite khmer" v-reveal:fade-in="{ delay: 350 }">
        <span v-for="line in hero.invitationLinesKh" :key="line">{{ line }}</span>
      </div>

      <a class="btn btn-gold hero-btn" href="#story" v-reveal:fade-in="{ delay: 410 }">
        <span class="hero-btn-text">
          <span class="khmer">ស្វែងយល់រឿងរ៉ាវរបស់យើង</span>
          <span class="hero-btn-en">Discover Our Story</span>
        </span>
        <i class="bi bi-arrow-down"></i>
      </a>
    </div>

    <a class="scroll-indicator" href="#couple" aria-label="Scroll to the couple introduction">
      <span class="khmer">រំកិលចុះក្រោម</span>
      <span class="scroll-line"><span class="scroll-dot"></span></span>
    </a>
  </section>
</template>
