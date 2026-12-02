<script setup>
import SectionHeading from './SectionHeading.vue'
import { location } from '../data/wedding'
</script>

<template>
  <section id="location" class="section section--cream section-pattern">
    <div class="container">
      <SectionHeading
        eyebrow="Find Us"
        title="Wedding Location"
        title-kh="ទីតាំងមង្គលការ"
        description="We would be honoured to welcome you. Here is where our celebration will take place."
      />

      <div class="location-grid">
        <div class="map-wrap" v-reveal>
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
          <p class="location-address khmer">{{ location.nameKh }}</p>
          <p class="location-address-en">{{ location.nameEn }}</p>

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
                <p class="khmer">{{ location.nameKh }}</p>
              </div>
            </li>
          </ul>

          <a class="btn btn-outline-gold" :href="location.mapsLink" target="_blank" rel="noopener noreferrer">
            View on Google Maps <i class="bi bi-box-arrow-up-right"></i>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
