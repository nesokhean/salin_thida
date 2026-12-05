<script setup>
import { wedding } from '../../data/wedding'
import { homePath, navigateTo } from '../../router'

const props = defineProps({
  activeTab: { type: String, default: 'overview' },
  open: { type: Boolean, default: false },
})

const emit = defineEmits(['select', 'close'])

const items = [
  { key: 'overview', label: 'Overview', icon: 'bi-grid-1x2' },
  { key: 'wedding', label: 'Wedding Info', icon: 'bi-heart-pulse' },
  { key: 'events', label: 'Event Details', icon: 'bi-calendar-heart' },
  { key: 'gallery', label: 'Gallery', icon: 'bi-images' },
  { key: 'guests', label: 'Guests', icon: 'bi-people' },
  { key: 'rsvps', label: 'RSVP Submissions', icon: 'bi-envelope-check' },
  { key: 'wishes', label: 'Guest Wishes', icon: 'bi-chat-heart' },
]

const goHome = () => {
  emit('close')
  navigateTo('/')
}
</script>

<template>
  <aside class="dash-sidebar" :class="{ 'is-open': open }" aria-label="Admin navigation">
    <div class="dash-sidebar__brand">
      <span class="dash-sidebar__mark">{{ wedding.couple.monogram }}</span>
      <div>
        <strong>{{ wedding.couple.groom.english }} &amp; {{ wedding.couple.bride.english }}</strong>
        <small>Secure Admin</small>
      </div>
    </div>

    <nav class="dash-sidebar__nav">
      <button
        v-for="item in items"
        :key="item.key"
        type="button"
        class="dash-nav-item"
        :class="{ 'is-active': activeTab === item.key }"
        @click="emit('select', item.key)"
      >
        <i class="bi" :class="item.icon" aria-hidden="true"></i>
        <span>{{ item.label }}</span>
      </button>
    </nav>

    <div class="dash-sidebar__footer">
      <a class="dash-sidebar__home" :href="homePath" @click.prevent="goHome">
        <i class="bi bi-box-arrow-up-right"></i>
        View invitation
      </a>
      <p><i class="bi bi-shield-check"></i> Protected by Firebase custom claims and Firestore rules.</p>
    </div>
  </aside>
</template>
