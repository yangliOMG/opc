<script setup>
import { ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { navLinks } from '../data/site'
import { useBackgroundMusic } from '../composables/useBackgroundMusic'

const menuOpen = ref(false)
const { isPlaying, toggle } = useBackgroundMusic()

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="topbar">
    <div class="container topbar__inner">
      <a class="brand" href="#" aria-label="OPC 科技 首页" @click="closeMenu">
        <span class="brand__mark grad-text">OPC</span>
        <span class="brand__tag">AIGC Engine</span>
      </a>

      <nav id="nav" class="nav" :class="{ 'is-open': menuOpen }" aria-label="主导航" @click="closeMenu">
        <ul class="nav__list">
          <li v-for="link in navLinks" :key="link.href">
            <a class="nav__link" :href="link.href">{{ link.label }}</a>
          </li>
        </ul>
      </nav>

      <a class="btn btn--primary" href="#contact">启动生成</a>

      <button
        class="audio-toggle"
        :class="{ 'is-playing': isPlaying }"
        :aria-label="isPlaying ? '关闭背景音乐' : '开启背景音乐'"
        :title="isPlaying ? '关闭背景音乐' : '开启背景音乐'"
        :aria-pressed="String(isPlaying)"
        @click="toggle"
      >
        <AppIcon :name="isPlaying ? 'volume' : 'volumeOff'" :size="18" />
      </button>

      <button
        class="nav-toggle"
        :aria-expanded="String(menuOpen)"
        aria-controls="nav"
        :aria-label="menuOpen ? '关闭菜单' : '打开菜单'"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
      </button>
    </div>
  </header>
</template>
