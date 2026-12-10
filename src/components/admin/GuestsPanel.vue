<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import GuestTable from './GuestTable.vue'
import GuestEditModal from './GuestEditModal.vue'
import ConfirmDialog from './ConfirmDialog.vue'
import { guestList, getSeedGuests, statusMeta } from '../../utils/guests'
import { buildInvitationLink } from '../../utils/guests'
import * as XLSX from 'xlsx'
import {
  createGuest,
  createGuestsBulk,
  deleteGuestRecord,
  subscribeGuests,
  updateGuestRecord,
} from '../../services/guestService'
import { listRsvps } from '../../services/rsvpService'

const guests = ref([])
const rsvps = ref([])
const loading = ref(true)
const error = ref('')
const search = ref('')
const statusFilter = ref('all')

const addForm = reactive({ name: '', phone: '' })
const addError = ref('')
const adding = ref(false)
const bulkOpen = ref(false)
const bulkText = ref('')
const bulkMessage = ref('')
const bulkError = ref(false)
const bulkBusy = ref(false)
const migrating = ref(false)

const editingGuest = ref(null)
const editOpen = ref(false)
const editError = ref('')
const deleteTarget = ref(null)
const toast = ref('')
let toastTimer = null
let stopGuests = null

const normalizeKey = (value) => String(value || '').trim().toLowerCase()

const mergedGuests = computed(() =>
  guests.value.map((guest) => {
    const rsvp = rsvps.value.find(
      (item) =>
        (guest.id && item.guestId === guest.id) ||
        normalizeKey(item.guestName) === normalizeKey(guest.name),
    )

    if (!rsvp) return guest

    return {
      ...guest,
      status: rsvp.attendance === 'yes' ? 'confirmed' : 'declined',
      rsvp,
    }
  }),
)

const stats = computed(() => ({
  total: mergedGuests.value.length,
  pending: mergedGuests.value.filter((guest) => guest.status === 'pending').length,
  confirmed: mergedGuests.value.filter((guest) => guest.status === 'confirmed').length,
  declined: mergedGuests.value.filter((guest) => guest.status === 'declined').length,
}))

const filterOptions = computed(() => [
  { value: 'all', label: 'All guests', count: stats.value.total },
  { value: 'pending', label: statusMeta.pending.label, count: stats.value.pending },
  { value: 'confirmed', label: statusMeta.confirmed.label, count: stats.value.confirmed },
  { value: 'declined', label: statusMeta.declined.label, count: stats.value.declined },
])

const filteredGuests = computed(() => {
  const term = search.value.trim().toLowerCase()

  return mergedGuests.value.filter((guest) => {
    const matchesTerm =
      !term || guest.name.toLowerCase().includes(term) || guest.phone.toLowerCase().includes(term)
    const matchesStatus = statusFilter.value === 'all' || guest.status === statusFilter.value

    return matchesTerm && matchesStatus
  })
})

const isFiltered = computed(() => Boolean(search.value.trim()) || statusFilter.value !== 'all')
const localGuests = computed(() => guestList.value)

const showToast = (message) => {
  toast.value = message
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 3400)
}

const submitGuest = async () => {
  addError.value = ''
  adding.value = true

  try {
    const guest = await createGuest(addForm)
    addForm.name = ''
    addForm.phone = ''
    search.value = ''
    statusFilter.value = 'all'
    showToast(`Invitation created for ${guest.name}.`)
  } catch (err) {
    addError.value = err?.message || 'Unable to create the guest invitation.'
  } finally {
    adding.value = false
  }
}

const toggleBulk = () => {
  bulkOpen.value = !bulkOpen.value
  bulkMessage.value = ''
}

const submitBulk = async () => {
  if (!bulkText.value.trim()) {
    bulkMessage.value = 'Please enter at least one guest name.'
    bulkError.value = true
    return
  }

  bulkBusy.value = true
  bulkMessage.value = ''
  bulkError.value = false

  try {
    const result = await createGuestsBulk(bulkText.value)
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
      search.value = ''
      statusFilter.value = 'all'
      showToast(parts[0])
    }
  } catch (err) {
    bulkMessage.value = err?.message || 'Unable to add guests.'
    bulkError.value = true
  } finally {
    bulkBusy.value = false
  }
}

const importLocalGuests = async () => {
  if (!localGuests.value.length) return

  migrating.value = true
  bulkError.value = false
  bulkMessage.value = ''

  try {
    const text = localGuests.value
      .map((guest) => `${guest.name}${guest.phone ? ` | ${guest.phone}` : ''}`)
      .join('\n')
    const result = await createGuestsBulk(text)
    bulkMessage.value = `${result.added} local invitation${result.added === 1 ? '' : 's'} imported · ${result.skipped.length} duplicate${result.skipped.length === 1 ? '' : 's'} skipped`
    bulkError.value = result.added === 0
    if (result.added) showToast(`${result.added} local invitation${result.added === 1 ? '' : 's'} imported.`)
  } catch (err) {
    bulkMessage.value = err?.message || 'Unable to import local guests.'
    bulkError.value = true
  } finally {
    migrating.value = false
  }
}

const exportGuestsExcel = () => {
  const source = mergedGuests.value.length ? mergedGuests.value : getSeedGuests()
  const rows = source.map((guest, index) => ({
    'No.': index + 1,
    'Guest Name': guest.name || '',
    'Phone': guest.phone || '',
    'Status': statusMeta[guest.status]?.label || guest.status || 'Pending',
    'Invitation Link': buildInvitationLink(guest),
    'Guest ID': guest.id || '',
    'Created At': guest.createdAt || '',
    'Updated At': guest.updatedAt || '',
  }))

  const worksheet = XLSX.utils.json_to_sheet(rows)
  worksheet['!cols'] = [
    { wch: 6 },
    { wch: 28 },
    { wch: 18 },
    { wch: 16 },
    { wch: 72 },
    { wch: 24 },
    { wch: 24 },
    { wch: 24 },
  ]

  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Guest List')
  XLSX.writeFile(workbook, 'SALIN_THIDA_Guest_List.xlsx', { bookType: 'xlsx' })
  showToast(`Exported ${rows.length} guest${rows.length === 1 ? '' : 's'} to Excel.`)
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

const saveEdit = async ({ name, phone }) => {
  if (!editingGuest.value) return
  editError.value = ''

  try {
    await updateGuestRecord(editingGuest.value.id, { name, phone })
    showToast(`Guest updated: ${name}.`)
    closeEdit()
  } catch (err) {
    editError.value = err?.message || 'Unable to update the guest.'
  }
}

const askDelete = (guest) => {
  deleteTarget.value = guest
}

const confirmDelete = async () => {
  if (!deleteTarget.value) return

  const name = deleteTarget.value.name

  try {
    await deleteGuestRecord(deleteTarget.value.id)
    deleteTarget.value = null
    showToast(`Invitation removed for ${name}.`)
  } catch (err) {
    deleteTarget.value = null
    showToast(err?.message || 'Unable to delete the guest.')
  }
}

onMounted(async () => {
  stopGuests = subscribeGuests(
    (data) => {
      guests.value = data
      loading.value = false
    },
    (err) => {
      error.value = err?.message || 'Unable to load the guest list.'
      loading.value = false
    },
  )

  try {
    rsvps.value = await listRsvps()
  } catch (err) {
    error.value = err?.message || 'Unable to load RSVP responses.'
  }
})

onBeforeUnmount(() => {
  stopGuests?.()
  clearTimeout(toastTimer)
})
</script>

<template>
  <div class="dash-panel">
    <div class="dash-panel-head">
      <div>
        <p class="dash-eyebrow">Personalized invitations</p>
        <h2>Guest records</h2>
        <p>Create unique invitation links, edit guest details and share each link securely.</p>
      </div>
      <div class="dash-panel-head__actions">
        <button class="btn dash-btn dash-btn--outline" type="button" @click="exportGuestsExcel">
          <i class="bi bi-file-earmark-excel"></i> Export Excel
        </button>
      </div>
    </div>

    <div v-if="error" class="dash-alert dash-alert--error" role="alert">
      <i class="bi bi-exclamation-octagon"></i>
      <span>{{ error }}</span>
    </div>

    <div class="dash-stat-grid dash-stat-grid--compact">
      <div class="dash-mini-stat">
        <span>Total</span>
        <strong>{{ stats.total }}</strong>
      </div>
      <div class="dash-mini-stat">
        <span>Pending</span>
        <strong>{{ stats.pending }}</strong>
      </div>
      <div class="dash-mini-stat">
        <span>Confirmed</span>
        <strong>{{ stats.confirmed }}</strong>
      </div>
      <div class="dash-mini-stat">
        <span>Declined</span>
        <strong>{{ stats.declined }}</strong>
      </div>
    </div>

    <div class="dash-split">
      <aside class="dash-card">
        <div class="dash-card__head">
          <div>
            <p class="dash-eyebrow">New invitation</p>
            <h3>Add a guest</h3>
          </div>
          <span class="dash-card__icon"><i class="bi bi-person-plus"></i></span>
        </div>

        <form class="dash-form" @submit.prevent="submitGuest">
          <label class="dash-field">
            <span>Guest name</span>
            <input v-model="addForm.name" type="text" maxlength="80" placeholder="Mr. Sokha" autocomplete="off" />
          </label>
          <p v-if="addError" class="dash-inline-error">{{ addError }}</p>
          <button class="btn dash-btn dash-btn--primary" type="submit" :disabled="adding">
            <span v-if="adding" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
            <template v-else>Add guest <i class="bi bi-arrow-right"></i></template>
          </button>
        </form>

        <div v-if="localGuests.length" class="dash-hint dash-hint--import">
          <i class="bi bi-database-down"></i>
          <span>
            {{ localGuests.length }} guest{{ localGuests.length === 1 ? '' : 's' }} from the previous local version can be imported into Firestore.
          </span>
          <button class="dash-link-button" type="button" :disabled="migrating" @click="importLocalGuests">
            {{ migrating ? 'Importing…' : 'Import now' }}
          </button>
        </div>

        <div class="dash-bulk">
          <button class="dash-bulk__toggle" type="button" @click="toggleBulk">
            <span><i class="bi bi-people"></i> Add multiple guests</span>
            <i class="bi" :class="bulkOpen ? 'bi-chevron-up' : 'bi-chevron-down'"></i>
          </button>

          <div v-if="bulkOpen" class="dash-bulk__body">
            <label class="dash-field">
              <span>One guest per line</span>
              <textarea
                v-model="bulkText"
                rows="5"
                placeholder="Mr. Sokha&#10;Mrs. Dara | 012 345 678&#10;Mr. Vibol"
              ></textarea>
            </label>
            <p class="dash-bulk__help">Optional phone number after a pipe character.</p>
            <p v-if="bulkMessage" class="dash-bulk__message" :class="{ 'is-error': bulkError }">
              {{ bulkMessage }}
            </p>
            <button class="btn dash-btn dash-btn--outline" type="button" :disabled="bulkBusy" @click="submitBulk">
              <span v-if="bulkBusy" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
              <template v-else>Create invitations <i class="bi bi-plus-lg"></i></template>
            </button>
          </div>
        </div>
      </aside>

      <section class="dash-card">
        <div class="dash-card__head">
          <div>
            <p class="dash-eyebrow">Guest list</p>
            <h3>Invitations</h3>
            <p class="dash-card__sub">{{ filteredGuests.length }} of {{ mergedGuests.length }} guests</p>
          </div>
        </div>

        <div class="dash-search">
          <i class="bi bi-search"></i>
          <input v-model="search" type="search" placeholder="Search by name or phone…" aria-label="Search guests" />
          <button v-if="search" type="button" aria-label="Clear search" @click="search = ''">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>

        <div class="dash-filter-chips" role="group" aria-label="Filter guests">
          <button
            v-for="filter in filterOptions"
            :key="filter.value"
            type="button"
            class="dash-filter-chip"
            :class="{ 'is-active': statusFilter === filter.value }"
            @click="statusFilter = filter.value"
          >
            {{ filter.label }} <span>{{ filter.count }}</span>
          </button>
        </div>

        <div v-if="loading" class="dash-empty">Loading guest list…</div>
        <GuestTable
          v-else
          :guests="filteredGuests"
          :filtered="isFiltered"
          @edit="openEdit"
          @delete="askDelete"
          @notify="showToast"
        />
      </section>
    </div>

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
          ? `This removes ${deleteTarget.name} and their unique link from Firestore. This cannot be undone.`
          : ''
      "
      confirm-label="Delete guest"
      @cancel="deleteTarget = null"
      @confirm="confirmDelete"
    />
  </div>
</template>
