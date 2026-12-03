<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { wedding } from '../data/wedding'

const music = wedding.music
const embedSrc = `https://w.soundcloud.com/player/?url=${encodeURIComponent(music.playlistUrl)}&color=%23a8844c&auto_play=true&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false`

const iframeRef = ref(null)
const isPlaying = ref(false)
const isReady = ref(false)
const notice = ref('')
const showIntro = ref(true)

let widget = null
let noticeTimer = null
let readyTimer = null
let pendingPlay = false
let userPaused = false
let interactionAttached = false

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

const closeIntro = () => {
  showIntro.value = false
  document.body.classList.remove('intro-open')
}

const startMusic = () => {
  if (!widget || !isReady.value || userPaused) return
  clearTimeout(noticeTimer)
  notice.value = ''
  widget.play()
}

const markReady = () => {
  clearTimeout(readyTimer)
  isReady.value = true

  if (pendingPlay) {
    pendingPlay = false
    startMusic()
    return
  }

  startMusic()
}

function removeInteractionListeners() {
  document.removeEventListener('pointerdown', onFirstInteraction)
  document.removeEventListener('keydown', onFirstInteraction)
  interactionAttached = false
}

function onFirstInteraction() {
  if (userPaused || isPlaying.value) return
  closeIntro()

  if (!isReady.value) {
    pendingPlay = true
    userPaused = false
    removeInteractionListeners()
    return
  }

  startMusic()
  removeInteractionListeners()
}

const attachInteractionFallback = () => {
  if (interactionAttached) return
  interactionAttached = true
  document.addEventListener('pointerdown', onFirstInteraction)
  document.addEventListener('keydown', onFirstInteraction)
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
      closeIntro()
      removeInteractionListeners()
    })
    widget.bind(SC.Widget.Events.PAUSE, () => {
      isPlaying.value = false
    })
    widget.bind(SC.Widget.Events.FINISH, () => {
      isPlaying.value = false
    })

    readyTimer = setTimeout(markReady, 3500)
  } catch {
    closeIntro()
    showNotice('Music could not be loaded. Please try again later.')
  }
}

const enterWithMusic = () => {
  userPaused = false
  pendingPlay = true
  closeIntro()

  if (isReady.value && widget) {
    pendingPlay = false
    startMusic()
  }
}

const toggleMusic = () => {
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
  } else {
    userPaused = false
    startMusic()
    removeInteractionListeners()
  }
}

onMounted(() => {
  document.body.classList.add('intro-open')
  initWidget()
  attachInteractionFallback()
})

onUnmounted(() => {
  clearTimeout(noticeTimer)
  clearTimeout(readyTimer)
  removeInteractionListeners()
  document.body.classList.remove('intro-open')
  pendingPlay = false
  widget = null
})
</script>

<template>
  <Transition name="intro-fade">
    <div
      v-if="showIntro"
      class="intro-screen"
      role="button"
      tabindex="0"
      aria-label="Open the wedding invitation and play music"
      @click="enterWithMusic"
      @keydown.enter.prevent="enterWithMusic"
      @keydown.space.prevent="enterWithMusic"
    >
      <div class="intro-content">
        <span class="intro-kicker">The Wedding Of</span>
        <p class="intro-names khmer-display">
          {{ wedding.couple.groom.kh }} <span class="heart">❤</span> {{ wedding.couple.bride.kh }}
        </p>
        <p class="intro-sub khmer">សូមចុចដើម្បីបើកធៀបអញ្ជើញ</p>
        <span class="intro-open">
          <i class="bi bi-music-note-beamed" aria-hidden="true"></i>
          Open Invitation
        </span>
        <p class="intro-song khmer">♪ {{ music.title }}</p>
      </div>
    </div>
  </Transition>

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

    <button
      class="music-btn"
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
</template>
