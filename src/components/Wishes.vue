<script setup>
import { reactive, ref } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { wedding } from '../data/wedding'

const wishes = ref([...wedding.wishes])
const latestWishId = ref(null)

const form = reactive({
  name: '',
  message: '',
})

const errors = reactive({
  name: '',
  message: '',
})

const initials = (name) => name.trim().charAt(0).toUpperCase() || '❤'

const addWish = () => {
  errors.name = form.name.trim() ? '' : 'Please share your name.'
  errors.message = form.message.trim() ? '' : 'Please write a short wish.'
  if (Object.values(errors).some(Boolean)) return

  const wish = {
    id: Date.now(),
    name: form.name.trim(),
    message: form.message.trim(),
    time: 'Just now',
  }

  wishes.value.unshift(wish)
  latestWishId.value = wish.id
  form.name = ''
  form.message = ''
}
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
              <p class="wish-time">{{ wish.time }}</p>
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
              <button class="btn btn-gold" type="submit">
                Send Wish <i class="bi bi-heart"></i>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
