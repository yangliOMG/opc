<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 24 },
  strokeWidth: { type: [Number, String], default: 1.8 }
})

const paths = {
  image: '<rect x="3" y="3" width="18" height="18"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4.5-4.5L7 20"/>',
  audio: '<path d="M3 12h2M8 12h2M13 12h2M18 12h2"/><path d="M5 8v8M10 5v14M15 9v6M20 7v10"/>',
  video: '<rect x="2" y="4" width="20" height="16" rx="1"/><path d="m10 9 5 3-5 3z"/>',
  code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6M13 4l-2 16"/>',
  poster: '<rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M9 21V9"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  film: '<rect x="2" y="6" width="20" height="12" rx="1"/><path d="M2 10h20M7 6v12M17 6v12"/>',
  browser: '<rect x="2" y="4" width="20" height="16" rx="1"/><path d="M2 8.5h20M5.5 6.5h.01M8 6.5h.01"/>',
  system: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M17.5 14v7M14 17.5h7"/>',
  volume: '<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
  volumeOff: '<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="m16 9 5 6"/><path d="m21 9-5 6"/>'
}

const inner = computed(() => paths[props.name] ?? '')
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="inner"
  />
</template>
