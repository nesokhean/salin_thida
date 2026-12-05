<script setup>
import { computed, onMounted, ref } from 'vue'
import ConfirmDialog from './ConfirmDialog.vue'
import { deleteWish, listWishes } from '../../services/wishesService'

const wishes = ref([])
const loading = ref(true)
const error = ref('')
const search = ref('')
const deleteTarget = ref(null)

const filtered = computed(() => {
  const term = search.value.trim().toLowerCase()
  if (!term) return wishes.value

  return wishes.value.filter(
    (wish) =>
      wish.name.toLowerCase().includes(term) || wish.message.toLowerCase().includes(term),
  )
})

const formatDate = (value) => {
  if (!value) return 'Recently'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Recently'
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

const load = async () => {
  loading.value = true
  error.value = ''

  try {
    wishes.value = await listWishes()
  } catch (err) {
    error.value = err?.message || 'Unable to load guest wishes.'
  } finally {
    loading.value = false
  }
}

const confirmDelete = async () => {
  if (!deleteTarget.value) return

  try {
    await deleteWish(deleteTarget.value.id)
    wishes.value = wishes.value.filter((item) => item.id !== deleteTarget.value.id)
    deleteTarget.value = null
  } catch (err) {
    error.value = err?.message || 'Unable to delete this wish.'
    deleteTarget.value = null
  }
}

onMounted(load)
</script>

<template>
  <div class="dash-panel">
    <div class="dash-panel-head">
      <div>
        <p class="dash-eyebrow">Blessings</p>
        <h2>Guest wishes</h2>
        <p>Read and manage the messages guests leave on the invitation.</p>
      </div>
      <button class="btn dash-btn dash-btn--outline" type="button" :disabled="loading" @click="load">
        <i class="bi bi-arrow-clockwise"></i> Refresh
      </button>
    </div>

    <div v-if="error" class="dash-alert dash-alert--error" role="alert">
      <i class="bi bi-exclamation-octagon"></i>
      <span>{{ error }}</span>
    </div>

    <section class="dash-card">
      <div class="dash-card__head">
        <div>
          <p class="dash-eyebrow">Received</p>
          <h3>{{ wishes.length }} wish{{ wishes.length === 1 ? '' : 'es' }}</h3>
        </div>
        <div class="dash-search dash-search--compact">
          <i class="bi bi-search"></i>
          <input v-model="search" type="search" placeholder="Search wishes…" aria-label="Search wishes" />
          <button v-if="search" type="button" aria-label="Clear search" @click="search = ''">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
      </div>

      <div v-if="loading" class="dash-empty">Loading wishes…</div>
      <div v-else-if="!filtered.length" class="dash-empty">
        <i class="bi bi-chat-heart"></i>
        <p>No wishes match this view yet.</p>
      </div>

      <div v-else class="dash-wish-grid">
        <article v-for="wish in filtered" :key="wish.id" class="dash-wish">
          <i class="bi bi-quote"></i>
          <p class="khmer">{{ wish.message }}</p>
          <footer>
            <span>{{ wish.name.charAt(0).toUpperCase() }}</span>
            <div>
              <strong>{{ wish.name }}</strong>
              <small>{{ formatDate(wish.createdAt) }}</small>
            </div>
            <button
              class="dash-icon-button dash-icon-button--danger"
              type="button"
              title="Delete wish"
              @click="deleteTarget = wish"
            >
              <i class="bi bi-trash3"></i>
            </button>
          </footer>
        </article>
      </div>
    </section>

    <ConfirmDialog
      :open="Boolean(deleteTarget)"
      title="Delete this wish?"
      :message="deleteTarget ? `Remove the wish from ${deleteTarget.name}? This cannot be undone.` : ''"
      confirm-label="Delete wish"
      @cancel="deleteTarget = null"
      @confirm="confirmDelete"
    />
  </div>
</template>
