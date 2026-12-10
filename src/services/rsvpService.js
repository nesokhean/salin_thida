import { collection, deleteDoc, doc, getDocs, limit, orderBy, query } from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase/config'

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
