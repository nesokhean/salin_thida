import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { db, isFirebaseConfigured, requireFirebase } from '../firebase/config'

const settingsRef = () => doc(requireFirebase().db, 'wedding', 'settings')
const eventsRef = () => doc(requireFirebase().db, 'wedding', 'events')
const galleryRef = () => doc(requireFirebase().db, 'wedding', 'gallery')

const readDoc = async (reference, field = 'items') => {
  if (!isFirebaseConfigured || !db) return null

  const snapshot = await getDoc(reference)
  if (!snapshot.exists()) return null

  const data = snapshot.data()
  if (field === null) return data
  return Array.isArray(data[field]) ? data[field] : null
}

const writeDoc = async (reference, payload) => {
  requireFirebase()
  await setDoc(reference, { ...payload, updatedAt: serverTimestamp() }, { merge: true })
}

export const getWeddingSettings = async () => {
  const data = await readDoc(settingsRef(), null)
  if (!data) return null

  const { updatedAt, ...settings } = data
  return settings
}

export const getWeddingEvents = async () => readDoc(eventsRef())

export const getWeddingGallery = async () => readDoc(galleryRef())

export const saveWeddingSettings = async (settings) => {
  const safe = {
    hero: {
      dateDisplay: String(settings?.hero?.dateDisplay ?? '').slice(0, 80),
      dateEn: String(settings?.hero?.dateEn ?? '').slice(0, 80),
      dateKh: String(settings?.hero?.dateKh ?? '').slice(0, 120),
      lunarKh: String(settings?.hero?.lunarKh ?? '').slice(0, 200),
    },
    countdownTarget: String(settings?.countdownTarget ?? '').slice(0, 40),
    location: {
      venue: String(settings?.location?.venue ?? '').slice(0, 150),
      venueEn: String(settings?.location?.venueEn ?? '').slice(0, 150),
      khmer: String(settings?.location?.khmer ?? '').slice(0, 250),
      english: String(settings?.location?.english ?? '').slice(0, 250),
      mapsUrl: String(settings?.location?.mapsUrl ?? '').slice(0, 500),
      mapsLink: String(settings?.location?.mapsLink ?? '').slice(0, 1000),
      mapEmbed: String(settings?.location?.mapEmbed ?? '').slice(0, 1500),
      dateKh: String(settings?.location?.dateKh ?? '').slice(0, 100),
      dateEn: String(settings?.location?.dateEn ?? '').slice(0, 100),
      time: String(settings?.location?.time ?? '').slice(0, 60),
      timeKh: String(settings?.location?.timeKh ?? '').slice(0, 80),
    },
    invitation: {
      headingKh: String(settings?.invitation?.headingKh ?? '').slice(0, 120),
      introKh: String(settings?.invitation?.introKh ?? '').slice(0, 1500),
      introEn: String(settings?.invitation?.introEn ?? '').slice(0, 1000),
      detailsEn: String(settings?.invitation?.detailsEn ?? '').slice(0, 1000),
      closingKh: String(settings?.invitation?.closingKh ?? '').slice(0, 800),
    },
    parents: {
      groom: {
        labelKh: String(settings?.parents?.groom?.labelKh ?? '').slice(0, 120),
        labelEn: String(settings?.parents?.groom?.labelEn ?? '').slice(0, 120),
        father: String(settings?.parents?.groom?.father ?? '').slice(0, 120),
        mother: String(settings?.parents?.groom?.mother ?? '').slice(0, 120),
      },
      bride: {
        labelKh: String(settings?.parents?.bride?.labelKh ?? '').slice(0, 120),
        labelEn: String(settings?.parents?.bride?.labelEn ?? '').slice(0, 120),
        father: String(settings?.parents?.bride?.father ?? '').slice(0, 120),
        mother: String(settings?.parents?.bride?.mother ?? '').slice(0, 120),
      },
    },
    hashtag: String(settings?.hashtag ?? '').slice(0, 80),
    music: {
      title: String(settings?.music?.title ?? '').slice(0, 150),
      playlistUrl: String(settings?.music?.playlistUrl ?? '').slice(0, 700),
      pageUrl: String(settings?.music?.pageUrl ?? '').slice(0, 700),
    },
  }

  await writeDoc(settingsRef(), safe)
  return safe
}

const sanitizeEvents = (events = []) =>
  (Array.isArray(events) ? events : []).slice(0, 30).map((event) => ({
    icon: String(event?.icon ?? 'bi-heart').slice(0, 40),
    title: String(event?.title ?? '').slice(0, 150),
    titleEn: String(event?.titleEn ?? '').slice(0, 150),
    date: String(event?.date ?? '').slice(0, 80),
    time: String(event?.time ?? '').slice(0, 100),
    day: String(event?.day ?? '').slice(0, 10),
    dayKh: String(event?.dayKh ?? '').slice(0, 20),
    month: String(event?.month ?? '').slice(0, 30),
    monthKh: String(event?.monthKh ?? '').slice(0, 30),
    year: String(event?.year ?? '').slice(0, 10),
    yearKh: String(event?.yearKh ?? '').slice(0, 20),
    timeKh: String(event?.timeKh ?? '').slice(0, 120),
    description: String(event?.description ?? '').slice(0, 700),
  }))

export const saveWeddingEvents = async (events) => {
  const safe = sanitizeEvents(events)
  await writeDoc(eventsRef(), { items: safe })
  return safe
}

const sanitizeGallery = (photos = []) =>
  (Array.isArray(photos) ? photos : []).slice(0, 60).map((photo) => ({
    src: String(photo?.src ?? '').slice(0, 1500),
    alt: String(photo?.alt ?? '').slice(0, 250),
    caption: String(photo?.caption ?? '').slice(0, 200),
    featured: Boolean(photo?.featured),
  }))

export const saveWeddingGallery = async (photos) => {
  const safe = sanitizeGallery(photos)
  await writeDoc(galleryRef(), { items: safe })
  return safe
}
