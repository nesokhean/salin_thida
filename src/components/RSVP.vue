<script setup>
import { reactive, ref } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { location, wedding } from '../data/wedding'

const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8]

const form = reactive({
  fullName: '',
  phone: '',
  guests: '2',
  attendance: 'yes',
})

const errors = reactive({
  fullName: '',
  phone: '',
  attendance: '',
})

const submitted = ref(false)
const submittedData = ref(null)

const validate = () => {
  errors.fullName = form.fullName.trim() ? '' : 'Please enter your full name.'
  errors.phone = form.phone.replace(/\D/g, '').length >= 8 ? '' : 'Please enter a valid phone number.'
  errors.attendance = form.attendance ? '' : 'Please select your attendance.'
  return !Object.values(errors).some(Boolean)
}

const handleSubmit = () => {
  if (!validate()) return
  submittedData.value = { ...form }
  submitted.value = true
}

const resetForm = () => {
  submitted.value = false
  submittedData.value = null
  form.fullName = ''
  form.phone = ''
  form.guests = '2'
  form.attendance = 'yes'
  errors.fullName = ''
  errors.phone = ''
  errors.attendance = ''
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
        <div class="rsvp-intro" v-reveal>
          <span class="rsvp-seal"><i class="bi bi-envelope-heart"></i></span>
          <h3>Will you celebrate with us?</h3>
          <p class="khmer">
            សូមអញ្ជើញចូលរួមអបអរសាទរថ្ងៃដ៏ពិសេសរបស់ពួកយើង។ វត្តមានរបស់លោកអ្នក គឺជាកិត្តិយសដ៏ធំបំផុតសម្រាប់ពួកយើង។
          </p>
          <div class="rsvp-detail">
            <i class="bi bi-calendar-heart"></i>
            <div>
              <strong>{{ wedding.hero.dateEn }}</strong>
              <span class="khmer">{{ wedding.hero.dateKh }}</span>
              <span class="khmer">{{ location.nameKh }}</span>
            </div>
          </div>
          <p class="rsvp-note">
            <i class="bi bi-info-circle"></i>
            This is a demo invitation — your response stays in this browser only.
          </p>
        </div>

        <div class="rsvp-form-card" v-reveal="{ delay: 120 }">
          <Transition name="fade" mode="out-in">
            <form v-if="!submitted" key="form" novalidate @submit.prevent="handleSubmit">
              <div class="row g-3">
                <div class="col-12">
                  <label class="form-label" for="rsvp-name">Full Name <span class="label-kh khmer">ឈ្មោះពេញ</span></label>
                  <input
                    id="rsvp-name"
                    v-model="form.fullName"
                    type="text"
                    class="form-control"
                    :class="{ 'is-invalid': errors.fullName }"
                    placeholder="Your full name"
                    autocomplete="name"
                  />
                  <small v-if="errors.fullName" class="error-text">{{ errors.fullName }}</small>
                </div>

                <div class="col-12 col-sm-6">
                  <label class="form-label" for="rsvp-phone">Phone Number <span class="label-kh khmer">លេខទូរស័ព្ទ</span></label>
                  <input
                    id="rsvp-phone"
                    v-model="form.phone"
                    type="tel"
                    class="form-control"
                    :class="{ 'is-invalid': errors.phone }"
                    placeholder="+855 12 345 678"
                    autocomplete="tel"
                  />
                  <small v-if="errors.phone" class="error-text">{{ errors.phone }}</small>
                </div>

                <div class="col-12 col-sm-6">
                  <label class="form-label" for="rsvp-guests">Number of Guests <span class="label-kh khmer">ចំនួនភ្ញៀវ</span></label>
                  <select id="rsvp-guests" v-model="form.guests" class="form-select">
                    <option v-for="count in guestOptions" :key="count" :value="String(count)">
                      {{ count }} {{ count === 1 ? 'guest' : 'guests' }}
                    </option>
                  </select>
                </div>

                <div class="col-12">
                  <span class="form-label d-block mb-2">Attendance <span class="label-kh khmer">ការចូលរួម</span></span>
                  <div class="rsvp-options">
                    <div class="rsvp-option">
                      <input id="attendance-yes" v-model="form.attendance" type="radio" value="yes" />
                      <label for="attendance-yes" class="khmer">
                        <i class="bi bi-check-circle"></i> ខ្ញុំនឹងចូលរួម
                      </label>
                    </div>
                    <div class="rsvp-option">
                      <input id="attendance-no" v-model="form.attendance" type="radio" value="no" />
                      <label for="attendance-no" class="khmer">
                        <i class="bi bi-x-circle"></i> ខ្ញុំមិនអាចចូលរួមបានទេ
                      </label>
                    </div>
                  </div>
                  <small v-if="errors.attendance" class="error-text">{{ errors.attendance }}</small>
                </div>

                <div class="col-12">
                  <button class="btn btn-gold w-100 rsvp-submit" type="submit">
                    Confirm Attendance <i class="bi bi-send"></i>
                  </button>
                </div>
              </div>
            </form>

            <div v-else key="success" class="success-card">
              <span class="success-icon"><i class="bi bi-check-lg"></i></span>
              <h3>
                {{
                  submittedData.attendance === 'yes'
                    ? 'Thank you for confirming your attendance ❤️'
                    : 'Thank you for letting us know ❤️'
                }}
              </h3>
              <p v-if="submittedData.attendance === 'yes'" class="success-text">
                We are so happy that you will be celebrating with us, {{ submittedData.fullName }}.
              </p>
              <p v-else class="success-text">
                We will miss you, {{ submittedData.fullName }}. Thank you for your kind reply.
              </p>
              <p class="khmer success-text-kh">
                {{
                  submittedData.attendance === 'yes'
                    ? 'អរគុណសម្រាប់ការបញ្ជាក់ការចូលរួម។ យើងទន្ទឹងរង់ចាំជួបលោកអ្នក!'
                    : 'អរគុណសម្រាប់ការឆ្លើយតប។ យើងខ្ញុំរីករាយនឹងទទួលបានការរំលឹកពីលោកអ្នក។'
                }}
              </p>
              <div class="success-summary">
                <div><span>Guests</span><strong>{{ submittedData.guests }}</strong></div>
                <div><span>Phone</span><strong>{{ submittedData.phone }}</strong></div>
              </div>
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
