<script setup>
import LotusDecoration from './LotusDecoration.vue'
import SectionHeading from './SectionHeading.vue'
import { wedding } from '../data/wedding'

const { events, location } = wedding
</script>

<template>
  <section id="events" class="section section--ivory events-section">
    <LotusDecoration class="events-lotus events-lotus--left" />
    <LotusDecoration class="events-lotus events-lotus--right" />

    <div class="container position-relative">
      <SectionHeading
        eyebrow="Celebrations"
        title="WEDDING EVENTS"
        title-kh="កម្មវិធីមង្គលការ"
        description="With our families beside us, we invite you to share in the traditions, blessings and joy of our wedding days."
      />

      <div class="events-grid">
        <article
          v-for="(event, index) in events"
          :key="event.titleEn"
          class="event-card"
          v-reveal:zoom-in="{ delay: index * 80 }"
        >
          <span class="event-icon"><i class="bi" :class="event.icon"></i></span>
          <h3 class="event-title khmer">{{ event.title }}</h3>
          <p class="event-title-en">{{ event.titleEn }}</p>

          <div class="event-date">
            <span class="event-day">{{ event.dayKh }}</span>
            <span class="event-month-year">
              <span class="khmer">{{ event.monthKh }} {{ event.yearKh }}</span>
              <span class="event-date-en">{{ event.date }}</span>
            </span>
          </div>

          <p class="event-time khmer"><i class="bi bi-clock"></i> {{ event.timeKh }}</p>
          <p class="event-time-en">{{ event.time }}</p>
          <p class="event-desc khmer">{{ event.description }}</p>
        </article>
      </div>

      <p class="events-note khmer" v-reveal:fade-in>
        <i class="bi bi-geo-alt"></i>
        ពិធីទាំងអស់នឹងធ្វើឡើងនៅ {{ location.khmer }}
      </p>
    </div>
  </section>
</template>
