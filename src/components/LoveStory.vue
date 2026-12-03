<script setup>
import SectionHeading from './SectionHeading.vue'
import { wedding } from '../data/wedding'

const { couple, story } = wedding
</script>

<template>
  <section id="story" class="section section--ivory section-pattern">
    <div class="container">
      <SectionHeading
        eyebrow="Our Journey"
        title="OUR LOVE STORY"
        title-kh="រឿងរ៉ាវស្នេហារបស់ពួកយើង"
        description="Every great love story is beautiful in its own way. Here is a little of ours — written in laughter, patience and a thousand ordinary days."
      />

      <div class="timeline">
        <article
          v-for="(item, index) in story"
          :key="`${item.year}-${item.title}`"
          class="timeline-item"
          :class="{ 'timeline-item--right': index % 2 === 1 }"
          v-reveal="{ delay: index * 90, variant: index % 2 === 0 ? 'slide-left' : 'slide-right' }"
        >
          <div class="timeline-content">
            <span class="timeline-year">{{ item.year }}</span>
            <h3>{{ item.title }}</h3>
            <p class="khmer timeline-title-kh">{{ item.titleKh }}</p>
            <p class="timeline-text">{{ item.text }}</p>
          </div>
          <span class="timeline-dot" aria-hidden="true"><i class="bi bi-heart-fill"></i></span>
        </article>
      </div>

      <p class="timeline-signature" v-reveal:fade-in>
        {{ couple.groom.english }} &amp; {{ couple.bride.english }}
      </p>
    </div>
  </section>
</template>
