import { reactive } from 'vue'
import { isFirebaseConfigured } from '../firebase/config'
import {
  getAuthErrorMessage,
  loginWithEmail,
  logout as logoutFromFirebase,
  normalizeAuthUser,
  reloadVerifiedUser,
  resendVerificationEmail as sendVerificationEmail,
  subscribeToAuth,
} from '../services/authService'

const initialUser = {
  user: null,
  uid: '',
  email: '',
  emailVerified: false,
  isAuthenticated: false,
  isAdmin: false,
  claims: {},
  status: 'signed-out',
}

export const authState = reactive({
  ...initialUser,
  ready: false,
  loading: false,
  error: '',
  notice: '',
  configured: isFirebaseConfigured,
})

let initialized = false
let unsubscribe = null

const applySession = (session = initialUser) => {
  Object.assign(authState, {
    user: session.user,
    uid: session.uid || '',
    email: session.email || '',
    emailVerified: Boolean(session.emailVerified),
    isAuthenticated: Boolean(session.user),
    isAdmin: Boolean(session.isAdmin),
    claims: session.claims || {},
    status: session.status || (session.user ? 'authenticated' : 'signed-out'),
  })
}

const resetSession = () => applySession(initialUser)

export const initAuth = () => {
  if (initialized) return unsubscribe
  initialized = true

  if (!isFirebaseConfigured) {
    authState.ready = true
    return null
  }

  authState.loading = true
  unsubscribe = subscribeToAuth(async (user) => {
    try {
      let session = await normalizeAuthUser(user)

      // A newly provisioned admin claim may not be present in the cached
      // token. If the account is verified but not yet an admin, force one
      // token refresh before deciding the session is unauthorized.
      if (user && session.emailVerified && !session.isAdmin) {
        session = await normalizeAuthUser(user, { forceToken: true })
      }

      applySession(session)
    } catch (error) {
      resetSession()
      authState.error = getAuthErrorMessage(error)
    } finally {
      authState.ready = true
      authState.loading = false
    }
  })

  return unsubscribe
}

export const login = async (email, password) => {
  authState.loading = true
  authState.error = ''
  authState.notice = ''

  try {
    const result = await loginWithEmail(email, password)
    applySession(result.session)

    if (!result.session.emailVerified) {
      authState.error =
        'Your email is not verified yet. Open the verification email from Firebase, then click “I have verified my email”.'
      return { ok: false, reason: 'EMAIL_NOT_VERIFIED' }
    }

    if (!result.session.isAdmin) {
      authState.error =
        'This account is authenticated but does not have the Admin permission. Use the approved Admin account only.'
      return { ok: false, reason: 'NOT_AUTHORIZED' }
    }

    authState.notice = 'Signed in securely as an authorized Admin.'
    return { ok: true }
  } catch (error) {
    authState.error = getAuthErrorMessage(error)
    return { ok: false, reason: 'AUTH_ERROR' }
  } finally {
    authState.loading = false
  }
}

export const logout = async () => {
  authState.loading = true

  try {
    await logoutFromFirebase()
    resetSession()
    authState.error = ''
    authState.notice = 'You have been signed out.'
  } catch (error) {
    authState.error = getAuthErrorMessage(error)
  } finally {
    authState.loading = false
  }
}

export const resendVerification = async () => {
  authState.error = ''
  authState.notice = ''

  try {
    const sent = await sendVerificationEmail()
    authState.notice = sent
      ? 'A new verification email was sent. Check your inbox and spam folder.'
      : 'This email address is already verified.'
    return { ok: true }
  } catch (error) {
    authState.error = getAuthErrorMessage(error)
    return { ok: false }
  }
}

export const refreshVerification = async () => {
  authState.loading = true
  authState.error = ''
  authState.notice = ''

  try {
    const session = await reloadVerifiedUser()

    if (!session) {
      authState.error = 'Your session expired. Please sign in again.'
      return { ok: false, reason: 'SIGN_IN_REQUIRED' }
    }

    applySession(session)

    if (!session.emailVerified) {
      authState.error = 'Your email is still not verified. Check your inbox and try again.'
      return { ok: false, reason: 'EMAIL_NOT_VERIFIED' }
    }

    if (!session.isAdmin) {
      authState.error = 'This account does not have the Admin permission.'
      return { ok: false, reason: 'NOT_AUTHORIZED' }
    }

    authState.notice = 'Email verified. Welcome back.'
    return { ok: true }
  } catch (error) {
    authState.error = getAuthErrorMessage(error)
    return { ok: false, reason: 'AUTH_ERROR' }
  } finally {
    authState.loading = false
  }
}

export const refreshAdminAccess = async () => {
  authState.loading = true
  authState.error = ''
  authState.notice = ''

  try {
    const session = await reloadVerifiedUser()

    if (!session) {
      resetSession()
      authState.error = 'Your session expired. Please sign in again.'
      return { ok: false, reason: 'SIGN_IN_REQUIRED' }
    }

    applySession(session)

    if (!session.emailVerified) {
      authState.error = 'Your email is still not verified. Check your inbox and try again.'
      return { ok: false, reason: 'EMAIL_NOT_VERIFIED' }
    }

    if (!session.isAdmin) {
      authState.error =
        'This account does not have the Admin permission. Ask the server operator to provision the admin custom claim for this exact email.'
      return { ok: false, reason: 'NOT_AUTHORIZED' }
    }

    authState.notice = 'Admin access confirmed.'
    return { ok: true }
  } catch (error) {
    authState.error = getAuthErrorMessage(error)
    return { ok: false, reason: 'AUTH_ERROR' }
  } finally {
    authState.loading = false
  }
}

export const clearAuthMessage = () => {
  authState.error = ''
  authState.notice = ''
}
