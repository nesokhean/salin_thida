<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  document.body.classList.remove('invitation-locked', 'intro-active', 'invitation-opened')
  document.body.classList.add('admin-page-active')
})
</script>

<template>
  <div class="admin-auth-page">
    <div class="admin-auth-card admin-auth-card--loading" role="status" aria-live="polite">
      <span class="admin-auth-spinner"></span>
      <p>Checking secure admin session…</p>
    </div>
  </div>
</template>

<style scoped>
.admin-auth-page {
  min-height: 100vh;
  display: flex;
  background:
    radial-gradient(circle at 12% 8%, rgba(194, 162, 95, 0.2), transparent 34%),
    linear-gradient(145deg, #fbf7f0 0%, #f4ead9 100%);
  color: #3e1019;
}

.admin-auth-card {
  display: grid;
  place-items: center;
  gap: 1rem;
  width: min(340px, calc(100% - 2rem));
  margin: auto;
  padding: 2rem;
  border: 1px solid rgba(169, 130, 60, 0.32);
  border-radius: 4px;
  background: rgba(255, 252, 246, 0.94);
  box-shadow: 0 28px 80px rgba(62, 16, 25, 0.14);
  color: #765d4e;
  font-size: 0.85rem;
  text-align: center;
}

.admin-auth-spinner {
  width: 40px;
  height: 40px;
  border: 2px solid rgba(169, 130, 60, 0.25);
  border-top-color: #a9823c;
  border-radius: 50%;
  animation: admin-spin 0.8s linear infinite;
}

@keyframes admin-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
