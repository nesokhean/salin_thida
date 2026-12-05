import { computed, ref } from 'vue'

const STORAGE_KEY = 'khmer-wedding-guests-v1'
const GENERAL_RSVP_KEY = 'khmer-wedding-general-rsvp-v1'
const VALID_STATUSES = ['pending', 'opened', 'confirmed', 'declined']

export const statusMeta = {
  pending: {
    label: 'Pending',
    kh: 'រង់ចាំ',
    icon: 'bi-hourglass-split',
  },
  opened: {
    label: 'Opened',
    kh: 'បានបើក',
    icon: 'bi-envelope-open',
  },
  confirmed: {
    label: 'RSVP Confirmed',
    kh: 'បានបញ្ជាក់ការចូលរួម',
    icon: 'bi-check-circle',
  },
  declined: {
    label: 'Cannot Attend',
    kh: 'មិនអាចចូលរួម',
    icon: 'bi-x-circle',
  },
}

export const normalizeGuestName = (value) =>
  String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80)

export const normalizePhone = (value) =>
  String(value ?? '')
    .replace(/[^\d+()\-\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 24)

const nameKey = (value) => normalizeGuestName(value).toLowerCase()

const createGuestId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `g_${crypto.randomUUID()}`
  }

  return `g_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}

const sanitizeRsvp = (value) => {
  if (!value || typeof value !== 'object') return null

  return {
    attending: Boolean(value.attending),
    guests: Number.isFinite(Number(value.guests)) ? Math.max(0, Number(value.guests)) : 0,
    message: String(value.message ?? '').slice(0, 500),
    submittedAt: value.submittedAt || null,
  }
}

const sanitizeGuest = (raw) => {
  if (!raw || typeof raw !== 'object') return null

  const name = normalizeGuestName(raw.name)
  if (!name) return null

  const status = VALID_STATUSES.includes(raw.status) ? raw.status : 'pending'
  const now = new Date().toISOString()

  return {
    id: raw.id ? String(raw.id) : createGuestId(),
    name,
    phone: normalizePhone(raw.phone),
    createdAt: raw.createdAt || now,
    updatedAt: raw.updatedAt || raw.createdAt || now,
    status,
    openedAt: raw.openedAt || null,
    rsvp: sanitizeRsvp(raw.rsvp),
  }
}

const loadGuests = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    const seen = new Set()
    return parsed
      .map(sanitizeGuest)
      .filter((guest) => {
        if (!guest) return false

        const key = nameKey(guest.name)
        if (seen.has(key)) return false
        seen.add(key)
        return true
      })
  } catch {
    return []
  }
}

const guests = ref(loadGuests())

const persist = () => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(guests.value))
  } catch {
    return false
  }

  return true
}

const basePath = `${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}/invitation`.replace(
  /\/{2,}/g,
  '/',
)

export const buildInvitationLink = (guest) => {
  const url = new URL(basePath, window.location.origin)
  const params = new URLSearchParams()
  params.set('to', normalizeGuestName(guest?.name))
  if (guest?.id) params.set('id', String(guest.id))
  url.search = params.toString().replace(/\+/g, '%20')
  return url.toString()
}

export const guestList = computed(() => guests.value)

export const guestStats = computed(() => {
  const stats = {
    total: guests.value.length,
    pending: 0,
    opened: 0,
    confirmed: 0,
    declined: 0,
  }

  guests.value.forEach((guest) => {
    if (stats[guest.status] !== undefined) {
      stats[guest.status] += 1
    }
  })

  return stats
})

export const findGuest = ({ id = '', name = '' } = {}) => {
  if (id) {
    const byId = guests.value.find((guest) => guest.id === id)
    if (byId) return byId
  }

  const key = nameKey(name)
  if (!key) return null

  return guests.value.find((guest) => nameKey(guest.name) === key) || null
}

export const addGuest = ({ name, phone = '' } = {}) => {
  const cleanName = normalizeGuestName(name)

  if (!cleanName) {
    return { ok: false, error: 'Please enter the guest name.' }
  }

  if (cleanName.length < 2) {
    return { ok: false, error: 'Guest name must be at least 2 characters long.' }
  }

  const duplicate = guests.value.find((guest) => nameKey(guest.name) === nameKey(cleanName))
  if (duplicate) {
    return {
      ok: false,
      error: `${duplicate.name} already has an invitation.`,
      guest: duplicate,
    }
  }

  const now = new Date().toISOString()
  const guest = {
    id: createGuestId(),
    name: cleanName,
    phone: normalizePhone(phone),
    createdAt: now,
    updatedAt: now,
    status: 'pending',
    openedAt: null,
    rsvp: null,
  }

  guests.value = [guest, ...guests.value]
  persist()

  return { ok: true, guest }
}

export const addGuestsBulk = (input = {}) => {
  const text = Array.isArray(input) ? input.join('\n') : String(input ?? '')
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)

  const added = []
  const skipped = []
  const invalid = []
  const seen = new Set(guests.value.map((guest) => nameKey(guest.name)))
  const now = new Date().toISOString()

  lines.forEach((line) => {
    const [rawName, rawPhone = ''] = line.split('|')
    const name = normalizeGuestName(rawName)

    if (name.length < 2) {
      invalid.push(line)
      return
    }

    const key = nameKey(name)
    if (seen.has(key)) {
      skipped.push(name)
      return
    }

    seen.add(key)
    added.push({
      id: createGuestId(),
      name,
      phone: normalizePhone(rawPhone),
      createdAt: now,
      updatedAt: now,
      status: 'pending',
      openedAt: null,
      rsvp: null,
    })
  })

  if (added.length) {
    guests.value = [...added, ...guests.value]
    persist()
  }

  return { added: added.length, skipped, invalid }
}

export const updateGuest = (id, { name, phone = '' } = {}) => {
  const guest = guests.value.find((item) => item.id === id)
  if (!guest) {
    return { ok: false, error: 'Guest not found.' }
  }

  const cleanName = normalizeGuestName(name)
  if (!cleanName) {
    return { ok: false, error: 'Please enter the guest name.' }
  }

  if (cleanName.length < 2) {
    return { ok: false, error: 'Guest name must be at least 2 characters long.' }
  }

  const duplicate = guests.value.find(
    (item) => item.id !== id && nameKey(item.name) === nameKey(cleanName),
  )

  if (duplicate) {
    return { ok: false, error: `${duplicate.name} already has an invitation.` }
  }

  guest.name = cleanName
  guest.phone = normalizePhone(phone)
  guest.updatedAt = new Date().toISOString()
  persist()

  return { ok: true, guest }
}

export const deleteGuest = (id) => {
  const next = guests.value.filter((guest) => guest.id !== id)
  if (next.length === guests.value.length) return false

  guests.value = next
  persist()
  return true
}

export const markGuestOpened = ({ id = '', name = '' } = {}) => {
  const guest = findGuest({ id, name })
  if (!guest) return null
  if (guest.status !== 'pending') return guest

  const now = new Date().toISOString()
  guest.status = 'opened'
  guest.openedAt = now
  guest.updatedAt = now
  persist()

  return guest
}

export const saveGuestRsvp = ({ id = '', name = '', attendance, guests: attendeeCount = 0, message = '' } = {}) => {
  const guest = findGuest({ id, name })
  const now = new Date().toISOString()
  const rsvp = {
    attending: attendance === 'yes',
    guests: attendance === 'yes' ? Math.max(1, Number(attendeeCount) || 1) : 0,
    message: String(message ?? '').slice(0, 500),
    submittedAt: now,
  }

  if (!guest) {
    saveGeneralRsvp(rsvp)
    return null
  }

  guest.rsvp = rsvp
  guest.status = rsvp.attending ? 'confirmed' : 'declined'
  guest.updatedAt = now
  persist()

  return guest
}

const saveGeneralRsvp = (rsvp) => {
  try {
    const raw = window.localStorage.getItem(GENERAL_RSVP_KEY)
    const list = raw ? JSON.parse(raw) : []
    const safeList = Array.isArray(list) ? list : []
    window.localStorage.setItem(GENERAL_RSVP_KEY, JSON.stringify([rsvp, ...safeList].slice(0, 100)))
  } catch {
    return false
  }

  return true
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      guests.value = loadGuests()
    }
  })
}
