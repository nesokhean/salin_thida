<script setup>
import GoldFrame from './GoldFrame.vue'
import LotusDecoration from './LotusDecoration.vue'
import SectionHeading from './SectionHeading.vue'
import { wedding } from '../data/wedding'

const { couple, coupleIntro } = wedding
</script>

<template>
  <section id="couple" class="section section--ivory section-pattern couple-section">
    <LotusDecoration class="couple-lotus couple-lotus--left" />
    <LotusDecoration class="couple-lotus couple-lotus--right" />

    <div class="container position-relative">
      <SectionHeading
        eyebrow="Two Hearts, One Future"
        :title="coupleIntro.heading"
        title-kh="គូស្នេហ៍របស់យើង"
        description="A graceful beginning, a shared promise, and a lifetime to walk together."
      />

      <div class="couple-showcase">
        <GoldFrame class="couple-frame" v-reveal:slide-right>
          <article class="couple-card">
            <p class="couple-role">The Groom <span class="khmer">កូនកំលោះ</span></p>
            <h3 class="couple-name khmer">{{ couple.groom.khmer }}</h3>
            <p class="couple-name-en">{{ couple.groom.fullNameEn || couple.groom.english }}</p>
          </article>
        </GoldFrame>

        <div class="couple-emblem" aria-hidden="true" v-reveal:zoom-in="{ delay: 120 }">
          <span class="couple-emblem-line"></span>
          <span class="couple-emblem-heart"><i class="bi bi-heart-fill"></i></span>
          <span class="couple-emblem-line"></span>
        </div>

        <GoldFrame class="couple-frame" v-reveal:slide-left="{ delay: 180 }">
          <article class="couple-card">
            <p class="couple-role">The Bride <span class="khmer">កូនក្រមុំ</span></p>
            <h3 class="couple-name khmer">{{ couple.bride.khmer }}</h3>
            <p class="couple-name-en">{{ couple.bride.fullNameEn || couple.bride.english }}</p>
          </article>
        </GoldFrame>
      </div>

      <div class="couple-poem khmer" v-reveal="{ delay: 240 }">
        <span v-for="line in coupleIntro.linesKh" :key="line">{{ line }}</span>
      </div>
    </div>
  </section>
</template>
