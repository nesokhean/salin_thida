import { getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const readEnv = (value) =>
  typeof value === 'string' ? value.trim().replace(/^["']|["']$/g, '') : ''

// Public Firebase Web App identifiers. These are not secrets: browser access is
// controlled by Firebase Authentication custom claims and Firestore Rules.
// Vercel environment variables still take priority whenever they are present.
const publicFirebaseDefaults = {
  apiKey: 'AIzaSyC0ndd6dPmA-fo3zWGpzWM97OeIovtNmdg',
  authDomain: 'khmer-wedding-invitation-e44e0.firebaseapp.com',
  projectId: 'khmer-wedding-invitation-e44e0',
  storageBucket: 'khmer-wedding-invitation-e44e0.firebasestorage.app',
  messagingSenderId: '905115891194',
  appId: '1:905115891194:web:0b0b56ac3113c9f171e043',
  measurementId: 'G-PM4JRNDEEJ',
}

export const firebaseConfig = {
  apiKey: readEnv(import.meta.env.VITE_FIREBASE_API_KEY) || publicFirebaseDefaults.apiKey,
  authDomain:
    readEnv(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN) || publicFirebaseDefaults.authDomain,
  projectId:
    readEnv(import.meta.env.VITE_FIREBASE_PROJECT_ID) || publicFirebaseDefaults.projectId,
  storageBucket:
    readEnv(import.meta.env.VITE_FIREBASE_STORAGE_BUCKET) ||
    publicFirebaseDefaults.storageBucket,
  messagingSenderId:
    readEnv(import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID) ||
    publicFirebaseDefaults.messagingSenderId,
  appId: readEnv(import.meta.env.VITE_FIREBASE_APP_ID) || publicFirebaseDefaults.appId,
  measurementId:
    readEnv(import.meta.env.VITE_FIREBASE_MEASUREMENT_ID) ||
    publicFirebaseDefaults.measurementId ||
    undefined,
}

const requiredKeys = [
  'apiKey',
  'authDomain',
  'projectId',
  'storageBucket',
  'messagingSenderId',
  'appId',
]

export const missingFirebaseConfigKeys = requiredKeys.filter((key) => !firebaseConfig[key])
export const isFirebaseConfigured = missingFirebaseConfigKeys.length === 0

export const firebaseConfigHint = import.meta.env.PROD
  ? 'Add the VITE_FIREBASE_* values in Vercel Project Settings under Environment Variables for Production, then redeploy.'
  : 'Add the VITE_FIREBASE_* values to .env.local from .env.example, then restart Vite.'

let app = null
let auth = null
let db = null
let storage = null

if (isFirebaseConfigured) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)
  auth = getAuth(app)
  db = getFirestore(app)
  storage = getStorage(app)
}

export { app, auth, db, storage }

export const requireFirebase = () => {
  if (!isFirebaseConfigured || !auth || !db || !storage) {
    throw new Error(`Firebase is not configured. ${firebaseConfigHint}`)
  }

  return { app, auth, db, storage }
}
