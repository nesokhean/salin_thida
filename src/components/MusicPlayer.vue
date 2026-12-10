<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { wedding } from '../data/wedding'
import AngkorSilhouette from './AngkorSilhouette.vue'
import FlowerPetals from './FlowerPetals.vue'
import GoldenParticles from './GoldenParticles.vue'
import KhmerCornerOrnament from './KhmerCornerOrnament.vue'
import KhmerCtaFrame from './KhmerCtaFrame.vue'
import KhmerDivider from './KhmerDivider.vue'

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
    <AngkorSilhouette class="intro-angkor" />
    <GoldenParticles :count="24" variant="intro" />
    <FlowerPetals :count="16" variant="intro" />

    <div class="intro-content intro-content--premium">
      <div class="intro-corner-ornaments" aria-hidden="true">
        <KhmerCornerOrnament class="intro-corner intro-corner--tl" :size="188" />
        <KhmerCornerOrnament class="intro-corner intro-corner--tr" :size="188" />
        <KhmerCornerOrnament class="intro-corner intro-corner--bl" :size="188" />
        <KhmerCornerOrnament class="intro-corner intro-corner--br" :size="188" />
      </div>

      <div class="intro-emblem" aria-hidden="true">
        <span class="intro-emblem__ornament intro-emblem__ornament--top" aria-hidden="true">
          <svg viewBox="0 0 120 44" xmlns="http://www.w3.org/2000/svg" fill="none">
            <defs>
              <linearGradient id="ie-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#f5d58a"/>
                <stop offset="50%" stop-color="#d4a84f"/>
                <stop offset="100%" stop-color="#8f621d"/>
              </linearGradient>
            </defs>
            <path d="M60 40 C54 30 42 24 28 28 C18 31 12 26 16 20 C20 14 30 16 32 22 C34 28 28 32 24 28" stroke="url(#ie-g)" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M60 40 C66 30 78 24 92 28 C102 31 108 26 104 20 C100 14 90 16 88 22 C86 28 92 32 96 28" stroke="url(#ie-g)" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M60 38 C56 28 56 18 60 8 C64 18 64 28 60 38 Z" fill="url(#ie-g)" fill-opacity="0.22" stroke="url(#ie-g)" stroke-width="1.1"/>
            <path d="M60 32 C52 26 46 18 46 10 C52 14 58 22 60 32 Z" fill="url(#ie-g)" fill-opacity="0.16" stroke="url(#ie-g)" stroke-width="0.9"/>
            <path d="M60 32 C68 26 74 18 74 10 C68 14 62 22 60 32 Z" fill="url(#ie-g)" fill-opacity="0.16" stroke="url(#ie-g)" stroke-width="0.9"/>
            <circle cx="60" cy="40" r="2.4" fill="url(#ie-g)"/>
            <circle cx="18" cy="24" r="1.6" fill="url(#ie-g)" opacity="0.8"/>
            <circle cx="102" cy="24" r="1.6" fill="url(#ie-g)" opacity="0.8"/>
          </svg>
        </span>
        <img class="intro-emblem__photo" :src="wedding.introImage" alt="" />
        <span class="intro-emblem__ring"></span>
        <span class="intro-emblem__ornament intro-emblem__ornament--bottom" aria-hidden="true">
          <svg viewBox="0 0 120 44" xmlns="http://www.w3.org/2000/svg" fill="none">
            <defs>
              <linearGradient id="ie-g2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#f5d58a"/>
                <stop offset="50%" stop-color="#d4a84f"/>
                <stop offset="100%" stop-color="#8f621d"/>
              </linearGradient>
            </defs>
            <path d="M60 40 C54 30 42 24 28 28 C18 31 12 26 16 20 C20 14 30 16 32 22 C34 28 28 32 24 28" stroke="url(#ie-g2)" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M60 40 C66 30 78 24 92 28 C102 31 108 26 104 20 C100 14 90 16 88 22 C86 28 92 32 96 28" stroke="url(#ie-g2)" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M60 38 C56 28 56 18 60 8 C64 18 64 28 60 38 Z" fill="url(#ie-g2)" fill-opacity="0.22" stroke="url(#ie-g2)" stroke-width="1.1"/>
            <path d="M60 32 C52 26 46 18 46 10 C52 14 58 22 60 32 Z" fill="url(#ie-g2)" fill-opacity="0.16" stroke="url(#ie-g2)" stroke-width="0.9"/>
            <path d="M60 32 C68 26 74 18 74 10 C68 14 62 22 60 32 Z" fill="url(#ie-g2)" fill-opacity="0.16" stroke="url(#ie-g2)" stroke-width="0.9"/>
            <circle cx="60" cy="40" r="2.4" fill="url(#ie-g2)"/>
            <circle cx="18" cy="24" r="1.6" fill="url(#ie-g2)" opacity="0.8"/>
            <circle cx="102" cy="24" r="1.6" fill="url(#ie-g2)" opacity="0.8"/>
          </svg>
        </span>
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
      <p class="intro-date">{{ wedding.hero.dateEn }} <span aria-hidden="true">·</span> {{ wedding.location.time }}</p>

      <KhmerDivider light class="intro-divider" :width="440" />

      <KhmerCtaFrame class="intro-cta-frame">
        <button class="intro-open" type="button" @click="openInvitation">
          <span class="intro-open-icon" aria-hidden="true">💍</span>
          <span class="intro-open-text">
            <span class="intro-open-en">Open Invitation</span>
            <span class="intro-open-kh khmer">បើកធៀបអញ្ជើញ</span>
          </span>
        </button>
      </KhmerCtaFrame>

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
      <span class="music-label__icon" aria-hidden="true">♫</span>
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
