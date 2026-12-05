<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { homePath, navigateTo } from '../../router'
import {
  authState,
  clearAuthMessage,
  login,
  logout,
  refreshAdminAccess,
  refreshVerification,
  resendVerification,
} from '../../stores/authStore'
import { wedding } from '../../data/wedding'

const props = defineProps({
  reason: { type: String, default: '' },
})

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const localError = ref('')
const busy = ref(false)

const reasonMessage = computed(() => {
  const messages = {
    SIGN_IN_REQUIRED: 'Sign in with the approved Admin account to open the dashboard.',
    EMAIL_NOT_VERIFIED:
      'Your email is not verified yet. Verify it before using the Admin Dashboard.',
    NOT_AUTHORIZED: 'This account does not have the Admin permission.',
  }

  return messages[props.reason] || ''
})

const errorMessage = computed(() => localError.value || authState.error)

const needsVerification = computed(
  () => Boolean(authState.user) && !authState.emailVerified,
)

const signedInNotAdmin = computed(
  () => Boolean(authState.user) && authState.emailVerified && !authState.isAdmin,
)

const submit = async () => {
  localError.value = ''

  if (!email.value.trim()) {
    localError.value = 'Please enter the Admin email address.'
    return
  }

  if (!password.value) {
    localError.value = 'Please enter the password.'
    return
  }

  busy.value = true
  await login(email.value, password.value)
  busy.value = false
}

const resend = async () => {
  busy.value = true
  await resendVerification()
  busy.value = false
}

const refresh = async () => {
  busy.value = true
  const result = await refreshVerification()
  busy.value = false

  if (result.ok) {
    navigateTo('/admin/dashboard', { replace: true })
  }
}

const refreshClaim = async () => {
  busy.value = true
  const result = await refreshAdminAccess()
  busy.value = false

  if (result.ok) {
    navigateTo('/admin/dashboard', { replace: true })
  }
}

const signOut = async () => {
  busy.value = true
  await logout()
  password.value = ''
  busy.value = false
}

const goHome = () => navigateTo('/')

onMounted(() => {
  document.body.classList.remove('invitation-locked', 'intro-active', 'invitation-opened')
  document.body.classList.add('admin-page-active')
})

onBeforeUnmount(() => {
  document.body.classList.remove('admin-page-active')
})
</script>

<template>
  <div class="admin-auth-page">
    <div class="admin-auth-pattern" aria-hidden="true"></div>

    <header class="admin-auth-topbar">
      <a class="admin-auth-brand" :href="homePath" @click.prevent="goHome">
        <span class="admin-auth-brand__mark">{{ wedding.couple.monogram }}</span>
        <span>
          <strong>{{ wedding.couple.groom.english }} &amp; {{ wedding.couple.bride.english }}</strong>
          <small>Wedding Administration</small>
        </span>
      </a>

      <a class="admin-auth-home" :href="homePath" @click.prevent="goHome">
        <i class="bi bi-arrow-left"></i> View invitation
      </a>
    </header>

    <main class="admin-auth-main">
      <section class="admin-auth-card" aria-labelledby="admin-login-title">
        <div class="admin-auth-seal">
          <i class="bi bi-shield-lock"></i>
        </div>

        <p class="admin-auth-eyebrow">Secure Admin Access</p>
        <h1 id="admin-login-title">Sign in to manage<br /><span>your wedding.</span></h1>
        <p class="admin-auth-subtitle">
          Only the approved Admin account can access guest invitations, wedding settings, RSVP
          responses and wishes.
        </p>

        <div v-if="!authState.configured" class="admin-alert admin-alert--warning" role="alert">
          <i class="bi bi-exclamation-triangle"></i>
          <div>
            <strong>Firebase is not configured</strong>
            <p>
              Add your Firebase web app values to <code>.env.local</code> from
              <code>.env.example</code>, then restart the development server.
            </p>
          </div>
        </div>

        <div v-if="reasonMessage && !errorMessage" class="admin-alert" role="status">
          <i class="bi bi-info-circle"></i>
          <span>{{ reasonMessage }}</span>
        </div>

        <div v-if="errorMessage" class="admin-alert admin-alert--error" role="alert">
          <i class="bi bi-exclamation-octagon"></i>
          <span>{{ errorMessage }}</span>
        </div>

        <div v-if="authState.notice" class="admin-alert admin-alert--success" role="status">
          <i class="bi bi-check-circle"></i>
          <span>{{ authState.notice }}</span>
        </div>

        <form class="admin-auth-form" novalidate @submit.prevent="submit">
          <label class="form-label" for="admin-email">Admin email</label>
          <div class="admin-input-wrap">
            <i class="bi bi-envelope"></i>
            <input
              id="admin-email"
              v-model="email"
              type="email"
              class="form-control"
              placeholder="you@example.com"
              autocomplete="username"
              :disabled="!authState.configured || busy"
              @input="clearAuthMessage"
            />
          </div>

          <label class="form-label" for="admin-password">Password</label>
          <div class="admin-input-wrap">
            <i class="bi bi-key"></i>
            <input
              id="admin-password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              class="form-control"
              placeholder="Your password"
              autocomplete="current-password"
              :disabled="!authState.configured || busy"
              @input="clearAuthMessage"
            />
            <button
              type="button"
              class="admin-password-toggle"
              :aria-label="showPassword ? 'Hide password' : 'Show password'"
              @click="showPassword = !showPassword"
            >
              <i class="bi" :class="showPassword ? 'bi-eye-slash' : 'bi-eye'"></i>
            </button>
          </div>

          <button
            class="btn btn-gold admin-auth-submit"
            type="submit"
            :disabled="!authState.configured || busy"
          >
            <span v-if="busy" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
            <template v-else>Sign in securely <i class="bi bi-arrow-right"></i></template>
          </button>
        </form>

        <div v-if="needsVerification" class="admin-auth-verification">
          <p>
            <i class="bi bi-envelope-check"></i>
            Need to finish verifying this account?
          </p>
          <div class="admin-auth-verify-actions">
            <button class="btn btn-outline-gold btn-sm" type="button" :disabled="busy" @click="resend">
              Resend verification email
            </button>
            <button class="btn btn-outline-gold btn-sm" type="button" :disabled="busy" @click="refresh">
              I have verified my email
            </button>
            <button class="btn btn-link btn-sm" type="button" :disabled="busy" @click="signOut">
              Sign out
            </button>
          </div>
        </div>

        <div v-if="signedInNotAdmin" class="admin-auth-verification">
          <p>
            <i class="bi bi-person-check"></i>
            Signed in as <strong>{{ authState.email }}</strong>, but this account is not an
            authorized Admin.
          </p>
          <div class="admin-auth-verify-actions">
            <button class="btn btn-outline-gold btn-sm" type="button" :disabled="busy" @click="refreshClaim">
              Refresh admin access
            </button>
            <button class="btn btn-link btn-sm" type="button" :disabled="busy" @click="signOut">
              Sign out
            </button>
          </div>
        </div>

        <p class="admin-auth-footnote">
          <i class="bi bi-lock"></i>
          Admin permission is enforced by Firebase Authentication custom claims and Firestore
          Security Rules — not by this page alone.
        </p>
      </section>
    </main>
  </div>
</template>

<style scoped>
.admin-auth-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at 12% 8%, rgba(194, 162, 95, 0.2), transparent 34%),
    radial-gradient(circle at 90% 86%, rgba(92, 28, 43, 0.11), transparent 36%),
    linear-gradient(145deg, #fbf7f0 0%, #f4ead9 100%);
  color: #3e1019;
  display: flex;
  flex-direction: column;
}

.admin-auth-pattern {
  position: fixed;
  inset: 0;
  background-image: url('../../assets/khmer-pattern.svg');
  background-size: 190px 190px;
  opacity: 0.04;
  pointer-events: none;
}

.admin-auth-topbar {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: min(1160px, calc(100% - 2.5rem));
  margin: 0 auto;
  padding: 1.4rem 0;
}

.admin-auth-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  color: #3e1019;
  text-decoration: none;
}

.admin-auth-brand__mark {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 1px solid rgba(169, 130, 60, 0.5);
  border-radius: 50%;
  background: #5c1c2b;
  color: #f4dba0;
  font-family: Georgia, serif;
  font-size: 1rem;
  letter-spacing: 0.04em;
}

.admin-auth-brand strong,
.admin-auth-brand small {
  display: block;
  line-height: 1.2;
}

.admin-auth-brand strong {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 0.95rem;
  letter-spacing: 0.12em;
}

.admin-auth-brand small {
  margin-top: 0.15rem;
  color: #8b6c4a;
  font-size: 0.68rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.admin-auth-home {
  color: #6f4a3a;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-decoration: none;
}

.admin-auth-home:hover {
  color: #5c1c2b;
}

.admin-auth-main {
  position: relative;
  z-index: 1;
  flex: 1;
  display: grid;
  place-items: center;
  width: min(560px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 2rem 0 5rem;
}

.admin-auth-card {
  width: 100%;
  padding: clamp(2rem, 5vw, 3.2rem);
  border: 1px solid rgba(169, 130, 60, 0.32);
  border-radius: 4px;
  background: rgba(255, 252, 246, 0.94);
  box-shadow: 0 28px 80px rgba(62, 16, 25, 0.14);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.admin-auth-seal {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: 1.4rem;
  border: 1px solid rgba(169, 130, 60, 0.45);
  border-radius: 50%;
  color: #a9823c;
  font-size: 1.25rem;
}

.admin-auth-eyebrow {
  margin: 0 0 0.65rem;
  color: #a9823c;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.26em;
  text-transform: uppercase;
}

.admin-auth-card h1 {
  margin: 0 0 0.9rem;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1.9rem, 6vw, 2.8rem);
  font-weight: 400;
  line-height: 1.08;
  letter-spacing: -0.01em;
}

.admin-auth-card h1 span {
  color: #8a2338;
  font-style: italic;
}

.admin-auth-subtitle {
  margin: 0 0 1.4rem;
  color: #765d4e;
  font-size: 0.9rem;
  line-height: 1.7;
}

.admin-alert {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  margin-bottom: 1rem;
  padding: 0.85rem 1rem;
  border: 1px solid rgba(169, 130, 60, 0.24);
  border-radius: 3px;
  background: #fbf4e6;
  color: #6f4a3a;
  font-size: 0.82rem;
  line-height: 1.55;
}

.admin-alert i {
  margin-top: 0.1rem;
  color: #a9823c;
}

.admin-alert strong {
  display: block;
  color: #5c1c2b;
}

.admin-alert p {
  margin: 0.25rem 0 0;
}

.admin-alert code {
  color: #8a2338;
}

.admin-alert--error {
  border-color: rgba(138, 35, 56, 0.3);
  background: #fff2f3;
  color: #8a2338;
}

.admin-alert--error i {
  color: #8a2338;
}

.admin-alert--success {
  border-color: rgba(45, 106, 79, 0.28);
  background: #eef8f1;
  color: #2d6a4f;
}

.admin-alert--success i {
  color: #2d6a4f;
}

.admin-alert--warning {
  border-color: rgba(180, 113, 24, 0.32);
  background: #fff8e8;
}

.admin-auth-form {
  margin-top: 1.2rem;
}

.admin-auth-form .form-label {
  margin: 0 0 0.45rem;
  color: #5c1c2b;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.admin-input-wrap {
  position: relative;
  margin-bottom: 1rem;
}

.admin-input-wrap > i {
  position: absolute;
  top: 50%;
  left: 1rem;
  transform: translateY(-50%);
  color: #b08a4b;
  font-size: 0.9rem;
  pointer-events: none;
}

.admin-input-wrap .form-control {
  min-height: 50px;
  border: 1px solid rgba(169, 130, 60, 0.35);
  border-radius: 3px;
  background: #fffdf9;
  padding: 0.7rem 3rem 0.7rem 2.6rem;
  color: #3e1019;
  font-size: 0.92rem;
  box-shadow: none;
}

.admin-input-wrap .form-control:focus {
  border-color: #a9823c;
  box-shadow: 0 0 0 0.2rem rgba(169, 130, 60, 0.14);
}

.admin-password-toggle {
  position: absolute;
  top: 50%;
  right: 0.75rem;
  transform: translateY(-50%);
  border: 0;
  background: transparent;
  color: #9b7a51;
  padding: 0.35rem;
}

.admin-auth-submit {
  width: 100%;
  min-height: 50px;
  margin-top: 0.55rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  font-size: 0.76rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.admin-auth-verification {
  margin-top: 1.2rem;
  padding-top: 1.1rem;
  border-top: 1px solid rgba(169, 130, 60, 0.24);
}

.admin-auth-verification p {
  margin: 0 0 0.7rem;
  color: #765d4e;
  font-size: 0.82rem;
}

.admin-auth-verify-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.admin-auth-verify-actions .btn {
  font-size: 0.68rem;
}

.admin-auth-footnote {
  display: flex;
  gap: 0.55rem;
  margin: 1.5rem 0 0;
  padding-top: 1rem;
  border-top: 1px solid rgba(169, 130, 60, 0.2);
  color: #8b7565;
  font-size: 0.72rem;
  line-height: 1.55;
}

.admin-auth-footnote i {
  margin-top: 0.1rem;
  color: #a9823c;
}

.admin-auth-card--loading {
  display: grid;
  place-items: center;
  gap: 1rem;
  width: min(340px, calc(100% - 2rem));
  margin: auto;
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

@media (max-width: 575.98px) {
  .admin-auth-topbar {
    width: calc(100% - 1.5rem);
  }

  .admin-auth-brand strong {
    font-size: 0.8rem;
  }

  .admin-auth-brand small {
    font-size: 0.58rem;
  }

  .admin-auth-home {
    font-size: 0.72rem;
  }

  .admin-auth-main {
    padding-top: 0.5rem;
  }
}
</style>
