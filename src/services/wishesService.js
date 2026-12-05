import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase/config'

const cleanText = (value, max) =>
  String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)

const toIso = (value) => {
  if (!value) return null
  if (typeof value.toDate === 'function') return value.toDate().toISOString()
  return String(value)
}

const fromDoc = (snapshot) => {
  const data = snapshot.data()
  return {
    id: snapshot.id,
    name: data.name || '',
    message: data.message || '',
    createdAt: toIso(data.createdAt),
  }
}

export const submitWish = async ({ name = '', message = '' } = {}) => {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured, so this wish cannot be saved online.')
  }

  const safeName = cleanText(name, 80)
  const safeMessage = cleanText(message, 500)

  if (safeName.length < 2) throw new Error('Please share your name.')
  if (safeMessage.length < 2) throw new Error('Please write a short wish.')

  await addDoc(collection(db, 'wishes'), {
    name: safeName,
    message: safeMessage,
    createdAt: serverTimestamp(),
  })

  return { ok: true }
}

export const listWishes = async () => {
  if (!isFirebaseConfigured || !db) return []

  const snapshot = await getDocs(
    query(collection(db, 'wishes'), orderBy('createdAt', 'desc'), limit(100)),
  )

  return snapshot.docs.map(fromDoc)
}

export const deleteWish = async (id) => {
  if (!isFirebaseConfigured || !db) return
  await deleteDoc(doc(db, 'wishes', id))
}
