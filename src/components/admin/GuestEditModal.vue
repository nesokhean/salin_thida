<script setup>
import { onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { normalizeGuestName } from '../../utils/guests'

const props = defineProps({
  open: { type: Boolean, default: false },
  guest: { type: Object, default: null },
  error: { type: String, default: '' },
})

const emit = defineEmits(['close', 'save'])

const form = reactive({
  name: '',
  phone: '',
})

const localError = ref('')

watch(
  () => [props.open, props.guest],
  () => {
    if (!props.open || !props.guest) return
    form.name = props.guest.name || ''
    form.phone = props.guest.phone || ''
    localError.value = ''
  },
  { immediate: true },
)

const submit = () => {
  const name = normalizeGuestName(form.name)
  if (name.length < 2) {
    localError.value = 'Guest name must be at least 2 characters long.'
    return
  }

  localError.value = ''
  emit('save', { name, phone: form.phone })
}

const handleKeydown = (event) => {
  if (event.key === 'Escape' && props.open) emit('close')
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="admin-modal">
      <div v-if="open" class="modal-backdrop" @click.self="emit('close')">
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="edit-guest-title">
          <header class="modal-header">
            <div>
              <p class="modal-eyebrow">Guest details</p>
              <h2 id="edit-guest-title">Edit guest</h2>
            </div>
            <button type="button" class="modal-close" aria-label="Close" @click="emit('close')">
              <i class="bi bi-x-lg" aria-hidden="true"></i>
            </button>
          </header>

          <form @submit.prevent="submit">
            <div class="modal-field">
              <label class="form-label" for="edit-guest-name">Guest name</label>
              <input
                id="edit-guest-name"
                v-model="form.name"
                type="text"
                class="form-control"
                :class="{ 'is-invalid': localError || error }"
                maxlength="80"
                autocomplete="name"
                autofocus
              />
            </div>

            <p v-if="localError || error" class="modal-error">{{ localError || error }}</p>
            <p class="modal-hint">
              Changing the name updates this guest's personalized invitation link. Previously shared links
              keep working because they also include the guest ID.
            </p>

            <footer class="modal-actions">
              <button type="button" class="btn btn-outline-gold" @click="emit('close')">Cancel</button>
              <button type="submit" class="btn btn-gold">Save changes</button>
            </footer>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 5000;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: rgba(30, 8, 13, 0.62);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}

.modal-card {
  width: min(460px, 100%);
  max-height: calc(100vh - 2rem);
  overflow-y: auto;
  padding: clamp(1.4rem, 4vw, 2rem);
  border: 1px solid rgba(169, 130, 60, 0.4);
  border-radius: 20px;
  background: linear-gradient(180deg, #fffdf9 0%, #f8f1e4 100%);
  box-shadow: 0 35px 90px rgba(24, 4, 9, 0.45);
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.3rem;
}

.modal-eyebrow {
  margin: 0 0 0.25rem;
  font-family: var(--font-sans);
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #a9823c;
}

.modal-header h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.4rem, 3vw, 1.8rem);
  color: #3e1019;
}

.modal-close {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 36px;
  height: 36px;
  border: 1px solid rgba(169, 130, 60, 0.28);
  border-radius: 50%;
  background: #fffdf8;
  color: #7c5d2b;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.modal-close:hover,
.modal-close:focus-visible {
  background: #f3e6ce;
  color: #5c1c2b;
  outline: none;
  transform: rotate(90deg);
}

.modal-field {
  margin-bottom: 1rem;
}

.modal-error {
  margin: 0.25rem 0 0.75rem;
  color: #ab3344;
  font-size: 0.78rem;
}

.modal-hint {
  margin: 0.25rem 0 1.3rem;
  font-size: 0.72rem;
  line-height: 1.6;
  color: #8a776b;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.modal-actions .btn {
  padding: 0.72rem 1.25rem;
  font-size: 0.65rem;
}

.admin-modal-enter-active,
.admin-modal-leave-active {
  transition: opacity 0.25s ease;
}

.admin-modal-enter-active .modal-card,
.admin-modal-leave-active .modal-card {
  transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.admin-modal-enter-from,
.admin-modal-leave-to {
  opacity: 0;
}

.admin-modal-enter-from .modal-card {
  transform: translateY(14px) scale(0.97);
}
</style>
