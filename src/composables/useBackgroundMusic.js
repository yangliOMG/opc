import { onMounted, ref } from 'vue'

const SOURCE = `${import.meta.env.BASE_URL}audio/BGM.mp3`
const VOLUME = 0.45

const isPlaying = ref(false)
let audio = null
let unlockListeners = []
let autoPlayStarted = false

function ensureAudio() {
  if (audio || typeof Audio === 'undefined') return audio

  audio = new Audio(SOURCE)
  audio.loop = true
  audio.preload = 'auto'
  audio.volume = VOLUME
  audio.addEventListener('play', () => { isPlaying.value = true })
  audio.addEventListener('pause', () => { isPlaying.value = false })

  return audio
}

async function play() {
  const instance = ensureAudio()
  if (!instance) return false

  try {
    await instance.play()
    return true
  } catch {
    return false
  }
}

function pause() {
  audio?.pause()
}

function removeUnlockListeners() {
  unlockListeners.forEach(({ event, handler }) => {
    document.removeEventListener(event, handler)
  })
  unlockListeners = []
}

function toggle() {
  removeUnlockListeners()

  if (isPlaying.value) {
    pause()
    return
  }

  play()
}

function startAutoPlay() {
  if (autoPlayStarted) return
  autoPlayStarted = true

  play().then((started) => {
    if (started) return

    const onUnlock = () => {
      removeUnlockListeners()
      play()
    }

    ;['pointerdown', 'keydown', 'touchstart'].forEach((event) => {
      document.addEventListener(event, onUnlock, { once: true, passive: true })
      unlockListeners.push({ event, handler: onUnlock })
    })
  })
}

export function useBackgroundMusic() {
  onMounted(startAutoPlay)

  return { isPlaying, toggle, play, pause }
}

export function pauseBackgroundMusic() {
  removeUnlockListeners()
  pause()
}
