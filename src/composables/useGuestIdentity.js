import { computed } from 'vue'
import { findGuest, normalizeGuestName } from '../utils/guests'

export const getGuestIdentity = () => {
  const params = new URLSearchParams(window.location.search)
  const urlName = computed(() => normalizeGuestName(params.get('to') || ''))
  const urlId = (params.get('id') || '').trim()
  const matchedGuest = computed(() => findGuest({ id: urlId, name: urlName.value }))
  const guestName = computed(() => matchedGuest.value?.name || urlName.value || '')
  const guestId = computed(() => matchedGuest.value?.id || urlId)

  return { guestName, guestId, matchedGuest }
}
