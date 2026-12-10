import { ref } from 'vue'
import { wedding } from '../data/wedding'
import { isFirebaseConfigured } from '../firebase/config'
import {
  getWeddingEvents,
  getWeddingGallery,
  getWeddingSettings,
} from '../services/weddingService'

export const weddingContentLoading = ref(false)
export const weddingContentError = ref('')
export const weddingContentLoaded = ref(false)

const assignDefined = (target, source) => {
  if (!source || typeof source !== 'object') return

  Object.entries(source).forEach(([key, value]) => {
    if (value !== undefined && value !== null) target[key] = value
  })
}

const applySettings = (settings) => {
  if (!settings) return

  assignDefined(wedding.hero, settings.hero)
  assignDefined(wedding.location, settings.location)
  assignDefined(wedding.invitation, settings.invitation)
  assignDefined(wedding.music, settings.music)
  if (settings.parents?.groom) assignDefined(wedding.parents.groom, settings.parents.groom)
  if (settings.parents?.bride) assignDefined(wedding.parents.bride, settings.parents.bride)

  if (settings.countdownTarget) wedding.countdownTarget = settings.countdownTarget
  if (settings.hashtag) wedding.hashtag = settings.hashtag
}

const applyList = (target, items) => {
  if (!Array.isArray(items)) return
  target.splice(0, target.length, ...items)
}

export const loadWeddingContent = async ({ force = false } = {}) => {
  if (!isFirebaseConfigured || (weddingContentLoaded.value && !force)) return

  weddingContentLoading.value = true
  weddingContentError.value = ''

  try {
    const [settings, events, gallery] = await Promise.all([
      getWeddingSettings().catch(() => null),
      getWeddingEvents().catch(() => null),
      getWeddingGallery().catch(() => null),
    ])

    applySettings(settings)
    applyList(wedding.events, events)
    applyList(wedding.gallery, gallery)
    weddingContentLoaded.value = true
  } catch (error) {
    weddingContentError.value = error?.message || 'Unable to load wedding content.'
  } finally {
    weddingContentLoading.value = false
  }
}
