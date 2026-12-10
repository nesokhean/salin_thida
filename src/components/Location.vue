<script setup>
import { computed } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { wedding } from '../data/wedding'

const { location, reception, weddingDates } = wedding
const officialMapsUrl = 'https://maps.app.goo.gl/d5V1jm5Wno8g7EKfA'
const legacyMapsUrl = 'https://maps.app.goo.gl/QaPa8TZo3bCBMqST7'
const mapsHref = computed(() => {
  const configuredUrl = location.mapsUrl?.trim()
  return !configuredUrl || configuredUrl === legacyMapsUrl ? officialMapsUrl : configuredUrl
})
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
          <h3 class="location-title khmer">{{ location.venue }}</h3>
          <p class="location-address-en">{{ location.venueEn }}</p>
          <p class="location-address khmer">{{ location.khmer }}</p>
          <p class="location-address-en">{{ location.english }}</p>

          <ul class="info-list">
            <li class="info-item">
              <span class="info-icon"><i class="bi bi-calendar-heart"></i></span>
              <div>
                <strong>Main Reception <span class="label-kh khmer">ពិធីភោជនាហារ</span></strong>
                <p class="khmer">{{ reception.dateKh }}</p>
                <p class="info-sub-en">{{ reception.dateEn }}</p>
              </div>
            </li>
            <li class="info-item">
              <span class="info-icon"><i class="bi bi-clock"></i></span>
              <div>
                <strong>Time <span class="label-kh khmer">ម៉ោង</span></strong>
                <p class="khmer">ពិធីចាប់ផ្តើម {{ reception.timeKh }}</p>
                <p class="info-sub-en">{{ reception.time }}</p>
              </div>
            </li>
            <li class="info-item">
              <span class="info-icon"><i class="bi bi-calendar2-week"></i></span>
              <div>
                <strong>Ceremony Days <span class="label-kh khmer">ថ្ងៃកម្មវិធី</span></strong>
                <p class="khmer">{{ weddingDates.day1.dayLabelKh }}</p>
                <p class="khmer">{{ weddingDates.day2.dayLabelKh }}</p>
                <p class="info-sub-en">{{ weddingDates.lunarKh }}</p>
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

          <div class="location-actions">
            <a
              v-if="mapsHref"
              class="btn btn-gold"
              :href="mapsHref"
              target="_blank"
              rel="noopener noreferrer"
            >
              GET DIRECTIONS <i class="bi bi-signpost-split"></i>
            </a>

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
    </div>
  </section>
</template>
