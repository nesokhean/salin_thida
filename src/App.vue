<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
import InvitationView from './views/InvitationView.vue'
import AdminLogin from './views/admin/AdminLogin.vue'
import AdminDashboard from './views/admin/AdminDashboard.vue'
import AdminLoading from './views/admin/AdminLoading.vue'
import {
  adminLoginPath,
  currentPath,
  isAdminRoute,
  navigateTo,
} from './router'
import { getAdminGuardDecision } from './router/guards'
import { authState, initAuth } from './stores/authStore'

const loginReason = ref('')
let stopAuth = null

const showAdminArea = computed(() => isAdminRoute(currentPath.value))
const guard = computed(() => getAdminGuardDecision(currentPath.value, authState))

onMounted(() => {
  stopAuth = initAuth()
})

onBeforeUnmount(() => {
  stopAuth?.()
})

watchEffect(() => {
  const decision = guard.value

  if (decision.redirect && decision.redirect !== currentPath.value) {
    if (decision.redirect === adminLoginPath && decision.reason) {
      loginReason.value = decision.reason
    }
    navigateTo(decision.redirect, { replace: true })
  }
})
</script>

<template>
  <AdminLoading v-if="showAdminArea && guard.area === 'loading'" />
  <AdminLogin
    v-else-if="showAdminArea && guard.area === 'login'"
    :reason="loginReason || guard.reason"
  />
  <AdminDashboard v-else-if="showAdminArea && guard.area === 'dashboard'" />
  <AdminLoading v-else-if="showAdminArea" />
  <InvitationView v-else />
</template>
