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
    guestId: data.guestId || '',
    guestName: data.guestName || '',
    attendance: data.attendance === 'no' ? 'no' : 'yes',
    attendees: Number(data.attendees) || 0,
    message: data.message || '',
    createdAt: toIso(data.createdAt),
  }
}

export const submitRsvp = async ({
  guestId = '',
  guestName = '',
  attendance = 'yes',
  attendees = 1,
  message = '',
} = {}) => {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured, so this RSVP cannot be saved online.')
  }

  const name = cleanText(guestName, 80)
  if (name.length < 2) throw new Error('Please enter your full name.')

  const canAttend = attendance === 'yes'
  const attendeeCount = canAttend ? Math.min(20, Math.max(1, Number(attendees) || 1)) : 0

  await addDoc(collection(db, 'rsvps'), {
    guestId: cleanText(guestId, 120),
    guestName: name,
    attendance: canAttend ? 'yes' : 'no',
    attendees: attendeeCount,
    message: cleanText(message, 500),
    createdAt: serverTimestamp(),
  })

  return { ok: true }
}

export const listRsvps = async () => {
  if (!isFirebaseConfigured || !db) return []

  const snapshot = await getDocs(
    query(collection(db, 'rsvps'), orderBy('createdAt', 'desc'), limit(200)),
  )

  return snapshot.docs.map(fromDoc)
}

export const deleteRsvp = async (id) => {
  if (!isFirebaseConfigured || !db) return
  await deleteDoc(doc(db, 'rsvps', id))
}
