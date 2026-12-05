<script setup>
import { reactive, ref, watch } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { wedding } from '../data/wedding'
import { normalizeGuestName, saveGuestRsvp } from '../utils/guests'
import { isFirebaseConfigured } from '../firebase/config'
import { submitRsvp as submitRsvpToFirestore } from '../services/rsvpService'

const props = defineProps({
  guestName: { type: String, default: '' },
  guestId: { type: String, default: '' },
})

const { hero, location } = wedding
const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8]

const form = reactive({
  fullName: '',
  guests: '2',
  message: '',
})

const errors = reactive({
  fullName: '',
  guests: '',
})

const submitted = ref(false)
const submittedData = ref(null)
const submitting = ref(false)
const submitError = ref('')

watch(
  () => props.guestName,
  (name) => {
    const clean = normalizeGuestName(name)
    if (clean && !submitted.value) form.fullName = clean
  },
  { immediate: true },
)

const validate = () => {
  const cleanName = normalizeGuestName(form.fullName)
  errors.fullName = cleanName.length >= 2 ? '' : 'Please enter your full name.'

  const count = Number(form.guests)
  errors.guests = count >= 1 && count <= 8 ? '' : 'Please select the number of attendees.'

  return !Object.values(errors).some(Boolean)
}

const handleRsvp = async (attendance) => {
  if (!validate()) return

  const fullName = normalizeGuestName(form.fullName)
  const attendeeCount = attendance === 'yes' ? Number(form.guests) : 0
  const payload = {
    attendance,
    fullName,
    guests: attendeeCount,
    message: form.message.trim(),
  }

  submitting.value = true
  submitError.value = ''

  try {
    if (isFirebaseConfigured) {
      await submitRsvpToFirestore({
        guestId: props.guestId,
        guestName: fullName,
        attendance,
        attendees: attendeeCount,
        message: payload.message,
      })
    } else {
      saveGuestRsvp({
        id: props.guestId,
        name: props.guestName || fullName,
        ...payload,
      })
    }

    submittedData.value = payload
    submitted.value = true
  } catch (error) {
    submitError.value =
      error?.message || 'Unable to send your RSVP right now. Please check your connection and try again.'
  } finally {
    submitting.value = false
  }
}

const resetForm = () => {
  submitted.value = false
  submittedData.value = null
  submitError.value = ''
  form.fullName = normalizeGuestName(props.guestName)
  form.guests = '2'
  form.message = ''
  errors.fullName = ''
  errors.guests = ''
}
</script>

<template>
  <section id="rsvp" class="section section--ivory">
    <div class="container">
      <SectionHeading
        eyebrow="Kindly Reply"
        title="RSVP"
        title-kh="សូមបញ្ជាក់ការចូលរួម"
        description="Your presence would mean the world to us. Please let us know if you can join our celebration."
      />

      <div class="rsvp-grid">
        <div class="rsvp-intro" v-reveal:slide-right>
          <span class="rsvp-seal"><i class="bi bi-envelope-heart"></i></span>
          <h3>Will you celebrate with us?</h3>
          <p v-if="guestName" class="rsvp-guest-note khmer">
            សូមគោរពអញ្ជើញ <strong>{{ guestName }}</strong> បញ្ជាក់ការចូលរួមជាមួយពួកយើង។
          </p>
          <p v-else class="khmer">
            សូមអញ្ជើញចូលរួមអបអរសាទរថ្ងៃដ៏ពិសេសរបស់ពួកយើង។ វត្តមានរបស់លោកអ្នក គឺជាកិត្តិយសដ៏ធំបំផុតសម្រាប់ពួកយើង។
          </p>
          <div class="rsvp-detail">
            <i class="bi bi-calendar-heart"></i>
            <div>
              <strong>{{ hero.dateEn }}</strong>
              <span class="khmer">{{ hero.dateKh }}</span>
              <span class="khmer">{{ location.khmer }}</span>
            </div>
          </div>
          <p class="rsvp-note">
            <i class="bi bi-info-circle"></i>
            <template v-if="isFirebaseConfigured">
              Your response is sent securely to the Admin Dashboard.
            </template>
            <template v-else>
              Your response is saved in this browser only because Firebase is not configured.
            </template>
          </p>
        </div>

        <div class="rsvp-form-card" v-reveal:slide-left="{ delay: 120 }">
          <Transition name="fade" mode="out-in">
            <form v-if="!submitted" key="form" novalidate @submit.prevent="handleRsvp('yes')">
              <div class="row g-3">
                <div class="col-12">
                  <label class="form-label" for="rsvp-name"><span class="label-kh khmer">ឈ្មោះ</span> Guest Name</label>
                  <input
                    id="rsvp-name"
                    v-model="form.fullName"
                    type="text"
                    class="form-control"
                    :class="{ 'is-invalid': errors.fullName }"
                    placeholder="Your full name"
                    autocomplete="name"
                    maxlength="80"
                  />
                  <small v-if="errors.fullName" class="error-text">{{ errors.fullName }}</small>
                </div>

                <div class="col-12 col-sm-6">
                  <label class="form-label" for="rsvp-guests"><span class="label-kh khmer">ចំនួនភ្ញៀវ</span> Number of Attendees</label>
                  <select
                    id="rsvp-guests"
                    v-model="form.guests"
                    class="form-select"
                    :class="{ 'is-invalid': errors.guests }"
                  >
                    <option v-for="count in guestOptions" :key="count" :value="String(count)">
                      {{ count }} {{ count === 1 ? 'guest' : 'guests' }}
                    </option>
                  </select>
                  <small v-if="errors.guests" class="error-text">{{ errors.guests }}</small>
                </div>

                <div class="col-12 col-sm-6">
                  <span class="form-label d-block"><span class="label-kh khmer">ការចូលរួម</span> Will You Attend?</span>
                  <div class="rsvp-quick-note khmer">
                    <i class="bi bi-heart"></i>
                    សូមជ្រើសរើសខាងក្រោម
                  </div>
                </div>

                <div class="col-12">
                  <label class="form-label" for="rsvp-message"><span class="label-kh khmer">សារជូនពរ</span> Message (Optional)</label>
                  <textarea
                    id="rsvp-message"
                    v-model="form.message"
                    class="form-control"
                    rows="3"
                    maxlength="500"
                    placeholder="Leave a short message for the couple..."
                  ></textarea>
                  <small class="char-count">{{ form.message.length }}/500</small>
                </div>

                <div class="col-12">
                  <p v-if="submitError" class="error-text rsvp-submit-error" role="alert">
                    <i class="bi bi-exclamation-circle"></i> {{ submitError }}
                  </p>
                  <div class="rsvp-actions">
                    <button
                      class="btn btn-gold rsvp-action"
                      type="button"
                      :disabled="submitting"
                      @click="handleRsvp('yes')"
                    >
                      <span v-if="submitting" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
                      <template v-else>Confirm Attendance <i class="bi bi-check-circle"></i></template>
                    </button>
                    <button
                      class="btn btn-outline-gold rsvp-action"
                      type="button"
                      :disabled="submitting"
                      @click="handleRsvp('no')"
                    >
                      Cannot Attend <i class="bi bi-x-circle"></i>
                    </button>
                  </div>
                </div>
              </div>
            </form>

            <div v-else key="success" class="success-card">
              <span class="success-icon"><i class="bi bi-check-lg"></i></span>
              <h3>
                {{
                  submittedData.attendance === 'yes'
                    ? 'អរគុណសម្រាប់ការបញ្ជាក់ការចូលរួម ❤️'
                    : 'អរគុណសម្រាប់ការឆ្លើយតប ❤️'
                }}
              </h3>
              <p class="success-text">
                {{
                  submittedData.attendance === 'yes'
                    ? 'Thank you for celebrating with us.'
                    : 'Thank you for letting us know.'
                }}
              </p>
              <p class="success-text-kh">
                {{
                  submittedData.attendance === 'yes'
                    ? `We are so happy that you will be celebrating with us, ${submittedData.fullName}.`
                    : `We will miss you, ${submittedData.fullName}. Thank you for your kind reply.`
                }}
              </p>
              <div class="success-summary">
                <div>
                  <span>Response</span>
                  <strong>{{ submittedData.attendance === 'yes' ? 'Attending' : 'Cannot attend' }}</strong>
                </div>
                <div v-if="submittedData.attendance === 'yes'">
                  <span>Guests</span>
                  <strong>{{ submittedData.guests }}</strong>
                </div>
              </div>
              <p v-if="submittedData.message" class="success-message khmer">“{{ submittedData.message }}”</p>
              <button class="btn btn-outline-gold" type="button" @click="resetForm">
                Send Another Response
              </button>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>
