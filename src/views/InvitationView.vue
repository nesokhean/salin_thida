<script setup>
import { onMounted, watchEffect } from 'vue'
import Navbar from '../components/Navbar.vue'
import Hero from '../components/Hero.vue'
import CoupleIntro from '../components/CoupleIntro.vue'
import Countdown from '../components/Countdown.vue'
import LoveStory from '../components/LoveStory.vue'
import Gallery from '../components/Gallery.vue'
import InvitationCard from '../components/InvitationCard.vue'
import WeddingEvents from '../components/WeddingEvents.vue'
import Location from '../components/Location.vue'
import RSVP from '../components/RSVP.vue'
import Wishes from '../components/Wishes.vue'
import MusicPlayer from '../components/MusicPlayer.vue'
import Footer from '../components/Footer.vue'
import { getGuestIdentity } from '../composables/useGuestIdentity'
import { markGuestOpened } from '../utils/guests'
import { wedding } from '../data/wedding'
import { loadWeddingContent } from '../stores/weddingContentStore'

const { guestName, guestId } = getGuestIdentity()

const handleInvitationOpened = () => {
  markGuestOpened({ id: guestId.value, name: guestName.value })
}

watchEffect(() => {
  document.title = guestName.value
    ? `${guestName.value} | ${wedding.couple.groom.khmer} ❤ ${wedding.couple.bride.khmer}`
    : `${wedding.couple.groom.khmer} ❤ ${wedding.couple.bride.khmer} | Khmer Wedding Invitation`
})

onMounted(() => {
  document.body.classList.remove('admin-page-active', 'invitation-opened')
  document.body.classList.add('invitation-locked', 'intro-active')
  loadWeddingContent({ force: true })
})
</script>

<template>
  <Navbar />
  <main>
    <Hero />
    <CoupleIntro />
    <Countdown />
    <LoveStory />
    <Gallery />
    <InvitationCard :guest-name="guestName" />
    <WeddingEvents />
    <Location />
    <RSVP :guest-name="guestName" :guest-id="guestId" />
    <Wishes />
  </main>
  <MusicPlayer :guest-name="guestName" @opened="handleInvitationOpened" />
  <Footer />
</template>
