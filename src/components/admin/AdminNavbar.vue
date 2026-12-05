<script setup>
defineProps({
  title: { type: String, default: 'Dashboard' },
  subtitle: { type: String, default: '' },
  email: { type: String, default: '' },
  busy: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle-menu', 'logout'])
</script>

<template>
  <header class="dash-navbar">
    <div class="dash-navbar__left">
      <button
        type="button"
        class="dash-menu-button"
        aria-label="Open admin menu"
        @click="emit('toggle-menu')"
      >
        <i class="bi bi-list"></i>
      </button>
      <div>
        <p class="dash-navbar__eyebrow">Admin Dashboard</p>
        <h1>{{ title }}</h1>
        <p v-if="subtitle" class="dash-navbar__subtitle">{{ subtitle }}</p>
      </div>
    </div>

    <div class="dash-navbar__right">
      <div class="dash-navbar__account">
        <span class="dash-navbar__avatar"><i class="bi bi-person-check"></i></span>
        <div>
          <small>Approved Admin</small>
          <strong>{{ email || 'Admin session' }}</strong>
        </div>
      </div>
      <button class="btn dash-logout" type="button" :disabled="busy" @click="emit('logout')">
        <span v-if="busy" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
        <template v-else><i class="bi bi-box-arrow-right"></i> Logout</template>
      </button>
    </div>
  </header>
</template>
