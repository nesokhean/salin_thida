<script setup>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import Countdown from './components/Countdown.vue'
import LoveStory from './components/LoveStory.vue'
import Gallery from './components/Gallery.vue'
import WeddingEvents from './components/WeddingEvents.vue'
import InvitationCard from './components/InvitationCard.vue'
import Location from './components/Location.vue'
import RSVP from './components/RSVP.vue'
import Wishes from './components/Wishes.vue'
import MusicPlayer from './components/MusicPlayer.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <Navbar />
  <main>
    <Hero />
    <Countdown />
    <LoveStory />
    <Gallery />
    <WeddingEvents />
    <InvitationCard />
    <Location />
    <RSVP />
    <Wishes />
  </main>
  <Footer />
  <MusicPlayer />
</template>
