import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore'
import { auth, db, isFirebaseConfigured } from '../firebase/config'
import { normalizeGuestName, normalizePhone } from '../utils/guests'

const COLLECTION = 'guests'

const createGuestId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `g_${crypto.randomUUID()}`
  }

  return `g_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}

const nameKey = (value) => normalizeGuestName(value).toLowerCase()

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
    phone: data.phone || '',
    status: data.status || 'pending',
    createdAt: toIso(data.createdAt),
    updatedAt: toIso(data.updatedAt),
  }
}

const requireAdminSession = () => {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured.')
  }

  if (!auth?.currentUser) {
    throw new Error('Please sign in again before managing guests.')
  }
}

const duplicateError = (name) =>
  Object.assign(new Error(`${name} already has an invitation.`), {
    code: 'guest/duplicate',
  })

const assertGuestName = (name) => {
  const clean = normalizeGuestName(name)

  if (!clean) {
    throw new Error('Please enter the guest name.')
  }

  if (clean.length < 2) {
    throw new Error('Guest name must be at least 2 characters long.')
  }

  return clean
}

const guestQuery = () =>
  query(collection(db, COLLECTION), orderBy('createdAt', 'desc'), limit(1000))

export const listGuests = async () => {
  if (!isFirebaseConfigured || !db) return []
  const snapshot = await getDocs(guestQuery())
  return snapshot.docs.map(fromDoc)
}

export const subscribeGuests = (onChange, onError) => {
  if (!isFirebaseConfigured || !db) {
    onChange([])
    return () => {}
  }

  return onSnapshot(
    guestQuery(),
    (snapshot) => onChange(snapshot.docs.map(fromDoc)),
    onError,
  )
}

const findDuplicate = async (key, excludeId = '') => {
  const snapshot = await getDocs(
    query(collection(db, COLLECTION), where('nameKey', '==', key), limit(3)),
  )

  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .find((guest) => guest.id !== excludeId)
}

export const createGuest = async ({ name, phone = '' } = {}) => {
  requireAdminSession()
  const cleanName = assertGuestName(name)
  const key = nameKey(cleanName)
  const duplicate = await findDuplicate(key)

  if (duplicate) throw duplicateError(duplicate.name)

  const guestRef = doc(collection(db, COLLECTION), createGuestId())
  const now = new Date().toISOString()
  const guest = {
    name: cleanName,
    nameKey: key,
    phone: normalizePhone(phone),
    status: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    createdBy: auth.currentUser.uid,
  }

  await setDoc(guestRef, guest)

  return {
    id: guestRef.id,
    name: cleanName,
    phone: guest.phone,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  }
}

export const createGuestsBulk = async (input = '') => {
  requireAdminSession()

  const lines = String(input ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)

  const added = []
  const skipped = []
  const invalid = []

  for (const line of lines) {
    const [rawName, rawPhone = ''] = line.split('|')
    const name = normalizeGuestName(rawName)

    if (name.length < 2) {
      invalid.push(line)
      continue
    }

    try {
      const guest = await createGuest({ name, phone: rawPhone })
      added.push(guest)
    } catch (error) {
      if (error?.code === 'guest/duplicate') {
        skipped.push(name)
      } else {
        throw error
      }
    }
  }

  return { added: added.length, skipped, invalid, guests: added }
}

export const updateGuestRecord = async (id, { name, phone = '' } = {}) => {
  requireAdminSession()

  if (!id) throw new Error('Guest not found.')

  const cleanName = assertGuestName(name)
  const key = nameKey(cleanName)
  const duplicate = await findDuplicate(key, id)

  if (duplicate) throw duplicateError(duplicate.name)

  const guestRef = doc(db, COLLECTION, id)
  const updated = {
    name: cleanName,
    nameKey: key,
    phone: normalizePhone(phone),
    updatedAt: serverTimestamp(),
  }

  await setDoc(guestRef, updated, { merge: true })

  return {
    id,
    name: cleanName,
    phone: updated.phone,
  }
}

export const deleteGuestRecord = async (id) => {
  requireAdminSession()

  if (!id) throw new Error('Guest not found.')
  await deleteDoc(doc(db, COLLECTION, id))
}

export const buildGuestStats = (guests = []) => ({
  total: guests.length,
  pending: guests.filter((guest) => guest.status === 'pending').length,
  opened: guests.filter((guest) => guest.status === 'opened').length,
  confirmed: guests.filter((guest) => guest.status === 'confirmed').length,
  declined: guests.filter((guest) => guest.status === 'declined').length,
})
