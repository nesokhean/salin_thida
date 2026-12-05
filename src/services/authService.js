import {
  browserLocalPersistence,
  getIdTokenResult,
  onAuthStateChanged,
  sendEmailVerification,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { auth, isFirebaseConfigured } from '../firebase/config'

const assertAuth = () => {
  if (!isFirebaseConfigured || !auth) {
    throw Object.assign(new Error('Firebase Authentication is not configured.'), {
      code: 'auth/not-configured',
    })
  }

  return auth
}

const signedOutSession = () => ({
  user: null,
  uid: '',
  email: '',
  emailVerified: false,
  isAuthenticated: false,
  isAdmin: false,
  claims: {},
  status: 'signed-out',
})

const readClaims = async (user, forceToken = false) => {
  if (forceToken) {
    await user.getIdToken(true)
  }

  const token = await getIdTokenResult(user)
  return token.claims || {}
}

export const normalizeAuthUser = async (user, { forceToken = false } = {}) => {
  if (!user) return signedOutSession()

  let currentUser = user

  try {
    await currentUser.reload()
    currentUser = auth.currentUser || currentUser
  } catch {
    // A cached session can still be displayed while the network recovers.
  }

  if (!currentUser) return signedOutSession()

  if (!currentUser.emailVerified) {
    return {
      user: currentUser,
      uid: currentUser.uid,
      email: currentUser.email || '',
      emailVerified: false,
      isAuthenticated: true,
      isAdmin: false,
      claims: {},
      status: 'unverified',
    }
  }

  let claims = {}

  try {
    claims = await readClaims(currentUser, forceToken)
  } catch {
    claims = {}
  }

  // The custom claim is the only authorization source. It can only be set by
  // a trusted server using the Firebase Admin SDK. Never infer admin from an
  // email address or any other value the browser can change.
  const isAdmin = claims.admin === true

  return {
    user: currentUser,
    uid: currentUser.uid,
    email: currentUser.email || '',
    emailVerified: Boolean(currentUser.emailVerified),
    isAuthenticated: true,
    isAdmin,
    claims,
    status: isAdmin ? 'admin' : 'authenticated',
  }
}

export const subscribeToAuth = (callback) => {
  const firebaseAuth = assertAuth()
  return onAuthStateChanged(firebaseAuth, callback)
}

export const loginWithEmail = async (email, password) => {
  const firebaseAuth = assertAuth()

  await setPersistence(firebaseAuth, browserLocalPersistence)
  const credential = await signInWithEmailAndPassword(firebaseAuth, email.trim(), password)
  const session = await normalizeAuthUser(credential.user, { forceToken: true })

  if (!session.emailVerified) {
    return { status: 'unverified', session }
  }

  return { status: 'ok', session }
}

export const logout = async () => {
  const firebaseAuth = assertAuth()
  await signOut(firebaseAuth)
}

export const resendVerificationEmail = async () => {
  const firebaseAuth = assertAuth()
  const user = firebaseAuth.currentUser

  if (!user) {
    throw Object.assign(new Error('Please sign in again before requesting a new email.'), {
      code: 'auth/no-current-user',
    })
  }

  if (user.emailVerified) return false

  await sendEmailVerification(user)
  return true
}

export const reloadVerifiedUser = async () => {
  const firebaseAuth = assertAuth()
  const user = firebaseAuth.currentUser

  if (!user) return null

  await user.reload()
  return normalizeAuthUser(firebaseAuth.currentUser, { forceToken: true })
}

export const refreshAuthSession = async () => {
  const firebaseAuth = assertAuth()
  const user = firebaseAuth.currentUser

  if (!user) return null

  return normalizeAuthUser(user, { forceToken: true })
}

export const getAuthErrorMessage = (error) => {
  const code = error?.code || ''

  const messages = {
    'auth/not-configured':
      'Firebase Authentication is not configured yet. Add your Firebase web app values to .env.local.',
    'auth/invalid-email': 'That email address is not valid.',
    'auth/missing-password': 'Please enter your password.',
    'auth/invalid-credential': 'The email or password is incorrect.',
    'auth/wrong-password': 'The email or password is incorrect.',
    'auth/user-not-found': 'No admin account exists with that email address.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
    'auth/network-request-failed': 'Network error. Check your connection and try again.',
    'auth/no-current-user': 'Please sign in again before requesting a new verification email.',
    'auth/operation-not-allowed':
      'Email/password sign-in is disabled. Enable it in Firebase Authentication.',
  }

  return messages[code] || error?.message || 'Unable to sign in. Please try again.'
}
