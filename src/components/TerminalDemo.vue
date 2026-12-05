<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { terminalScenes } from '../data/site'

const typed = ref('')
const pills = ref([])

let sceneIndex = 0
let timers = []
let reduceMotion = false

function schedule(fn, delay) {
  timers.push(setTimeout(fn, delay))
}

function clearTimers() {
  timers.forEach(clearTimeout)
  timers = []
}

function renderStates(scene) {
  pills.value = scene.states.map((state) => ({
    label: state.done ? `${state.name} ✓` : `${state.name} · 生成中`,
    dotClass: state.done ? 'state-pill__dot--done' : 'state-pill__dot--run',
    show: false
  }))

  pills.value.forEach((pill, i) => {
    schedule(() => { pill.show = true }, 420 + i * 360)
  })
}

function playScene() {
  const scene = terminalScenes[sceneIndex]

  if (reduceMotion) {
    typed.value = scene.prompt
    renderStates(scene)
    sceneIndex = (sceneIndex + 1) % terminalScenes.length
    schedule(playScene, 6000)
    return
  }

  const text = scene.prompt
  let i = 0
  typed.value = ''

  function type() {
    if (i <= text.length) {
      typed.value = text.slice(0, i)
      i += 1
      schedule(type, 30)
      return
    }

    renderStates(scene)
    schedule(() => {
      sceneIndex = (sceneIndex + 1) % terminalScenes.length
      playScene()
    }, 4000)
  }

  type()
}

onMounted(() => {
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  playScene()
})

onUnmounted(clearTimers)
</script>

<template>
  <div class="terminal" aria-label="生成指令演示">
    <div class="terminal__line">
      <span class="terminal__prompt">$</span>
      <span class="terminal__text">{{ typed }}</span>
      <span class="terminal__caret" aria-hidden="true"></span>
    </div>
    <div class="terminal__states">
      <span
        v-for="(pill, index) in pills"
        :key="index"
        class="state-pill"
        :class="{ show: pill.show }"
      >
        <span class="state-pill__dot" :class="pill.dotClass"></span>
        {{ pill.label }}
      </span>
    </div>
  </div>
</template>
