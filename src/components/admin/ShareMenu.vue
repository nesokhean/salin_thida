<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { wedding } from '../../data/wedding'
import { buildInvitationLink } from '../../utils/guests'
import { buildShareLinks, copyText, shareInvitation } from '../../utils/share'

const props = defineProps({
  guest: { type: Object, required: true },
})

const emit = defineEmits(['notify'])
const detailsRef = ref(null)

const invitationUrl = computed(() => buildInvitationLink(props.guest))
const shareText = computed(
  () =>
    `សូមគោរពអញ្ជើញ ${props.guest.name} ចូលរួមក្នុងពិធីអាពាហ៍ពិពាហ៍របស់ ${wedding.couple.groom.khmer} និង ${wedding.couple.bride.khmer}។`,
)
const shareTitle = computed(() => `${wedding.couple.groom.khmer} ❤ ${wedding.couple.bride.khmer}`)
const links = computed(() => buildShareLinks(invitationUrl.value, shareText.value))

const notify = (message) => emit('notify', message)

const close = () => {
  if (detailsRef.value) detailsRef.value.open = false
}

const copyLink = async () => {
  close()
  const copied = await copyText(invitationUrl.value)
  notify(copied ? 'Invitation link copied.' : 'Could not copy the link. Please copy it manually.')
}

const shareNative = async () => {
  close()
  const result = await shareInvitation({
    title: shareTitle.value,
    text: shareText.value,
    url: invitationUrl.value,
  })

  if (result === 'shared') notify('Invitation shared.')
  if (result === 'copied') notify('Sharing is not supported here, so the link was copied.')
  if (result === 'failed') notify('Could not share the invitation. Please copy the link manually.')
}

const shareMessengerFallback = async () => {
  close()
  const result = await shareInvitation({
    title: shareTitle.value,
    text: shareText.value,
    url: invitationUrl.value,
  })

  if (result === 'copied') notify('Link copied — paste it into Messenger.')
  if (result === 'shared') notify('Invitation shared.')
  if (result === 'failed') notify('Could not open Messenger. Please copy the link manually.')
}

const handleDocumentClick = (event) => {
  if (!detailsRef.value?.open) return
  if (!detailsRef.value.contains(event.target)) close()
}

onMounted(() => document.addEventListener('click', handleDocumentClick))
onUnmounted(() => document.removeEventListener('click', handleDocumentClick))
</script>

<template>
  <details ref="detailsRef" class="share-menu">
    <summary class="action-btn" title="Share invitation" aria-label="Share invitation">
      <i class="bi bi-share" aria-hidden="true"></i>
    </summary>

    <div class="share-popover" role="menu">
      <p class="share-popover__title">Share invitation</p>

      <button type="button" class="share-option" role="menuitem" @click="shareNative">
        <i class="bi bi-send" aria-hidden="true"></i>
        <span>Share via device</span>
      </button>

      <a
        :href="links.telegram"
        class="share-option"
        role="menuitem"
        target="_blank"
        rel="noopener"
        @click="close"
      >
        <i class="bi bi-telegram" aria-hidden="true"></i>
        <span>Telegram</span>
      </a>

      <a
        v-if="links.messenger"
        :href="links.messenger"
        class="share-option"
        role="menuitem"
        target="_blank"
        rel="noopener"
        @click="close"
      >
        <i class="bi bi-messenger" aria-hidden="true"></i>
        <span>Messenger</span>
      </a>
      <button v-else type="button" class="share-option" role="menuitem" @click="shareMessengerFallback">
        <i class="bi bi-messenger" aria-hidden="true"></i>
        <span>Messenger</span>
      </button>

      <a
        :href="links.whatsapp"
        class="share-option"
        role="menuitem"
        target="_blank"
        rel="noopener"
        @click="close"
      >
        <i class="bi bi-whatsapp" aria-hidden="true"></i>
        <span>WhatsApp</span>
      </a>

      <div class="share-popover__divider"></div>

      <button type="button" class="share-option" role="menuitem" @click="copyLink">
        <i class="bi bi-link-45deg" aria-hidden="true"></i>
        <span>Copy link</span>
      </button>
    </div>
  </details>
</template>

<style scoped>
.share-menu {
  position: relative;
}

.share-menu summary {
  list-style: none;
}

.share-menu summary::-webkit-details-marker {
  display: none;
}

.action-btn {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid rgba(169, 130, 60, 0.28);
  border-radius: 10px;
  background: #fffdf8;
  color: #7c5d2b;
  font-size: 0.88rem;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.action-btn:hover,
.action-btn:focus-visible,
.share-menu[open] .action-btn {
  border-color: rgba(169, 130, 60, 0.6);
  background: #f8efdc;
  color: #5c1c2b;
  outline: none;
  transform: translateY(-1px);
}

.share-popover {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 30;
  width: 220px;
  padding: 0.5rem;
  border: 1px solid rgba(169, 130, 60, 0.28);
  border-radius: 14px;
  background: #fffdf8;
  box-shadow: 0 22px 50px rgba(54, 22, 17, 0.18);
}

.share-popover__title {
  margin: 0;
  padding: 0.35rem 0.55rem 0.5rem;
  font-family: var(--font-sans);
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #a9823c;
}

.share-option {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  width: 100%;
  padding: 0.55rem 0.55rem;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: #4a332c;
  font-family: var(--font-sans);
  font-size: 0.8rem;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease;
}

.share-option i {
  width: 1rem;
  color: #a9823c;
  font-size: 0.9rem;
  text-align: center;
}

.share-option:hover,
.share-option:focus-visible {
  background: #f6eedf;
  color: #5c1c2b;
  outline: none;
}

.share-popover__divider {
  height: 1px;
  margin: 0.35rem 0.55rem;
  background: rgba(169, 130, 60, 0.18);
}

@media (max-width: 900px) {
  .share-popover {
    right: auto;
    left: 0;
  }
}
</style>
