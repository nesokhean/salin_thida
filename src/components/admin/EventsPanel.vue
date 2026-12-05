<script setup>
import { onMounted, ref } from 'vue'
import { wedding } from '../../data/wedding'
import { getWeddingEvents, saveWeddingEvents } from '../../services/weddingService'

const clone = (value) => JSON.parse(JSON.stringify(value))

const events = ref(clone(wedding.events))
const loading = ref(true)
const saving = ref(false)
const error = ref('')
const notice = ref('')

const emptyEvent = () => ({
  icon: 'bi-heart',
  title: '',
  titleEn: '',
  date: '',
  time: '',
  day: '',
  dayKh: '',
  month: '',
  monthKh: '',
  year: '',
  yearKh: '',
  timeKh: '',
  description: '',
})

const load = async () => {
  loading.value = true
  error.value = ''

  try {
    const data = await getWeddingEvents()
    events.value = data === null ? clone(wedding.events) : clone(data)
  } catch (err) {
    error.value = err?.message || 'Unable to load event details.'
  } finally {
    loading.value = false
  }
}

const addEvent = () => {
  events.value.push(emptyEvent())
}

const removeEvent = (index) => {
  events.value.splice(index, 1)
}

const moveEvent = (index, direction) => {
  const target = index + direction
  if (target < 0 || target >= events.value.length) return

  const [item] = events.value.splice(index, 1)
  events.value.splice(target, 0, item)
}

const save = async () => {
  saving.value = true
  error.value = ''
  notice.value = ''

  try {
    events.value = await saveWeddingEvents(events.value)
    notice.value = 'Event details saved. The public invitation will use them on the next load.'
  } catch (err) {
    error.value = err?.message || 'Unable to save event details.'
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="dash-panel">
    <div class="dash-panel-head">
      <div>
        <p class="dash-eyebrow">Schedule</p>
        <h2>Wedding event details</h2>
        <p>Manage each ceremony, its date, time and Khmer description.</p>
      </div>
      <div class="dash-panel-head__actions">
        <button class="btn dash-btn dash-btn--outline" type="button" :disabled="loading" @click="load">
          <i class="bi bi-arrow-clockwise"></i> Reload
        </button>
        <button class="btn dash-btn dash-btn--outline" type="button" @click="addEvent">
          <i class="bi bi-plus-lg"></i> Add event
        </button>
      </div>
    </div>

    <div v-if="error" class="dash-alert dash-alert--error" role="alert">
      <i class="bi bi-exclamation-octagon"></i>
      <span>{{ error }}</span>
    </div>
    <div v-if="notice" class="dash-alert dash-alert--success" role="status">
      <i class="bi bi-check-circle"></i>
      <span>{{ notice }}</span>
    </div>

    <div v-if="loading" class="dash-empty">Loading event details…</div>

    <div v-else-if="!events.length" class="dash-card dash-empty">
      <i class="bi bi-calendar-plus"></i>
      <p>No events yet. Add the first ceremony.</p>
    </div>

    <form v-else class="dash-form" @submit.prevent="save">
      <section v-for="(event, index) in events" :key="index" class="dash-card dash-item-card">
        <div class="dash-card__head">
          <div>
            <p class="dash-eyebrow">Event {{ index + 1 }}</p>
            <h3>{{ event.titleEn || event.title || 'Untitled event' }}</h3>
          </div>
          <div class="dash-item-card__actions">
            <button class="dash-icon-button" type="button" title="Move up" @click="moveEvent(index, -1)">
              <i class="bi bi-arrow-up"></i>
            </button>
            <button class="dash-icon-button" type="button" title="Move down" @click="moveEvent(index, 1)">
              <i class="bi bi-arrow-down"></i>
            </button>
            <button class="dash-icon-button dash-icon-button--danger" type="button" title="Remove event" @click="removeEvent(index)">
              <i class="bi bi-trash3"></i>
            </button>
          </div>
        </div>

        <div class="dash-form-grid">
          <label class="dash-field">
            <span>English title</span>
            <input v-model="event.titleEn" type="text" maxlength="150" />
          </label>
          <label class="dash-field">
            <span>Khmer title</span>
            <input v-model="event.title" type="text" maxlength="150" class="khmer" />
          </label>
          <label class="dash-field">
            <span>Bootstrap icon class</span>
            <input v-model="event.icon" type="text" maxlength="40" />
            <small>Example: bi-heart or bi-flower2</small>
          </label>
          <label class="dash-field">
            <span>Date text</span>
            <input v-model="event.date" type="text" maxlength="80" />
          </label>
          <label class="dash-field">
            <span>Time text</span>
            <input v-model="event.time" type="text" maxlength="100" />
          </label>
          <label class="dash-field">
            <span>Time in Khmer</span>
            <input v-model="event.timeKh" type="text" maxlength="120" class="khmer" />
          </label>
          <label class="dash-field">
            <span>Day</span>
            <input v-model="event.day" type="text" maxlength="10" />
          </label>
          <label class="dash-field">
            <span>Day in Khmer</span>
            <input v-model="event.dayKh" type="text" maxlength="20" class="khmer" />
          </label>
          <label class="dash-field">
            <span>Month</span>
            <input v-model="event.month" type="text" maxlength="30" />
          </label>
          <label class="dash-field">
            <span>Month in Khmer</span>
            <input v-model="event.monthKh" type="text" maxlength="30" class="khmer" />
          </label>
          <label class="dash-field">
            <span>Year</span>
            <input v-model="event.year" type="text" maxlength="10" />
          </label>
          <label class="dash-field">
            <span>Year in Khmer</span>
            <input v-model="event.yearKh" type="text" maxlength="20" class="khmer" />
          </label>
          <label class="dash-field dash-field--full">
            <span>Description in Khmer</span>
            <textarea v-model="event.description" rows="3" maxlength="700" class="khmer"></textarea>
          </label>
        </div>
      </section>

      <div class="dash-form-actions">
        <button class="btn dash-btn dash-btn--primary" type="submit" :disabled="saving">
          <span v-if="saving" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
          <template v-else><i class="bi bi-cloud-check"></i> Save event details</template>
        </button>
      </div>
    </form>
  </div>
</template>
