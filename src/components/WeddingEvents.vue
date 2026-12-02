<script setup>
import SectionHeading from './SectionHeading.vue'
import { location, weddingEvents } from '../data/wedding'
</script>

<template>
  <section id="events" class="section section--ivory">
    <div class="container">
      <SectionHeading
        eyebrow="Celebrations"
        title="Wedding Events"
        title-kh="កម្មវិធីមង្គលការ"
        description="With our families beside us, we invite you to share in the traditions, blessings and joy of our wedding days."
      />

      <div class="events-grid">
        <article
          v-for="(event, index) in weddingEvents"
          :key="event.title"
          class="event-card"
          v-reveal="{ delay: index * 80 }"
        >
          <span class="event-icon"><i class="bi" :class="event.icon"></i></span>
          <h3 class="event-title khmer">{{ event.title }}</h3>
          <p class="event-title-en">{{ event.titleEn }}</p>

          <div class="event-date">
            <span class="event-day">{{ event.dayKh }}</span>
            <span class="event-month-year">
              <span class="khmer">{{ event.monthKh }} {{ event.yearKh }}</span>
              <span class="event-date-en">{{ event.day }} {{ event.month }} {{ event.year }}</span>
            </span>
          </div>

          <p class="event-time khmer"><i class="bi bi-clock"></i> {{ event.timeKh }}</p>
          <p class="event-time-en">{{ event.time }}</p>
          <p class="event-desc khmer">{{ event.description }}</p>
        </article>
      </div>

      <p class="events-note khmer" v-reveal>
        <i class="bi bi-geo-alt"></i>
        ពិធីទាំងអស់នឹងធ្វើឡើងនៅ {{ location.nameKh }}
      </p>
    </div>
  </section>
</template>
