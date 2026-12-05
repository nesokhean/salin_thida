<script setup>
import { onMounted, reactive, ref } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { wedding } from '../data/wedding'
import { isFirebaseConfigured } from '../firebase/config'
import { listWishes, submitWish } from '../services/wishesService'

const wishes = ref([...wedding.wishes])
const latestWishId = ref(null)
const submitting = ref(false)
const submitError = ref('')

const form = reactive({
  name: '',
  message: '',
})

const errors = reactive({
  name: '',
  message: '',
})

const initials = (name) => name.trim().charAt(0).toUpperCase() || '❤'

const formatTime = (wish) => {
  if (wish.time) return wish.time
  if (!wish.createdAt) return 'Just now'

  const date = new Date(wish.createdAt)
  if (Number.isNaN(date.getTime())) return 'Recently'

  const seconds = Math.max(0, Math.round((Date.now() - date.getTime()) / 1000))
  if (seconds < 60) return 'Just now'

  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

const addWish = async () => {
  errors.name = form.name.trim() ? '' : 'Please share your name.'
  errors.message = form.message.trim() ? '' : 'Please write a short wish.'
  if (Object.values(errors).some(Boolean)) return

  submitting.value = true
  submitError.value = ''

  try {
    if (isFirebaseConfigured) {
      await submitWish({ name: form.name, message: form.message })
      wishes.value = await listWishes()
      latestWishId.value = wishes.value[0]?.id || null
    } else {
      const wish = {
        id: Date.now(),
        name: form.name.trim(),
        message: form.message.trim(),
        time: 'Just now',
      }

      wishes.value.unshift(wish)
      latestWishId.value = wish.id
    }

    form.name = ''
    form.message = ''
  } catch (error) {
    submitError.value =
      error?.message || 'Unable to send your wish right now. Please check your connection and try again.'
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  if (!isFirebaseConfigured) return

  try {
    wishes.value = await listWishes()
  } catch (error) {
    submitError.value = error?.message || 'Unable to load guest wishes right now.'
  }
})
</script>

<template>
  <section id="wishes" class="section section--cream section-pattern">
    <div class="container">
      <SectionHeading
        eyebrow="With Love"
        title="WISHES FROM OUR GUESTS"
        title-kh="ពាក្យជូនពរ"
        description="Leave a little note of love and blessings for our new journey together."
      />

      <div v-if="wishes.length" class="wishes-grid" aria-live="polite">
        <article
          v-for="wish in wishes"
          :key="wish.id"
          class="wish-card"
          :class="{ 'wish-card--new': wish.id === latestWishId }"
          v-reveal:zoom-in
        >
          <i class="bi bi-quote wish-quote"></i>
          <p class="wish-message khmer">{{ wish.message }}</p>
          <div class="wish-footer">
            <span class="wish-avatar">{{ initials(wish.name) }}</span>
            <div>
              <p class="wish-name">{{ wish.name }}</p>
              <p class="wish-time">{{ formatTime(wish) }}</p>
            </div>
          </div>
        </article>
      </div>

      <div class="wish-form-card" v-reveal>
        <div class="text-center mb-4">
          <h3 class="wish-form-title">Send Your Blessings</h3>
          <p class="khmer wish-form-subtitle">សូមទុកពាក្យជូនពរដ៏ផ្អែមល្ហែមសម្រាប់ពួកយើង</p>
        </div>

        <form novalidate @submit.prevent="addWish">
          <div class="row g-3">
            <div class="col-12 col-md-4">
              <label class="form-label" for="wish-name">Your Name <span class="label-kh khmer">ឈ្មោះរបស់អ្នក</span></label>
              <input
                id="wish-name"
                v-model="form.name"
                type="text"
                class="form-control"
                :class="{ 'is-invalid': errors.name }"
                placeholder="Your name"
              />
              <small v-if="errors.name" class="error-text">{{ errors.name }}</small>
            </div>
            <div class="col-12 col-md-8">
              <label class="form-label" for="wish-message">Your Wish <span class="label-kh khmer">ពាក្យជូនពរ</span></label>
              <textarea
                id="wish-message"
                v-model="form.message"
                class="form-control"
                :class="{ 'is-invalid': errors.message }"
                rows="3"
                maxlength="300"
                placeholder="Write a message of love and blessings..."
              ></textarea>
              <div class="d-flex justify-content-between align-items-center">
                <small v-if="errors.message" class="error-text">{{ errors.message }}</small>
                <small class="char-count ms-auto">{{ form.message.length }}/300</small>
              </div>
            </div>
            <div class="col-12 text-center">
              <p v-if="submitError" class="error-text wish-submit-error" role="alert">
                <i class="bi bi-exclamation-circle"></i> {{ submitError }}
              </p>
              <button class="btn btn-gold" type="submit" :disabled="submitting">
                <span v-if="submitting" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
                <template v-else>Send Wish <i class="bi bi-heart"></i></template>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
