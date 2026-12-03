<script setup>
import SectionHeading from './SectionHeading.vue'
import { wedding } from '../data/wedding'

const { couple, coupleIntro } = wedding
</script>

<template>
  <section id="couple" class="section section--ivory section-pattern">
    <div class="container">
      <SectionHeading
        eyebrow="Two Hearts, One Future"
        :title="coupleIntro.heading"
        description="A graceful beginning, a shared promise, and a lifetime to walk together."
      />

      <div class="couple-showcase">
        <article class="couple-card" v-reveal:slide-right>
          <p class="couple-role">The Groom</p>
          <h3 class="couple-name khmer">{{ couple.groom.khmer }}</h3>
          <p class="couple-name-en">{{ couple.groom.english }}</p>
        </article>

        <div class="couple-emblem" aria-hidden="true" v-reveal:zoom-in="{ delay: 120 }">
          <span class="couple-emblem-line"></span>
          <span class="couple-emblem-heart"><i class="bi bi-heart-fill"></i></span>
          <span class="couple-emblem-line"></span>
        </div>

        <article class="couple-card" v-reveal:slide-left="{ delay: 180 }">
          <p class="couple-role">The Bride</p>
          <h3 class="couple-name khmer">{{ couple.bride.khmer }}</h3>
          <p class="couple-name-en">{{ couple.bride.english }}</p>
        </article>
      </div>

      <div class="couple-poem khmer" v-reveal="{ delay: 240 }">
        <span v-for="line in coupleIntro.linesKh" :key="line">{{ line }}</span>
      </div>
    </div>
  </section>
</template>
