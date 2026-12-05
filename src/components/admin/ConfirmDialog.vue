<script setup>
import { onMounted, onUnmounted } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: 'Are you sure?' },
  message: { type: String, default: '' },
  confirmLabel: { type: String, default: 'Confirm' },
})

const emit = defineEmits(['confirm', 'cancel'])

const handleKeydown = (event) => {
  if (event.key === 'Escape' && props.open) emit('cancel')
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="confirm-modal">
      <div v-if="open" class="confirm-backdrop" @click.self="emit('cancel')">
        <div class="confirm-card" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title">
          <span class="confirm-icon"><i class="bi bi-trash3" aria-hidden="true"></i></span>
          <h2 id="confirm-title">{{ title }}</h2>
          <p>{{ message }}</p>
          <div class="confirm-actions">
            <button type="button" class="btn btn-outline-gold" @click="emit('cancel')">Cancel</button>
            <button type="button" class="btn confirm-danger" @click="emit('confirm')">
              {{ confirmLabel }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.confirm-backdrop {
  position: fixed;
  inset: 0;
  z-index: 5100;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: rgba(30, 8, 13, 0.62);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}

.confirm-card {
  width: min(400px, 100%);
  padding: clamp(1.5rem, 4vw, 2rem);
  border: 1px solid rgba(169, 130, 60, 0.4);
  border-radius: 20px;
  background: linear-gradient(180deg, #fffdf9 0%, #f8f1e4 100%);
  text-align: center;
  box-shadow: 0 35px 90px rgba(24, 4, 9, 0.45);
}

.confirm-icon {
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  background: #fbeaec;
  color: #9b3245;
  font-size: 1.3rem;
}

.confirm-card h2 {
  margin: 0 0 0.5rem;
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: #3e1019;
}

.confirm-card p {
  margin: 0 0 1.4rem;
  font-size: 0.82rem;
  line-height: 1.7;
  color: #8a776b;
}

.confirm-actions {
  display: flex;
  justify-content: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.confirm-actions .btn {
  padding: 0.72rem 1.35rem;
  font-size: 0.65rem;
}

.confirm-danger {
  border: 1px solid transparent;
  border-radius: 999px;
  background: linear-gradient(135deg, #b4465c, #7f2335);
  color: #fff7f2;
  font-family: var(--font-sans);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  box-shadow: 0 14px 30px rgba(127, 35, 53, 0.28);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.confirm-danger:hover,
.confirm-danger:focus-visible {
  transform: translateY(-2px);
  box-shadow: 0 18px 36px rgba(127, 35, 53, 0.36);
  color: #fff7f2;
}

.confirm-modal-enter-active,
.confirm-modal-leave-active {
  transition: opacity 0.22s ease;
}

.confirm-modal-enter-active .confirm-card,
.confirm-modal-leave-active .confirm-card {
  transition: transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.confirm-modal-enter-from,
.confirm-modal-leave-to {
  opacity: 0;
}

.confirm-modal-enter-from .confirm-card {
  transform: scale(0.96);
}
</style>
