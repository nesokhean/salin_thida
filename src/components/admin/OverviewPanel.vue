<script setup>
import { computed, onMounted, ref } from 'vue'
import { authState } from '../../stores/authStore'
import { listGuests } from '../../services/guestService'
import { listRsvps } from '../../services/rsvpService'
import { listWishes } from '../../services/wishesService'
import { getWeddingGallery } from '../../services/weddingService'

const emit = defineEmits(['navigate'])

const loading = ref(true)
const error = ref('')
const guests = ref([])
const rsvps = ref([])
const wishes = ref([])
const gallery = ref([])

const attendingRsvps = computed(() => rsvps.value.filter((item) => item.attendance === 'yes'))
const attendingGuests = computed(() =>
  attendingRsvps.value.reduce((total, item) => total + (Number(item.attendees) || 0), 0),
)
const declinedRsvps = computed(() => rsvps.value.filter((item) => item.attendance === 'no'))

const stats = computed(() => [
  {
    label: 'Guest invitations',
    value: guests.value.length,
    icon: 'bi-people',
    tone: 'burgundy',
    tab: 'guests',
    hint: 'Personalized links created',
  },
  {
    label: 'Confirmed attendance',
    value: attendingRsvps.value.length,
    icon: 'bi-check-circle',
    tone: 'green',
    tab: 'rsvps',
    hint: `${attendingGuests.value} total attendees`,
  },
  {
    label: 'Cannot attend',
    value: declinedRsvps.value.length,
    icon: 'bi-x-circle',
    tone: 'amber',
    tab: 'rsvps',
    hint: 'Declined responses',
  },
  {
    label: 'Guest wishes',
    value: wishes.value.length,
    icon: 'bi-chat-heart',
    tone: 'gold',
    tab: 'wishes',
    hint: 'Blessings received',
  },
])

const recentRsvps = computed(() => rsvps.value.slice(0, 4))

const formatDate = (value) => {
  if (!value) return 'Just now'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Recently'
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

onMounted(async () => {
  try {
    const [guestData, rsvpData, wishData, galleryData] = await Promise.allSettled([
      listGuests(),
      listRsvps(),
      listWishes(),
      getWeddingGallery(),
    ])

    if (guestData.status === 'fulfilled') guests.value = guestData.value
    if (rsvpData.status === 'fulfilled') rsvps.value = rsvpData.value
    if (wishData.status === 'fulfilled') wishes.value = wishData.value
    if (galleryData.status === 'fulfilled') gallery.value = galleryData.value || []

    const rejected = [guestData, rsvpData, wishData, galleryData].find(
      (item) => item.status === 'rejected',
    )
    if (rejected) {
      error.value = rejected.reason?.message || 'Some dashboard data could not be loaded.'
    }
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="dash-panel">
    <div class="dash-welcome">
      <div>
        <p class="dash-eyebrow">Welcome back</p>
        <h2>Your wedding command centre</h2>
        <p>
          Manage the invitation, guest links, RSVP responses and blessings from one protected
          dashboard.
        </p>
      </div>
      <span class="dash-welcome__seal"><i class="bi bi-shield-check"></i></span>
    </div>

    <div v-if="error" class="dash-alert dash-alert--error" role="alert">
      <i class="bi bi-exclamation-octagon"></i>
      <span>{{ error }}</span>
    </div>

    <div class="dash-stat-grid">
      <button
        v-for="stat in stats"
        :key="stat.label"
        type="button"
        class="dash-stat-card"
        :class="`dash-stat-card--${stat.tone}`"
        @click="emit('navigate', stat.tab)"
      >
        <span class="dash-stat-card__icon"><i class="bi" :class="stat.icon"></i></span>
        <span class="dash-stat-card__label">{{ stat.label }}</span>
        <strong v-if="!loading">{{ stat.value }}</strong>
        <strong v-else><span class="spinner-border spinner-border-sm"></span></strong>
        <small>{{ stat.hint }}</small>
      </button>
    </div>

    <div class="dash-two-col">
      <section class="dash-card">
        <div class="dash-card__head">
          <div>
            <p class="dash-eyebrow">Latest replies</p>
            <h3>Recent RSVP responses</h3>
          </div>
          <button class="dash-link-button" type="button" @click="emit('navigate', 'rsvps')">
            View all <i class="bi bi-arrow-right"></i>
          </button>
        </div>

        <div v-if="loading" class="dash-empty">Loading responses…</div>
        <div v-else-if="!recentRsvps.length" class="dash-empty">
          <i class="bi bi-envelope-open"></i>
          <p>No RSVP responses yet.</p>
        </div>
        <ul v-else class="dash-mini-list">
          <li v-for="rsvp in recentRsvps" :key="rsvp.id">
            <span
              class="dash-mini-list__dot"
              :class="rsvp.attendance === 'yes' ? 'is-yes' : 'is-no'"
            ></span>
            <div>
              <strong>{{ rsvp.guestName }}</strong>
              <small>
                {{ rsvp.attendance === 'yes' ? `${rsvp.attendees} attending` : 'Cannot attend' }}
                · {{ formatDate(rsvp.createdAt) }}
              </small>
            </div>
          </li>
        </ul>
      </section>

      <section class="dash-card dash-security-card">
        <div class="dash-card__head">
          <div>
            <p class="dash-eyebrow">Security</p>
            <h3>Protected admin access</h3>
          </div>
          <span class="dash-status-pill"><i class="bi bi-lock-fill"></i> Enabled</span>
        </div>
        <ul class="dash-security-list">
          <li><i class="bi bi-check2"></i> Firebase Authentication session</li>
          <li><i class="bi bi-check2"></i> Verified email required</li>
          <li><i class="bi bi-check2"></i> Admin custom claim enforced</li>
          <li><i class="bi bi-check2"></i> Firestore Security Rules protect private data</li>
        </ul>
        <p class="dash-security-email">
          <span>Signed in as</span>
          <strong>{{ authState.email }}</strong>
        </p>
        <p class="dash-security-note">
          <i class="bi bi-images"></i>
          {{ gallery.length }} gallery photo{{ gallery.length === 1 ? '' : 's' }} currently managed.
        </p>
      </section>
    </div>
  </div>
</template>
