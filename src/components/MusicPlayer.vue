<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { weddingMusic } from '../data/wedding'

const embedSrc = `https://w.soundcloud.com/player/?url=${encodeURIComponent(weddingMusic.playlistUrl)}&color=%23a8844c&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false`

const iframeRef = ref(null)
const isPlaying = ref(false)
const isReady = ref(false)
const notice = ref('')

let widget = null
let noticeTimer = null
let readyTimer = null
let pendingPlay = false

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

const initWidget = async () => {
  try {
    const SC = await loadSoundCloudApi()
    if (!iframeRef.value) return

    widget = SC.Widget(iframeRef.value)
    const markReady = () => {
      clearTimeout(readyTimer)
      isReady.value = true
      if (pendingPlay) {
        pendingPlay = false
        clearTimeout(noticeTimer)
        notice.value = ''
        widget.play()
      }
    }

    widget.bind(SC.Widget.Events.READY, () => {
      markReady()
      widget.isPaused((paused) => {
        isPlaying.value = !paused
      })
    })
    widget.bind(SC.Widget.Events.PLAY, () => {
      isPlaying.value = true
    })
    widget.bind(SC.Widget.Events.PAUSE, () => {
      isPlaying.value = false
    })
    widget.bind(SC.Widget.Events.FINISH, () => {
      isPlaying.value = false
    })

    readyTimer = setTimeout(markReady, 3500)
  } catch {
    showNotice('SoundCloud music could not be loaded. Please try again later.')
  }
}

const toggleMusic = () => {
  if (!widget) {
    showNotice('Music is still loading — please try again in a moment.')
    return
  }

  if (!isReady.value) {
    pendingPlay = true
    showNotice('Music is loading — it will start in a moment.')
    return
  }

  if (isPlaying.value) {
    widget.pause()
  } else {
    widget.play()
  }
}

onMounted(() => {
  initWidget()
})

onUnmounted(() => {
  clearTimeout(noticeTimer)
  clearTimeout(readyTimer)
  pendingPlay = false
  widget = null
})
</script>

<template>
  <div class="music-player">
    <iframe
      ref="iframeRef"
      class="music-embed"
      :src="embedSrc"
      title="Pleng Ka wedding playlist"
      allow="autoplay; encrypted-media"
      tabindex="-1"
      aria-hidden="true"
    ></iframe>

    <Transition name="fade">
      <div v-if="notice" class="music-notice" role="status">{{ notice }}</div>
    </Transition>

    <button
      class="music-btn"
      :class="{ 'is-playing': isPlaying }"
      type="button"
      :aria-label="isPlaying ? 'Pause wedding music' : `Play ${weddingMusic.title}`"
      :aria-pressed="isPlaying"
      :title="isPlaying ? 'Pause music' : `Play ${weddingMusic.title}`"
      @click="toggleMusic"
    >
      <span v-if="isPlaying" class="music-bars" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
      </span>
      <i v-else class="bi bi-music-note-beamed" aria-hidden="true"></i>
    </button>
  </div>
</template>
