<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import GuestTable from '../components/admin/GuestTable.vue'
import GuestEditModal from '../components/admin/GuestEditModal.vue'
import ConfirmDialog from '../components/admin/ConfirmDialog.vue'
import KhmerOrnament from '../components/KhmerOrnament.vue'
import { wedding } from '../data/wedding'
import { homePath, navigateTo } from '../router'
import {
  addGuest,
  addGuestsBulk,
  deleteGuest,
  guestList,
  guestStats,
  statusMeta,
  updateGuest,
} from '../utils/guests'

const search = ref('')
const statusFilter = ref('all')
const addForm = reactive({ name: '', phone: '' })
const addError = ref('')
const bulkOpen = ref(false)
const bulkText = ref('')
const bulkMessage = ref('')
const bulkError = ref(false)
const editingGuest = ref(null)
const editOpen = ref(false)
const editError = ref('')
const deleteTarget = ref(null)
const toast = ref('')
let toastTimer = null

const stats = computed(() => [
  {
    key: 'total',
    label: 'Total Guests',
    kh: 'ភ្ញៀវសរុប',
    value: guestStats.value.total,
    icon: 'bi-people',
  },
  {
    key: 'pending',
    label: 'Pending',
    kh: statusMeta.pending.kh,
    value: guestStats.value.pending,
    icon: statusMeta.pending.icon,
  },
  {
    key: 'opened',
    label: 'Opened',
    kh: statusMeta.opened.kh,
    value: guestStats.value.opened,
    icon: statusMeta.opened.icon,
  },
  {
    key: 'confirmed',
    label: 'RSVP Confirmed',
    kh: statusMeta.confirmed.kh,
    value: guestStats.value.confirmed,
    icon: statusMeta.confirmed.icon,
  },
])

const filterOptions = computed(() => [
  { value: 'all', label: 'All guests', count: guestStats.value.total },
  { value: 'pending', label: statusMeta.pending.label, count: guestStats.value.pending },
  { value: 'opened', label: statusMeta.opened.label, count: guestStats.value.opened },
  { value: 'confirmed', label: statusMeta.confirmed.label, count: guestStats.value.confirmed },
  { value: 'declined', label: statusMeta.declined.label, count: guestStats.value.declined },
])

const filteredGuests = computed(() => {
  const term = search.value.trim().toLowerCase()

  return guestList.value.filter((guest) => {
    const matchesTerm =
      !term ||
      guest.name.toLowerCase().includes(term) ||
      guest.phone.toLowerCase().includes(term)
    const matchesStatus = statusFilter.value === 'all' || guest.status === statusFilter.value

    return matchesTerm && matchesStatus
  })
})

const isFiltered = computed(() => Boolean(search.value.trim()) || statusFilter.value !== 'all')

const showToast = (message) => {
  toast.value = message
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 3400)
}

const submitGuest = () => {
  const result = addGuest({ ...addForm })

  if (!result.ok) {
    addError.value = result.error
    return
  }

  addError.value = ''
  addForm.name = ''
  addForm.phone = ''
  statusFilter.value = 'all'
  search.value = ''
  showToast(`Invitation created for ${result.guest.name}.`)
}

const toggleBulk = () => {
  bulkOpen.value = !bulkOpen.value
  bulkMessage.value = ''
}

const submitBulk = () => {
  if (!bulkText.value.trim()) {
    bulkMessage.value = 'Please enter at least one guest name.'
    bulkError.value = true
    return
  }

  const result = addGuestsBulk(bulkText.value)
  const parts = []

  if (result.added) {
    parts.push(`${result.added} invitation${result.added === 1 ? '' : 's'} created`)
  }
  if (result.skipped.length) {
    parts.push(`${result.skipped.length} duplicate${result.skipped.length === 1 ? '' : 's'} skipped`)
  }
  if (result.invalid.length) {
    parts.push(`${result.invalid.length} invalid name${result.invalid.length === 1 ? '' : 's'} skipped`)
  }

  bulkMessage.value = parts.join(' · ') || 'No new guests were added.'
  bulkError.value = result.added === 0

  if (result.added) {
    bulkText.value = ''
    statusFilter.value = 'all'
    search.value = ''
    showToast(parts[0])
  }
}

const openEdit = (guest) => {
  editingGuest.value = guest
  editError.value = ''
  editOpen.value = true
}

const closeEdit = () => {
  editOpen.value = false
  editingGuest.value = null
  editError.value = ''
}

const saveEdit = ({ name, phone }) => {
  if (!editingGuest.value) return

  const result = updateGuest(editingGuest.value.id, { name, phone })

  if (!result.ok) {
    editError.value = result.error
    return
  }

  showToast(`Guest updated: ${result.guest.name}.`)
  closeEdit()
}

const askDelete = (guest) => {
  deleteTarget.value = guest
}

const cancelDelete = () => {
  deleteTarget.value = null
}

const confirmDelete = () => {
  if (!deleteTarget.value) return

  const name = deleteTarget.value.name
  deleteGuest(deleteTarget.value.id)
  deleteTarget.value = null
  showToast(`Invitation removed for ${name}.`)
}

const goHome = () => navigateTo('/')

onMounted(() => {
  document.body.classList.remove('invitation-locked', 'intro-active', 'invitation-opened')
  document.body.classList.add('admin-page-active')
})

onBeforeUnmount(() => {
  clearTimeout(toastTimer)
  document.body.classList.remove('admin-page-active')
})
</script>

<template>
  <div class="admin-page">
    <div class="admin-background" aria-hidden="true"></div>

    <header class="admin-topbar">
      <div class="admin-container admin-topbar__inner">
        <a class="admin-brand" :href="homePath" @click.prevent="goHome">
          <span class="admin-brand__mark">{{ wedding.couple.monogram }}</span>
          <span class="admin-brand__text">
            <strong>{{ wedding.couple.groom.english }} &amp; {{ wedding.couple.bride.english }}</strong>
            <small>Invitation Manager</small>
          </span>
        </a>

        <div class="admin-topbar__actions">
          <span class="admin-local-pill"><i class="bi bi-hdd"></i> Local prototype</span>
          <a class="admin-topbar__link" :href="homePath" @click.prevent="goHome">
            <i class="bi bi-arrow-left"></i> View invitation
          </a>
        </div>
      </div>
    </header>

    <main class="admin-main">
      <section class="admin-hero">
        <div class="admin-container admin-hero__inner">
          <div class="admin-hero__content">
            <p class="admin-eyebrow">Khmer Wedding · Guest Management</p>
            <h1>Personalized invitations,<br /><span>beautifully managed.</span></h1>
            <p class="admin-hero__desc">
              Create a unique invitation for every guest, share it in seconds, and follow local
              RSVP responses from one elegant dashboard.
            </p>
            <div class="admin-hero__meta">
              <span><i class="bi bi-calendar-heart"></i> {{ wedding.hero.dateEn }}</span>
              <span><i class="bi bi-geo-alt"></i> {{ wedding.location.nameEn }}</span>
            </div>
          </div>

          <div class="admin-hero__emblem" aria-hidden="true">
            <span class="admin-hero__seal">S <i class="bi bi-heart-fill"></i> T</span>
            <KhmerOrnament light class="admin-hero__ornament" />
            <span class="admin-hero__script">Together Forever</span>
          </div>
        </div>
      </section>

      <section class="admin-container admin-stats" aria-label="Guest statistics">
        <article
          v-for="stat in stats"
          :key="stat.key"
          class="stat-card"
          :class="`stat-card--${stat.key}`"
        >
          <span class="stat-card__icon"><i class="bi" :class="stat.icon" aria-hidden="true"></i></span>
          <div class="stat-card__body">
            <p>{{ stat.label }}</p>
            <strong>{{ stat.value }}</strong>
            <small class="khmer">{{ stat.kh }}</small>
          </div>
        </article>
      </section>

      <section class="admin-container admin-workspace">
        <aside class="admin-panel add-panel">
          <div class="panel-heading">
            <div>
              <p class="panel-eyebrow">New invitation</p>
              <h2>Add a guest</h2>
            </div>
            <span class="panel-icon"><i class="bi bi-person-plus"></i></span>
          </div>

          <form class="guest-form" novalidate @submit.prevent="submitGuest">
            <div class="form-field">
              <label class="form-label" for="guest-name">
                Guest name <span class="label-kh khmer">ឈ្មោះភ្ញៀវ</span>
              </label>
              <input
                id="guest-name"
                v-model="addForm.name"
                type="text"
                class="form-control"
                :class="{ 'is-invalid': addError }"
                placeholder="Mr. Sokha"
                maxlength="80"
                autocomplete="off"
              />
            </div>

            <div class="form-field">
              <label class="form-label" for="guest-phone">
                Phone <span class="label-kh khmer">លេខទូរស័ព្ទ</span>
                <span class="optional">optional</span>
              </label>
              <input
                id="guest-phone"
                v-model="addForm.phone"
                type="tel"
                class="form-control"
                placeholder="+855 12 345 678"
                maxlength="24"
                autocomplete="off"
              />
            </div>

            <small v-if="addError" class="error-text">{{ addError }}</small>

            <button class="btn btn-gold w-100" type="submit">
              Add Guest <i class="bi bi-arrow-right"></i>
            </button>
          </form>

          <div class="bulk-section">
            <button class="bulk-toggle" type="button" @click="toggleBulk">
              <span><i class="bi bi-people"></i> Add multiple guests</span>
              <i class="bi" :class="bulkOpen ? 'bi-chevron-up' : 'bi-chevron-down'"></i>
            </button>

            <div v-if="bulkOpen" class="bulk-body">
              <label class="form-label" for="bulk-guests">
                One guest per line
                <span class="optional">optional phone after a pipe</span>
              </label>
              <textarea
                id="bulk-guests"
                v-model="bulkText"
                class="form-control"
                rows="5"
                placeholder="Mr. Sokha&#10;Mrs. Dara | 012 345 678&#10;Mr. Vibol"
              ></textarea>
              <p class="bulk-message" :class="{ 'is-error': bulkError }">{{ bulkMessage }}</p>
              <button class="btn btn-outline-gold w-100" type="button" @click="submitBulk">
                Add Guests <i class="bi bi-plus-lg"></i>
              </button>
            </div>
          </div>

          <p class="local-note">
            <i class="bi bi-info-circle"></i>
            Guest data and statuses are stored in this browser with localStorage.
          </p>
        </aside>

        <section class="admin-panel list-panel">
          <div class="list-heading">
            <div>
              <p class="panel-eyebrow">Guest list</p>
              <h2>Invitations</h2>
              <p class="list-count">{{ filteredGuests.length }} of {{ guestList.length }} guests</p>
            </div>

            <div class="search-box">
              <i class="bi bi-search" aria-hidden="true"></i>
              <input
                v-model="search"
                type="search"
                placeholder="Search guests by name..."
                aria-label="Search guests by name"
              />
              <button v-if="search" type="button" aria-label="Clear search" @click="search = ''">
                <i class="bi bi-x-lg" aria-hidden="true"></i>
              </button>
            </div>
          </div>

          <div class="filter-chips" role="group" aria-label="Filter guests by status">
            <button
              v-for="filter in filterOptions"
              :key="filter.value"
              type="button"
              class="filter-chip"
              :class="{ 'is-active': statusFilter === filter.value }"
              @click="statusFilter = filter.value"
            >
              {{ filter.label }}
              <span>{{ filter.count }}</span>
            </button>
          </div>

          <GuestTable
            :guests="filteredGuests"
            :filtered="isFiltered"
            @edit="openEdit"
            @delete="askDelete"
            @notify="showToast"
          />

          <p class="list-footnote">
            <i class="bi bi-shield-check"></i>
            “Opened” and RSVP statuses only reflect activity in this browser. Cross-device tracking
            needs a backend.
          </p>
        </section>
      </section>

      <section class="admin-container admin-info">
        <article>
          <span><i class="bi bi-link-45deg"></i></span>
          <div>
            <h3>Unique guest links</h3>
            <p>Every invitation includes the guest name and a unique ID, so each URL is personal.</p>
          </div>
        </article>
        <article>
          <span><i class="bi bi-share"></i></span>
          <div>
            <h3>Share anywhere</h3>
            <p>Copy a link or send it through Telegram, Messenger, WhatsApp, or the device share sheet.</p>
          </div>
        </article>
        <article>
          <span><i class="bi bi-envelope-paper-heart"></i></span>
          <div>
            <h3>Local RSVP</h3>
            <p>Responses appear here immediately on this device. No backend or fake tracking data.</p>
          </div>
        </article>
      </section>
    </main>

    <Transition name="admin-toast">
      <div v-if="toast" class="admin-toast" role="status">
        <i class="bi bi-check-circle"></i>
        {{ toast }}
      </div>
    </Transition>

    <GuestEditModal
      :open="editOpen"
      :guest="editingGuest"
      :error="editError"
      @close="closeEdit"
      @save="saveEdit"
    />

    <ConfirmDialog
      :open="Boolean(deleteTarget)"
      title="Delete this invitation?"
      :message="
        deleteTarget
          ? `This removes ${deleteTarget.name} and their unique link from this browser. This cannot be undone.`
          : ''
      "
      confirm-label="Delete guest"
      @cancel="cancelDelete"
      @confirm="confirmDelete"
    />
  </div>
</template>

<style scoped>
.admin-page {
  position: relative;
  min-height: 100vh;
  background: #f7f0e4;
  color: #3e1019;
  overflow-x: hidden;
}

.admin-background {
  position: fixed;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(circle at 8% 0%, rgba(194, 162, 95, 0.18), transparent 32%),
    radial-gradient(circle at 92% 8%, rgba(92, 28, 43, 0.08), transparent 34%),
    linear-gradient(180deg, #fbf7f0 0%, #f5ecdd 100%);
  pointer-events: none;
}

.admin-background::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url('../assets/khmer-pattern.svg');
  background-size: 180px 180px;
  opacity: 0.035;
}

.admin-container {
  position: relative;
  z-index: 1;
  width: min(1220px, calc(100% - 2.5rem));
  margin: 0 auto;
}

.admin-topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: 1px solid rgba(169, 130, 60, 0.2);
  background: rgba(251, 247, 240, 0.86);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.admin-topbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 76px;
}

.admin-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  color: #3e1019;
  text-decoration: none;
}

.admin-brand__mark {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 1px solid rgba(169, 130, 60, 0.48);
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, #fffdf9, #efe2ca);
  color: #5c1c2b;
  font-family: var(--font-serif);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.admin-brand__text {
  display: grid;
  gap: 0.05rem;
}

.admin-brand__text strong {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.03em;
}

.admin-brand__text small {
  font-family: var(--font-sans);
  font-size: 0.58rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #a9823c;
}

.admin-topbar__actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.admin-local-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.36rem 0.7rem;
  border: 1px solid rgba(169, 130, 60, 0.24);
  border-radius: 999px;
  background: rgba(255, 253, 249, 0.6);
  font-size: 0.64rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  color: #8a6a2f;
}

.admin-topbar__link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 1rem;
  border: 1px solid rgba(169, 130, 60, 0.45);
  border-radius: 999px;
  background: transparent;
  color: #5c1c2b;
  font-family: var(--font-sans);
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
}

.admin-topbar__link:hover,
.admin-topbar__link:focus-visible {
  background: linear-gradient(135deg, #dcc487, #b98f3f);
  color: #2c1812;
  outline: none;
  transform: translateY(-1px);
}

.admin-main {
  position: relative;
  z-index: 1;
  padding-bottom: 4rem;
}

.admin-hero {
  position: relative;
  padding: clamp(3rem, 7vw, 5.5rem) 0 clamp(2.5rem, 5vw, 4rem);
  overflow: hidden;
}

.admin-hero::before {
  content: '';
  position: absolute;
  top: -45%;
  left: 50%;
  width: min(900px, 120%);
  aspect-ratio: 1;
  border: 1px solid rgba(169, 130, 60, 0.12);
  border-radius: 50%;
  transform: translateX(-50%);
  pointer-events: none;
}

.admin-hero__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(2rem, 6vw, 5rem);
}

.admin-hero__content {
  max-width: 650px;
}

.admin-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 1rem;
  font-family: var(--font-sans);
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #a9823c;
}

.admin-eyebrow::before {
  content: '';
  width: 34px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #c2a25f);
}

.admin-hero h1 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(2.5rem, 5.6vw, 4.4rem);
  font-weight: 500;
  line-height: 1.06;
  letter-spacing: -0.01em;
  color: #3e1019;
}

.admin-hero h1 span {
  font-style: italic;
  color: #8a5f2f;
}

.admin-hero__desc {
  max-width: 540px;
  margin: 1.3rem 0 1.4rem;
  font-size: clamp(0.86rem, 1.4vw, 0.98rem);
  line-height: 1.85;
  color: #7a675b;
}

.admin-hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem 1.5rem;
  font-size: 0.72rem;
  color: #7a675b;
}

.admin-hero__meta span {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.admin-hero__meta i {
  color: #a9823c;
}

.admin-hero__emblem {
  position: relative;
  display: grid;
  justify-items: center;
  flex: 0 0 auto;
  width: clamp(220px, 25vw, 300px);
  aspect-ratio: 1;
  padding: 2rem 1.4rem;
  border: 1px solid rgba(169, 130, 60, 0.34);
  border-radius: 50%;
  background: radial-gradient(circle at 50% 40%, rgba(255, 253, 249, 0.9), rgba(239, 226, 202, 0.4));
  box-shadow: 0 30px 70px rgba(92, 28, 43, 0.1), inset 0 0 0 8px rgba(255, 253, 249, 0.5);
  align-content: center;
}

.admin-hero__emblem::before {
  content: '';
  position: absolute;
  inset: 12px;
  border: 1px dashed rgba(169, 130, 60, 0.35);
  border-radius: 50%;
  animation: spin 34s linear infinite;
}

.admin-hero__seal {
  font-family: var(--font-serif);
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 600;
  letter-spacing: 0.05em;
  color: #5c1c2b;
}

.admin-hero__seal i {
  margin: 0 0.1em;
  color: #c2a25f;
  font-size: 0.6em;
  vertical-align: 0.15em;
}

.admin-hero__ornament {
  width: 140px;
  margin: 0.6rem auto;
}

.admin-hero__script {
  font-family: var(--font-script);
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  line-height: 1.2;
  color: #a9823c;
}

.admin-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.9rem;
  margin-top: -0.5rem;
  margin-bottom: 1.4rem;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 1.1rem 1.15rem;
  border: 1px solid rgba(169, 130, 60, 0.24);
  border-radius: 16px;
  background: rgba(255, 253, 249, 0.86);
  box-shadow: 0 14px 34px rgba(62, 16, 25, 0.05);
  backdrop-filter: blur(6px);
}

.stat-card__icon {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(169, 130, 60, 0.28);
  border-radius: 12px;
  background: #f6eedf;
  color: #a9823c;
  font-size: 1.05rem;
}

.stat-card--pending .stat-card__icon {
  background: #f7efe0;
  color: #8a6a2f;
}

.stat-card--opened .stat-card__icon {
  background: #e8f1fa;
  color: #2f6391;
}

.stat-card--confirmed .stat-card__icon {
  background: #e7f4ec;
  color: #276d4b;
}

.stat-card__body {
  display: grid;
  gap: 0.05rem;
  min-width: 0;
}

.stat-card__body p {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #9a887a;
}

.stat-card__body strong {
  font-family: var(--font-serif);
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1.05;
  color: #3e1019;
}

.stat-card__body small {
  font-size: 0.66rem;
  color: #a9823c;
}

.admin-workspace {
  display: grid;
  grid-template-columns: 340px minmax(0, 1fr);
  gap: 1.2rem;
  align-items: start;
}

.admin-panel {
  border: 1px solid rgba(169, 130, 60, 0.24);
  border-radius: 20px;
  background: rgba(255, 253, 249, 0.9);
  box-shadow: 0 22px 55px rgba(62, 16, 25, 0.07);
  backdrop-filter: blur(6px);
}

.add-panel {
  position: sticky;
  top: 96px;
  padding: 1.4rem;
}

.panel-heading,
.list-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.panel-eyebrow {
  margin: 0 0 0.25rem;
  font-family: var(--font-sans);
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #a9823c;
}

.panel-heading h2,
.list-heading h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.55rem;
  font-weight: 600;
  color: #3e1019;
}

.panel-icon {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(135deg, #e4cd91, #b98f3f);
  color: #2c1812;
  font-size: 1rem;
  box-shadow: 0 10px 22px rgba(185, 143, 63, 0.28);
}

.guest-form {
  display: grid;
  gap: 0.9rem;
  margin-top: 1.2rem;
}

.form-field {
  display: grid;
  gap: 0.15rem;
}

.optional {
  margin-left: 0.25rem;
  font-family: var(--font-sans);
  font-size: 0.58rem;
  font-weight: 400;
  letter-spacing: 0.04em;
  text-transform: none;
  color: #a99a8e;
}

.guest-form .btn,
.bulk-body .btn {
  margin-top: 0.2rem;
  padding-top: 0.85rem;
  padding-bottom: 0.85rem;
}

.bulk-section {
  margin-top: 1.1rem;
  padding-top: 1.1rem;
  border-top: 1px solid rgba(169, 130, 60, 0.18);
}

.bulk-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: #7a5c2c;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease;
}

.bulk-toggle span {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.bulk-toggle:hover,
.bulk-toggle:focus-visible {
  color: #5c1c2b;
  outline: none;
}

.bulk-body {
  display: grid;
  gap: 0.7rem;
  margin-top: 0.9rem;
}

.bulk-body textarea {
  resize: vertical;
  font-size: 0.82rem;
  line-height: 1.7;
}

.bulk-message {
  margin: 0;
  font-size: 0.72rem;
  line-height: 1.5;
  color: #276d4b;
}

.bulk-message:empty {
  display: none;
}

.bulk-message.is-error {
  color: #ab3344;
}

.local-note {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  margin: 1.2rem 0 0;
  padding-top: 1rem;
  border-top: 1px solid rgba(169, 130, 60, 0.18);
  font-size: 0.66rem;
  line-height: 1.6;
  color: #9a887a;
}

.local-note i {
  margin-top: 0.1rem;
  color: #a9823c;
}

.list-panel {
  min-width: 0;
  padding: 1.4rem;
}

.list-heading {
  align-items: center;
  flex-wrap: wrap;
}

.list-count {
  margin: 0.15rem 0 0;
  font-size: 0.7rem;
  color: #9a887a;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  width: min(280px, 100%);
  padding: 0.55rem 0.7rem;
  border: 1px solid rgba(169, 130, 60, 0.28);
  border-radius: 12px;
  background: #fffdf9;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.search-box:focus-within {
  border-color: rgba(169, 130, 60, 0.7);
  box-shadow: 0 0 0 0.2rem rgba(194, 162, 95, 0.14);
}

.search-box i {
  color: #a9823c;
  font-size: 0.85rem;
}

.search-box input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  color: #3e1019;
  font-family: var(--font-sans);
  font-size: 0.8rem;
  outline: none;
}

.search-box input::placeholder {
  color: #b2a396;
}

.search-box input::-webkit-search-cancel-button {
  display: none;
}

.search-box button {
  display: grid;
  place-items: center;
  border: 0;
  background: transparent;
  color: #a9823c;
  font-size: 0.75rem;
  cursor: pointer;
}

.filter-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 1.15rem 0 0.6rem;
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.42rem 0.72rem;
  border: 1px solid rgba(169, 130, 60, 0.24);
  border-radius: 999px;
  background: transparent;
  color: #8a776b;
  font-family: var(--font-sans);
  font-size: 0.66rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.filter-chip span {
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 0.25rem;
  border-radius: 999px;
  background: rgba(169, 130, 60, 0.12);
  font-size: 0.58rem;
}

.filter-chip:hover,
.filter-chip:focus-visible {
  border-color: rgba(169, 130, 60, 0.55);
  color: #5c1c2b;
  outline: none;
}

.filter-chip.is-active {
  border-color: transparent;
  background: linear-gradient(135deg, #dcc487, #b98f3f);
  color: #2c1812;
}

.filter-chip.is-active span {
  background: rgba(44, 24, 18, 0.14);
}

.list-footnote {
  margin: 1rem 0 0;
  padding-top: 0.9rem;
  border-top: 1px solid rgba(169, 130, 60, 0.14);
  font-size: 0.66rem;
  line-height: 1.6;
  color: #9a887a;
}

.list-footnote i {
  margin-right: 0.25rem;
  color: #a9823c;
}

.admin-info {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1.2rem;
}

.admin-info article {
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;
  padding: 1.1rem;
  border: 1px solid rgba(169, 130, 60, 0.2);
  border-radius: 16px;
  background: rgba(255, 253, 249, 0.6);
}

.admin-info article > span {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: #f6eedf;
  color: #a9823c;
}

.admin-info h3 {
  margin: 0 0 0.25rem;
  font-family: var(--font-serif);
  font-size: 1.05rem;
  color: #3e1019;
}

.admin-info p {
  margin: 0;
  font-size: 0.72rem;
  line-height: 1.65;
  color: #8a776b;
}

.admin-toast {
  position: fixed;
  right: 1.25rem;
  bottom: 1.25rem;
  z-index: 6000;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  max-width: min(360px, calc(100vw - 2rem));
  padding: 0.8rem 1rem;
  border: 1px solid rgba(169, 130, 60, 0.4);
  border-radius: 12px;
  background: #fffdf8;
  color: #3e1019;
  font-size: 0.78rem;
  box-shadow: 0 22px 55px rgba(62, 16, 25, 0.2);
}

.admin-toast i {
  color: #276d4b;
  font-size: 1rem;
}

.admin-toast-enter-active,
.admin-toast-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.admin-toast-enter-from,
.admin-toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 1080px) {
  .admin-hero__emblem {
    display: none;
  }

  .admin-workspace {
    grid-template-columns: 1fr;
  }

  .add-panel {
    position: static;
  }
}

@media (max-width: 860px) {
  .admin-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .admin-info {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .admin-container {
    width: calc(100% - 1.5rem);
  }

  .admin-topbar__inner {
    min-height: 68px;
  }

  .admin-local-pill {
    display: none;
  }

  .admin-brand__text small {
    display: none;
  }

  .admin-topbar__link {
    padding: 0.55rem 0.8rem;
    font-size: 0.6rem;
  }

  .admin-hero h1 {
    font-size: clamp(2.1rem, 9vw, 3rem);
  }

  .admin-stats {
    gap: 0.65rem;
  }

  .stat-card {
    padding: 0.85rem;
    gap: 0.65rem;
  }

  .stat-card__icon {
    width: 38px;
    height: 38px;
  }

  .stat-card__body strong {
    font-size: 1.45rem;
  }

  .add-panel,
  .list-panel {
    padding: 1.1rem;
    border-radius: 16px;
  }

  .search-box {
    width: 100%;
  }

  .admin-toast {
    left: 0.75rem;
    right: 0.75rem;
    bottom: 0.75rem;
    max-width: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .admin-hero__emblem::before {
    animation: none;
  }
}
</style>
