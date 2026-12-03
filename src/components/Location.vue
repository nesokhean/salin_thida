<script setup>
import { computed } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { wedding } from '../data/wedding'

const { location } = wedding
const mapsHref = computed(() => location.mapsUrl?.trim() || location.mapsLink)
</script>

<template>
  <section id="location" class="section section--cream section-pattern">
    <div class="container">
      <SectionHeading
        eyebrow="Find Us"
        title="WEDDING LOCATION"
        title-kh="ទីតាំងពិធីមង្គលការ"
        description="We would be honoured to welcome you. Here is where our celebration will take place."
      />

      <div class="location-grid">
        <div class="map-wrap" v-reveal:zoom-in>
          <iframe
            :src="location.mapEmbed"
            title="Map showing the wedding venue"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
          <span class="map-badge"><i class="bi bi-geo-alt-fill"></i> Wedding Venue</span>
        </div>

        <div class="location-details" v-reveal="{ delay: 120 }">
          <p class="location-kicker">The Celebration</p>
          <h3 class="location-title">{{ location.venue }}</h3>
          <p class="location-address khmer">{{ location.khmer }}</p>
          <p class="location-address-en">{{ location.english }}</p>

          <ul class="info-list">
            <li class="info-item">
              <span class="info-icon"><i class="bi bi-calendar-heart"></i></span>
              <div>
                <strong>Date <span class="label-kh khmer">កាលបរិច្ឆេទ</span></strong>
                <p class="khmer">{{ location.dateKh }}</p>
              </div>
            </li>
            <li class="info-item">
              <span class="info-icon"><i class="bi bi-clock"></i></span>
              <div>
                <strong>Time <span class="label-kh khmer">ម៉ោង</span></strong>
                <p class="khmer">ពិធីចាប់ផ្តើម {{ location.timeKh }}</p>
                <p class="info-sub-en">{{ location.time }}</p>
              </div>
            </li>
            <li class="info-item">
              <span class="info-icon"><i class="bi bi-pin-map"></i></span>
              <div>
                <strong>Address <span class="label-kh khmer">អាសយដ្ឋាន</span></strong>
                <p class="khmer">{{ location.khmer }}</p>
              </div>
            </li>
          </ul>

          <a
            v-if="mapsHref"
            class="btn btn-outline-gold"
            :href="mapsHref"
            target="_blank"
            rel="noopener noreferrer"
          >
            VIEW ON GOOGLE MAPS <i class="bi bi-box-arrow-up-right"></i>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
