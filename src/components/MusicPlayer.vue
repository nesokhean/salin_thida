<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { wedding } from '../data/wedding'
import AngkorSilhouette from './AngkorSilhouette.vue'
import FlowerPetals from './FlowerPetals.vue'
import GoldDivider from './GoldDivider.vue'
import GoldenParticles from './GoldenParticles.vue'
import LotusDecoration from './LotusDecoration.vue'
import WeddingBorder from './WeddingBorder.vue'

const props = defineProps({
  guestName: { type: String, default: '' },
})

const emit = defineEmits(['opened'])

const music = wedding.music
const embedSrc = `https://w.soundcloud.com/player/?url=${encodeURIComponent(music.playlistUrl)}&color=%23a8844c&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false`
const displayGuestName = () => props.guestName.trim() || 'ភ្ញៀវកិត្តិយស'

const iframeRef = ref(null)
const isPlaying = ref(false)
const isMuted = ref(false)
const isReady = ref(false)
const notice = ref('')
const showIntro = ref(true)

let widget = null
let noticeTimer = null
let readyTimer = null
let pendingPlay = false
let pendingRestart = false
let userPaused = false
let lastVolume = 80

const showNotice = (message) => {
  notice.value = message
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => {
    notice.value = ''
  }, 4500)
}

const loadSoundCloudApi = () => {
  if (window.SC?.Widget) return Promise.resolve(window.SC)

  const existing = document.querySelector('script[data-soundcloud-api]')
  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener('load', () => resolve(window.SC), { once: true })
      existing.addEventListener('error', () => reject(new Error('SoundCloud API failed')), { once: true })
    })
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://w.soundcloud.com/player/api.js'
    script.async = true
    script.dataset.soundcloudApi = 'true'
    script.addEventListener('load', () => resolve(window.SC), { once: true })
    script.addEventListener('error', () => reject(new Error('SoundCloud API failed')), { once: true })
    document.head.appendChild(script)
  })
}

const revealInvitation = () => {
  showIntro.value = false
  document.body.classList.remove('invitation-locked', 'intro-active')
  document.body.classList.add('invitation-opened')
}

const restartMusic = () => {
  if (!widget || !isReady.value) {
    pendingRestart = true
    return
  }

  widget.seekTo(0)
  pendingRestart = false
}

const playMusic = async () => {
  if (!widget) {
    showNotice('Music is still loading — tap the music button to start.')
    return false
  }

  if (!isReady.value) {
    pendingPlay = true
    showNotice('Music is loading — tap the music button if it does not start.')
    return false
  }

  try {
    await Promise.resolve(widget.play())
    isPlaying.value = true
    userPaused = false
    pendingPlay = false
    clearTimeout(noticeTimer)
    notice.value = ''
    return true
  } catch (error) {
    console.log('Music playback was blocked:', error)
    showNotice('Tap the music button to start the music.')
    return false
  }
}

const openInvitation = async () => {
  if (!showIntro.value) return

  revealInvitation()
  emit('opened')
  userPaused = false
  restartMusic()
  await playMusic()
}

const markReady = () => {
  clearTimeout(readyTimer)
  isReady.value = true

  if (widget) {
    widget.getVolume((volume) => {
      if (volume > 0) lastVolume = volume
    })
  }

  if (pendingPlay) {
    pendingPlay = false
    if (pendingRestart) {
      restartMusic()
    }
    playMusic()
  }
}

const initWidget = async () => {
  try {
    const SC = await loadSoundCloudApi()
    if (!iframeRef.value) return

    widget = SC.Widget(iframeRef.value)

    widget.bind(SC.Widget.Events.READY, () => {
      markReady()
      widget.isPaused((paused) => {
        isPlaying.value = !paused
      })
    })
    widget.bind(SC.Widget.Events.PLAY, () => {
      isPlaying.value = true
      clearTimeout(noticeTimer)
      notice.value = ''
    })
    widget.bind(SC.Widget.Events.PAUSE, () => {
      isPlaying.value = false
    })
    widget.bind(SC.Widget.Events.FINISH, () => {
      isPlaying.value = false
    })

    readyTimer = setTimeout(markReady, 4000)
  } catch {
    showNotice('Music could not be loaded. Please try again later.')
  }
}

const toggleMusic = async () => {
  if (!widget) {
    showNotice('Music is still loading — please try again in a moment.')
    return
  }

  if (!isReady.value) {
    pendingPlay = true
    userPaused = false
    showNotice('Music is loading — it will start in a moment.')
    return
  }

  if (isPlaying.value) {
    userPaused = true
    widget.pause()
    return
  }

  userPaused = false
  await playMusic()
}

const toggleMute = () => {
  if (!widget) {
    showNotice('Music is still loading — please try again in a moment.')
    return
  }

  if (isMuted.value) {
    widget.setVolume(lastVolume || 80)
    isMuted.value = false
    return
  }

  widget.getVolume((volume) => {
    if (volume > 0) lastVolume = volume
  })
  widget.setVolume(0)
  isMuted.value = true
}

onMounted(() => {
  document.body.classList.add('invitation-locked', 'intro-active')
  document.body.classList.remove('invitation-opened')
  initWidget()
})

onUnmounted(() => {
  clearTimeout(noticeTimer)
  clearTimeout(readyTimer)
  document.body.classList.remove('invitation-locked', 'intro-active', 'invitation-opened')
  pendingPlay = false
  pendingRestart = false
  widget?.pause()
  widget = null
})
</script>

<template>
  <div v-show="showIntro" class="intro-screen intro-screen--premium" aria-label="Wedding invitation opening screen">
    <img class="intro-bg" :src="wedding.hero.image" alt="" aria-hidden="true" />
    <div class="intro-bg-overlay" aria-hidden="true"></div>
    <WeddingBorder tone="light" class="intro-border" />
    <AngkorSilhouette class="intro-angkor" />
    <GoldenParticles :count="24" variant="intro" />
    <FlowerPetals :count="16" variant="intro" />
    <LotusDecoration tone="light" class="intro-lotus intro-lotus--left" />
    <LotusDecoration tone="light" class="intro-lotus intro-lotus--right" />

    <div class="intro-content intro-content--premium">
      <div class="intro-emblem" aria-hidden="true">
        <img class="intro-emblem__photo" :src="wedding.introImage" alt="" />
        <span class="intro-emblem__ring"></span>
      </div>

      <div class="intro-guest">
        <p class="intro-invite-label khmer">សូមគោរពអញ្ជើញ</p>
        <p class="intro-guest-name khmer-display">{{ displayGuestName() }}</p>
      </div>

      <p class="intro-kicker khmer">អាពាហ៍ពិពាហ៍</p>
      <p class="intro-title-kh khmer-display">ពិធីមង្គលការ</p>
      <p class="intro-names khmer-display">
        {{ wedding.couple.groom.kh }} <span class="heart">❤</span> {{ wedding.couple.bride.kh }}
      </p>
      <p class="intro-en">Wedding Invitation</p>
      <p class="intro-forever">Together Forever</p>

      <GoldDivider light class="intro-divider" />

      <button class="intro-open" type="button" @click="openInvitation">
        <span class="intro-open-icon" aria-hidden="true">💍</span>
        <span class="intro-open-text">
          <span class="intro-open-en">Open Invitation</span>
          <span class="intro-open-kh khmer">បើកធៀបអញ្ជើញ</span>
        </span>
      </button>

      <p class="intro-song khmer">
        <i class="bi bi-music-note-beamed" aria-hidden="true"></i>
        {{ music.title }}
      </p>
    </div>
  </div>

  <div class="music-player">
    <iframe
      ref="iframeRef"
      class="music-embed"
      :src="embedSrc"
      :title="`${music.title} wedding song`"
      allow="autoplay; encrypted-media"
      tabindex="-1"
      aria-hidden="true"
    ></iframe>

    <Transition name="fade">
      <div v-if="notice" class="music-notice" role="status">{{ notice }}</div>
    </Transition>

    <span class="music-label" :class="{ 'is-playing': isPlaying }">
      <i class="bi bi-soundwave" aria-hidden="true"></i>
      {{ music.title }}
    </span>

    <div class="music-controls">
      <button
        class="music-btn music-btn--mute"
        type="button"
        :aria-label="isMuted ? 'Unmute wedding music' : 'Mute wedding music'"
        :aria-pressed="isMuted"
        :title="isMuted ? 'Unmute music' : 'Mute music'"
        @click="toggleMute"
      >
        <i :class="isMuted ? 'bi bi-volume-mute' : 'bi bi-volume-up'" aria-hidden="true"></i>
      </button>

      <button
        class="music-btn music-btn--play"
        :class="{ 'is-playing': isPlaying }"
        type="button"
        :aria-label="isPlaying ? 'Pause wedding music' : `Play ${music.title}`"
        :aria-pressed="isPlaying"
        :title="isPlaying ? 'Pause music' : `Play ${music.title}`"
        @click="toggleMusic"
      >
        <i class="bi bi-music-note-beamed" aria-hidden="true"></i>
      </button>
    </div>
  </div>
</template>
