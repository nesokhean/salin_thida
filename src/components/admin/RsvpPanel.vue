<script setup>
import { computed, onMounted, ref } from 'vue'
import ConfirmDialog from './ConfirmDialog.vue'
import { deleteRsvp, listRsvps } from '../../services/rsvpService'

const rsvps = ref([])
const loading = ref(true)
const error = ref('')
const search = ref('')
const filter = ref('all')
const deleteTarget = ref(null)

const filtered = computed(() => {
  const term = search.value.trim().toLowerCase()

  return rsvps.value.filter((item) => {
    const matchesTerm =
      !term ||
      item.guestName.toLowerCase().includes(term) ||
      item.message.toLowerCase().includes(term)
    const matchesFilter = filter.value === 'all' || item.attendance === filter.value

    return matchesTerm && matchesFilter
  })
})

const stats = computed(() => {
  const attending = rsvps.value.filter((item) => item.attendance === 'yes')
  const declined = rsvps.value.filter((item) => item.attendance === 'no')
  const attendees = attending.reduce((total, item) => total + (Number(item.attendees) || 0), 0)

  return {
    total: rsvps.value.length,
    attending: attending.length,
    declined: declined.length,
    attendees,
  }
})

const formatDate = (value) => {
  if (!value) return 'Just now'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Recently'
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

const load = async () => {
  loading.value = true
  error.value = ''

  try {
    rsvps.value = await listRsvps()
  } catch (err) {
    error.value = err?.message || 'Unable to load RSVP responses.'
  } finally {
    loading.value = false
  }
}

const confirmDelete = async () => {
  if (!deleteTarget.value) return

  try {
    await deleteRsvp(deleteTarget.value.id)
    rsvps.value = rsvps.value.filter((item) => item.id !== deleteTarget.value.id)
    deleteTarget.value = null
  } catch (err) {
    error.value = err?.message || 'Unable to delete this RSVP.'
    deleteTarget.value = null
  }
}

onMounted(load)
</script>

<template>
  <div class="dash-panel">
    <div class="dash-panel-head">
      <div>
        <p class="dash-eyebrow">Guest replies</p>
        <h2>RSVP submissions</h2>
        <p>View attendance confirmations and messages saved securely in Firestore.</p>
      </div>
      <button class="btn dash-btn dash-btn--outline" type="button" :disabled="loading" @click="load">
        <i class="bi bi-arrow-clockwise"></i> Refresh
      </button>
    </div>

    <div v-if="error" class="dash-alert dash-alert--error" role="alert">
      <i class="bi bi-exclamation-octagon"></i>
      <span>{{ error }}</span>
    </div>

    <div class="dash-stat-grid dash-stat-grid--compact">
      <div class="dash-mini-stat">
        <span>Total replies</span>
        <strong>{{ stats.total }}</strong>
      </div>
      <div class="dash-mini-stat">
        <span>Confirmed</span>
        <strong>{{ stats.attending }}</strong>
      </div>
      <div class="dash-mini-stat">
        <span>Cannot attend</span>
        <strong>{{ stats.declined }}</strong>
      </div>
      <div class="dash-mini-stat">
        <span>Total attendees</span>
        <strong>{{ stats.attendees }}</strong>
      </div>
    </div>

    <section class="dash-card">
      <div class="dash-toolbar">
        <div class="dash-search">
          <i class="bi bi-search"></i>
          <input v-model="search" type="search" placeholder="Search name or message…" aria-label="Search RSVPs" />
          <button v-if="search" type="button" aria-label="Clear search" @click="search = ''">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>

        <div class="dash-filter-chips">
          <button
            v-for="option in [
              { value: 'all', label: 'All' },
              { value: 'yes', label: 'Attending' },
              { value: 'no', label: 'Declined' },
            ]"
            :key="option.value"
            type="button"
            class="dash-filter-chip"
            :class="{ 'is-active': filter === option.value }"
            @click="filter = option.value"
          >
            {{ option.label }}
          </button>
        </div>
      </div>

      <div v-if="loading" class="dash-empty">Loading RSVP responses…</div>
      <div v-else-if="!filtered.length" class="dash-empty">
        <i class="bi bi-envelope-open"></i>
        <p>No RSVP responses match this view.</p>
      </div>

      <div v-else class="dash-response-list">
        <article v-for="rsvp in filtered" :key="rsvp.id" class="dash-response">
          <span class="dash-response__avatar">{{ rsvp.guestName.charAt(0).toUpperCase() }}</span>
          <div class="dash-response__body">
            <div class="dash-response__head">
              <strong>{{ rsvp.guestName }}</strong>
              <span
                class="dash-response__status"
                :class="rsvp.attendance === 'yes' ? 'is-yes' : 'is-no'"
              >
                {{ rsvp.attendance === 'yes' ? `${rsvp.attendees} attending` : 'Cannot attend' }}
              </span>
            </div>
            <p v-if="rsvp.message" class="dash-response__message khmer">“{{ rsvp.message }}”</p>
            <small class="dash-response__date">{{ formatDate(rsvp.createdAt) }}</small>
          </div>
          <button
            class="dash-icon-button dash-icon-button--danger"
            type="button"
            title="Delete RSVP"
            @click="deleteTarget = rsvp"
          >
            <i class="bi bi-trash3"></i>
          </button>
        </article>
      </div>
    </section>

    <ConfirmDialog
      :open="Boolean(deleteTarget)"
      title="Delete this RSVP?"
      :message="deleteTarget ? `Remove the RSVP from ${deleteTarget.guestName}? This cannot be undone.` : ''"
      confirm-label="Delete RSVP"
      @cancel="deleteTarget = null"
      @confirm="confirmDelete"
    />
  </div>
</template>
