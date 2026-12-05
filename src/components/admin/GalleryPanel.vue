<script setup>
import { onMounted, ref } from 'vue'
import { wedding } from '../../data/wedding'
import { getWeddingGallery, saveWeddingGallery } from '../../services/weddingService'

const clone = (value) => JSON.parse(JSON.stringify(value))

const photos = ref(clone(wedding.gallery))
const loading = ref(true)
const saving = ref(false)
const error = ref('')
const notice = ref('')

const emptyPhoto = () => ({
  src: '',
  alt: '',
  caption: '',
  featured: false,
})

const load = async () => {
  loading.value = true
  error.value = ''

  try {
    const data = await getWeddingGallery()
    photos.value = data === null ? clone(wedding.gallery) : clone(data)
  } catch (err) {
    error.value = err?.message || 'Unable to load gallery photos.'
  } finally {
    loading.value = false
  }
}

const addPhoto = () => {
  photos.value.unshift(emptyPhoto())
}

const removePhoto = (index) => {
  photos.value.splice(index, 1)
}

const movePhoto = (index, direction) => {
  const target = index + direction
  if (target < 0 || target >= photos.value.length) return

  const [item] = photos.value.splice(index, 1)
  photos.value.splice(target, 0, item)
}

const setFeatured = (index) => {
  photos.value.forEach((photo, photoIndex) => {
    photo.featured = photoIndex === index
  })
}

const save = async () => {
  saving.value = true
  error.value = ''
  notice.value = ''

  try {
    photos.value = await saveWeddingGallery(photos.value)
    notice.value = 'Gallery saved. The public invitation will use it on the next load.'
  } catch (err) {
    error.value = err?.message || 'Unable to save the gallery.'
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
        <p class="dash-eyebrow">Moments</p>
        <h2>Gallery photos</h2>
        <p>Add image URLs, captions and choose the featured photo.</p>
      </div>
      <div class="dash-panel-head__actions">
        <button class="btn dash-btn dash-btn--outline" type="button" :disabled="loading" @click="load">
          <i class="bi bi-arrow-clockwise"></i> Reload
        </button>
        <button class="btn dash-btn dash-btn--outline" type="button" @click="addPhoto">
          <i class="bi bi-plus-lg"></i> Add photo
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

    <p class="dash-hint">
      <i class="bi bi-info-circle"></i>
      The existing pre-wedding photos are bundled with the site. If you replace them with external
      URLs, those links must remain publicly accessible.
    </p>

    <div v-if="loading" class="dash-empty">Loading gallery…</div>

    <div v-else-if="!photos.length" class="dash-card dash-empty">
      <i class="bi bi-images"></i>
      <p>No gallery photos yet.</p>
    </div>

    <form v-else class="dash-form" @submit.prevent="save">
      <div class="dash-gallery-admin">
        <section v-for="(photo, index) in photos" :key="index" class="dash-gallery-card">
          <div class="dash-gallery-card__preview">
            <img v-if="photo.src" :src="photo.src" :alt="photo.alt || 'Gallery photo preview'" />
            <span v-else><i class="bi bi-image"></i></span>
            <span v-if="photo.featured" class="dash-gallery-card__featured">Featured</span>
          </div>

          <div class="dash-gallery-card__body">
            <label class="dash-field">
              <span>Image URL</span>
              <input v-model="photo.src" type="url" maxlength="1500" placeholder="https://..." />
            </label>
            <label class="dash-field">
              <span>Caption</span>
              <input v-model="photo.caption" type="text" maxlength="200" />
            </label>
            <label class="dash-field">
              <span>Alt text</span>
              <input v-model="photo.alt" type="text" maxlength="250" />
            </label>

            <div class="dash-gallery-card__actions">
              <button
                class="dash-link-button"
                type="button"
                :disabled="photo.featured"
                @click="setFeatured(index)"
              >
                <i class="bi bi-star"></i>
                {{ photo.featured ? 'Featured photo' : 'Make featured' }}
              </button>
              <span class="dash-gallery-card__move">
                <button class="dash-icon-button" type="button" title="Move left" @click="movePhoto(index, -1)">
                  <i class="bi bi-arrow-left"></i>
                </button>
                <button class="dash-icon-button" type="button" title="Move right" @click="movePhoto(index, 1)">
                  <i class="bi bi-arrow-right"></i>
                </button>
                <button class="dash-icon-button dash-icon-button--danger" type="button" title="Remove photo" @click="removePhoto(index)">
                  <i class="bi bi-trash3"></i>
                </button>
              </span>
            </div>
          </div>
        </section>
      </div>

      <div class="dash-form-actions">
        <button class="btn dash-btn dash-btn--primary" type="submit" :disabled="saving">
          <span v-if="saving" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
          <template v-else><i class="bi bi-cloud-check"></i> Save gallery</template>
        </button>
      </div>
    </form>
  </div>
</template>
