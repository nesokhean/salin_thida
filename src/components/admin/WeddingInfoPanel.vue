<script setup>
import { onMounted, reactive, ref } from 'vue'
import { wedding } from '../../data/wedding'
import { getWeddingSettings, saveWeddingSettings } from '../../services/weddingService'

const clone = (value) => JSON.parse(JSON.stringify(value))

const defaultSettings = () => ({
  hero: {
    dateDisplay: wedding.hero.dateDisplay,
    dateEn: wedding.hero.dateEn,
    dateKh: wedding.hero.dateKh,
    lunarKh: wedding.hero.lunarKh || '',
  },
  countdownTarget: wedding.countdownTarget,
  location: {
    venue: wedding.location.venue,
    venueEn: wedding.location.venueEn || '',
    khmer: wedding.location.khmer,
    english: wedding.location.english,
    mapsUrl: wedding.location.mapsUrl || '',
    mapsLink: wedding.location.mapsLink || '',
    mapEmbed: wedding.location.mapEmbed || '',
    dateKh: wedding.location.dateKh,
    dateEn: wedding.location.dateEn || '',
    time: wedding.location.time,
    timeKh: wedding.location.timeKh,
  },
  invitation: {
    headingKh: wedding.invitation.headingKh,
    introKh: wedding.invitation.introKh,
    introEn: wedding.invitation.introEn,
    detailsEn: wedding.invitation.detailsEn,
    closingKh: wedding.invitation.closingKh,
  },
  parents: {
    groom: {
      labelKh: wedding.parents.groom.labelKh,
      labelEn: wedding.parents.groom.labelEn,
      father: wedding.parents.groom.father,
      mother: wedding.parents.groom.mother,
    },
    bride: {
      labelKh: wedding.parents.bride.labelKh,
      labelEn: wedding.parents.bride.labelEn,
      father: wedding.parents.bride.father,
      mother: wedding.parents.bride.mother,
    },
  },
  hashtag: wedding.hashtag,
  music: {
    title: wedding.music.title,
    playlistUrl: wedding.music.playlistUrl,
    pageUrl: wedding.music.pageUrl,
  },
})

const form = reactive(defaultSettings())
const loading = ref(true)
const saving = ref(false)
const error = ref('')
const notice = ref('')

const applySettings = (settings) => {
  if (!settings) return

  if (settings.hero) Object.assign(form.hero, settings.hero)
  if (settings.location) Object.assign(form.location, settings.location)
  if (settings.invitation) Object.assign(form.invitation, settings.invitation)
  if (settings.parents?.groom) Object.assign(form.parents.groom, settings.parents.groom)
  if (settings.parents?.bride) Object.assign(form.parents.bride, settings.parents.bride)
  if (settings.music) Object.assign(form.music, settings.music)
  if (settings.countdownTarget) form.countdownTarget = settings.countdownTarget
  if (settings.hashtag) form.hashtag = settings.hashtag
}

const load = async () => {
  loading.value = true
  error.value = ''

  try {
    const settings = await getWeddingSettings()
    if (settings) {
      applySettings(settings)
    }
  } catch (err) {
    error.value = err?.message || 'Unable to load wedding settings.'
  } finally {
    loading.value = false
  }
}

const save = async () => {
  saving.value = true
  error.value = ''
  notice.value = ''

  try {
    await saveWeddingSettings(form)
    notice.value = 'Wedding information saved. The public invitation will use it on the next load.'
  } catch (err) {
    error.value = err?.message || 'Unable to save wedding information.'
  } finally {
    saving.value = false
  }
}

const reset = () => {
  Object.assign(form, defaultSettings())
  notice.value = 'Form reset to the original wedding content. Save to publish the reset.'
}

onMounted(load)
</script>

<template>
  <div class="dash-panel">
    <div class="dash-panel-head">
      <div>
        <p class="dash-eyebrow">Public content</p>
        <h2>Wedding information</h2>
        <p>Update the date, venue, invitation text and music shown to guests.</p>
      </div>
      <button class="btn dash-btn dash-btn--outline" type="button" :disabled="loading" @click="load">
        <i class="bi bi-arrow-clockwise"></i> Reload
      </button>
    </div>

    <div v-if="error" class="dash-alert dash-alert--error" role="alert">
      <i class="bi bi-exclamation-octagon"></i>
      <span>{{ error }}</span>
    </div>
    <div v-if="notice" class="dash-alert dash-alert--success" role="status">
      <i class="bi bi-check-circle"></i>
      <span>{{ notice }}</span>
    </div>

    <form class="dash-form" @submit.prevent="save">
      <section class="dash-card">
        <div class="dash-card__head">
          <div>
            <p class="dash-eyebrow">Hero & countdown</p>
            <h3>Wedding date</h3>
          </div>
          <span class="dash-card__icon"><i class="bi bi-calendar-heart"></i></span>
        </div>
        <div class="dash-form-grid">
          <label class="dash-field">
            <span>Date display</span>
            <input v-model="form.hero.dateDisplay" type="text" maxlength="80" />
          </label>
          <label class="dash-field">
            <span>Date in English</span>
            <input v-model="form.hero.dateEn" type="text" maxlength="80" />
          </label>
          <label class="dash-field">
            <span>Date in Khmer</span>
            <input v-model="form.hero.dateKh" type="text" maxlength="120" class="khmer" />
          </label>
          <label class="dash-field dash-field--full">
            <span>Lunar date (Khmer)</span>
            <input v-model="form.hero.lunarKh" type="text" maxlength="200" class="khmer" />
          </label>
          <label class="dash-field">
            <span>Countdown target (ISO with timezone)</span>
            <input v-model="form.countdownTarget" type="text" maxlength="40" />
            <small>Example: 2027-01-18T16:00:00+07:00</small>
          </label>
          <label class="dash-field">
            <span>Hashtag</span>
            <input v-model="form.hashtag" type="text" maxlength="80" />
          </label>
        </div>
      </section>

      <section class="dash-card">
        <div class="dash-card__head">
          <div>
            <p class="dash-eyebrow">Venue</p>
            <h3>Location details</h3>
          </div>
          <span class="dash-card__icon"><i class="bi bi-geo-alt"></i></span>
        </div>
        <div class="dash-form-grid">
          <label class="dash-field">
            <span>Venue name (Khmer)</span>
            <input v-model="form.location.venue" type="text" maxlength="150" class="khmer" />
          </label>
          <label class="dash-field">
            <span>Venue name (English)</span>
            <input v-model="form.location.venueEn" type="text" maxlength="150" />
          </label>
          <label class="dash-field dash-field--full">
            <span>Address in Khmer</span>
            <input v-model="form.location.khmer" type="text" maxlength="250" class="khmer" />
          </label>
          <label class="dash-field dash-field--full">
            <span>Address in English</span>
            <input v-model="form.location.english" type="text" maxlength="250" />
          </label>
          <label class="dash-field">
            <span>Date note in Khmer</span>
            <input v-model="form.location.dateKh" type="text" maxlength="100" class="khmer" />
          </label>
          <label class="dash-field">
            <span>Date note in English</span>
            <input v-model="form.location.dateEn" type="text" maxlength="100" />
          </label>
          <label class="dash-field">
            <span>Time text</span>
            <input v-model="form.location.time" type="text" maxlength="60" />
          </label>
          <label class="dash-field">
            <span>Time in Khmer</span>
            <input v-model="form.location.timeKh" type="text" maxlength="80" class="khmer" />
          </label>
          <label class="dash-field dash-field--full">
            <span>Google Maps link</span>
            <input v-model="form.location.mapsLink" type="url" maxlength="1000" />
          </label>
          <label class="dash-field dash-field--full">
            <span>Google Maps embed URL</span>
            <input v-model="form.location.mapEmbed" type="url" maxlength="1500" />
          </label>
        </div>
      </section>

      <section class="dash-card">
        <div class="dash-card__head">
          <div>
            <p class="dash-eyebrow">Invitation</p>
            <h3>Words for your guests</h3>
          </div>
          <span class="dash-card__icon"><i class="bi bi-envelope-heart"></i></span>
        </div>
        <div class="dash-form-grid">
          <label class="dash-field">
            <span>Invitation heading in Khmer</span>
            <input v-model="form.invitation.headingKh" type="text" maxlength="120" class="khmer" />
          </label>
          <label class="dash-field dash-field--full">
            <span>Invitation introduction in Khmer</span>
            <textarea v-model="form.invitation.introKh" rows="5" maxlength="1500" class="khmer"></textarea>
          </label>
          <label class="dash-field dash-field--full">
            <span>Invitation introduction in English</span>
            <textarea v-model="form.invitation.introEn" rows="3" maxlength="1000"></textarea>
          </label>
          <label class="dash-field dash-field--full">
            <span>English date and venue note</span>
            <textarea v-model="form.invitation.detailsEn" rows="3" maxlength="1000"></textarea>
          </label>
          <label class="dash-field dash-field--full">
            <span>Closing message in Khmer</span>
            <textarea v-model="form.invitation.closingKh" rows="3" maxlength="800" class="khmer"></textarea>
          </label>
        </div>
        <div class="dash-form-grid dash-form-grid--spaced">
          <label class="dash-field"><span>Groom's parents label (Khmer)</span><input v-model="form.parents.groom.labelKh" type="text" maxlength="120" class="khmer" /></label>
          <label class="dash-field"><span>Groom's parents label (English)</span><input v-model="form.parents.groom.labelEn" type="text" maxlength="120" /></label>
          <label class="dash-field"><span>Groom's father</span><input v-model="form.parents.groom.father" type="text" maxlength="120" class="khmer" /></label>
          <label class="dash-field"><span>Groom's mother</span><input v-model="form.parents.groom.mother" type="text" maxlength="120" class="khmer" /></label>
          <label class="dash-field"><span>Bride's parents label (Khmer)</span><input v-model="form.parents.bride.labelKh" type="text" maxlength="120" class="khmer" /></label>
          <label class="dash-field"><span>Bride's parents label (English)</span><input v-model="form.parents.bride.labelEn" type="text" maxlength="120" /></label>
          <label class="dash-field"><span>Bride's father</span><input v-model="form.parents.bride.father" type="text" maxlength="120" class="khmer" /></label>
          <label class="dash-field"><span>Bride's mother</span><input v-model="form.parents.bride.mother" type="text" maxlength="120" class="khmer" /></label>
        </div>
      </section>

      <section class="dash-card">
        <div class="dash-card__head">
          <div>
            <p class="dash-eyebrow">Music</p>
            <h3>Wedding soundtrack</h3>
          </div>
          <span class="dash-card__icon"><i class="bi bi-music-note-beamed"></i></span>
        </div>
        <div class="dash-form-grid">
          <label class="dash-field dash-field--full">
            <span>Song title</span>
            <input v-model="form.music.title" type="text" maxlength="150" class="khmer" />
          </label>
          <label class="dash-field dash-field--full">
            <span>SoundCloud playlist URL</span>
            <input v-model="form.music.playlistUrl" type="url" maxlength="700" />
          </label>
          <label class="dash-field dash-field--full">
            <span>SoundCloud page URL</span>
            <input v-model="form.music.pageUrl" type="url" maxlength="700" />
          </label>
        </div>
      </section>

      <div class="dash-form-actions">
        <button class="btn dash-btn dash-btn--outline" type="button" :disabled="saving" @click="reset">
          Reset form
        </button>
        <button class="btn dash-btn dash-btn--primary" type="submit" :disabled="saving || loading">
          <span v-if="saving" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
          <template v-else><i class="bi bi-cloud-check"></i> Save wedding information</template>
        </button>
      </div>
    </form>
  </div>
</template>
