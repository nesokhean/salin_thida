<script setup>
import KhmerOrnament from './KhmerOrnament.vue'
import LotusDecoration from './LotusDecoration.vue'
import { wedding } from '../data/wedding'

defineProps({
  guestName: { type: String, default: '' },
})

const { couple, location, invitation } = wedding
</script>

<template>
  <section id="invitation" class="section invitation-section">
    <div class="invitation-pattern" aria-hidden="true"></div>
    <LotusDecoration tone="light" class="invitation-lotus invitation-lotus--left" />
    <LotusDecoration tone="light" class="invitation-lotus invitation-lotus--right" />

    <div class="container position-relative">
      <div class="invitation-card" v-reveal:zoom-in>
        <span class="invitation-corner invitation-corner--tl" aria-hidden="true"></span>
        <span class="invitation-corner invitation-corner--tr" aria-hidden="true"></span>
        <span class="invitation-corner invitation-corner--bl" aria-hidden="true"></span>
        <span class="invitation-corner invitation-corner--br" aria-hidden="true"></span>

        <p class="invitation-eyebrow">Together With Our Families</p>
        <h2 class="invitation-title khmer-display">{{ invitation.headingKh }}</h2>
        <KhmerOrnament class="invitation-ornament" />

        <div class="guest-greeting" :class="{ 'guest-greeting--general': !guestName }">
          <p class="guest-greeting-label khmer">សូមគោរពអញ្ជើញ</p>
          <p v-if="guestName" class="guest-greeting-name khmer-display">{{ guestName }}</p>
          <p class="guest-greeting-line khmer">
            សូមគោរពអញ្ជើញចូលរួមក្នុងពិធីអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ
          </p>
        </div>

        <p class="invitation-text khmer">{{ invitation.introKh }}</p>
        <p class="invitation-text-en">{{ invitation.introEn }}</p>

        <div class="parents-grid">
          <div class="parent-block">
            <p class="parent-role khmer">{{ invitation.parents.groom.labelKh }}</p>
            <p class="parent-role-en">{{ invitation.parents.groom.labelEn }}</p>
            <p class="parent-names khmer">{{ invitation.parents.groom.father }}</p>
            <p class="parent-names khmer">{{ invitation.parents.groom.mother }}</p>
          </div>
          <div class="parent-block">
            <p class="parent-role khmer">{{ invitation.parents.bride.labelKh }}</p>
            <p class="parent-role-en">{{ invitation.parents.bride.labelEn }}</p>
            <p class="parent-names khmer">{{ invitation.parents.bride.father }}</p>
            <p class="parent-names khmer">{{ invitation.parents.bride.mother }}</p>
          </div>
        </div>

        <div class="invitation-names">
          <div>
            <p class="invitation-name khmer">{{ couple.groom.khmer }}</p>
            <p class="invitation-name-en">{{ couple.groom.fullNameEn || couple.groom.english }}</p>
          </div>
          <span class="invitation-heart" aria-hidden="true"><i class="bi bi-heart-fill"></i></span>
          <div>
            <p class="invitation-name khmer">{{ couple.bride.khmer }}</p>
            <p class="invitation-name-en">{{ couple.bride.fullNameEn || couple.bride.english }}</p>
          </div>
        </div>

        <p class="invitation-closing khmer">{{ invitation.closingKh }}</p>
        <p class="invitation-text-en invitation-text-en--detail">{{ invitation.detailsEn }}</p>

        <div class="invitation-meta">
          <div class="invitation-meta-item">
            <i class="bi bi-calendar-heart"></i>
            <span class="khmer">{{ location.dateKh }}</span>
          </div>
          <div class="invitation-meta-item">
            <i class="bi bi-clock"></i>
            <span class="khmer">{{ location.timeKh }}</span>
          </div>
          <div class="invitation-meta-item">
            <i class="bi bi-geo-alt"></i>
            <span class="khmer">{{ location.khmer }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
