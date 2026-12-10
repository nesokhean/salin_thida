<script setup>
import LotusDecoration from './LotusDecoration.vue'
import SectionHeading from './SectionHeading.vue'
import { wedding } from '../data/wedding'

const { eventDays, location } = wedding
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

      <div class="event-days">
        <article
          v-for="(day, dayIndex) in eventDays"
          :key="day.key"
          class="event-day-card"
          :class="`event-day-card--${day.key}`"
          v-reveal="{ delay: dayIndex * 100 }"
        >
          <header class="event-day-card__head">
            <p class="event-day-card__eyebrow">{{ day.dayLabelEn }}</p>
            <h3 class="event-day-card__title khmer-display">{{ day.dayLabelKh }}</h3>
          </header>

          <ul class="event-timeline">
            <li v-for="(event, index) in day.events" :key="`${day.key}-${index}-${event.time}`" class="event-timeline__item">
              <div class="event-timeline__time">
                <span class="event-timeline__time-main">{{ event.time }}</span>
                <span class="event-timeline__time-kh khmer">{{ event.timeKh }}</span>
              </div>
              <div class="event-timeline__marker" aria-hidden="true">
                <span class="event-timeline__icon"><i class="bi" :class="event.icon"></i></span>
                <span class="event-timeline__line"></span>
              </div>
              <div class="event-timeline__body">
                <p class="event-timeline__title khmer">{{ event.titleKh }}</p>
              </div>
            </li>
          </ul>
        </article>
      </div>

      <p class="events-note khmer" v-reveal:fade-in>
        <i class="bi bi-geo-alt"></i>
        ពិធីទាំងអស់នឹងធ្វើឡើងនៅ {{ location.khmer }}
      </p>
    </div>
  </section>
</template>
