<script setup>
import { ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { cases } from '../data/site'
import { pauseBackgroundMusic } from '../composables/useBackgroundMusic'

const playing = ref({})
const activeWebCase = ref(null)
const activeImage = ref(null)
const activeScript = ref(null)
const scriptText = ref('')
const scriptLoading = ref(false)
const scriptError = ref('')

function startVideo(event) {
  pauseBackgroundMusic()
  const media = event.currentTarget.closest('.case-media')
  media?.querySelector('video')?.play()
}

function onPlay(id) {
  playing.value[id] = true
}

function onPause(id) {
  playing.value[id] = false
}

function closeWebCase() {
  activeWebCase.value = null
}

function closeImage() {
  activeImage.value = null
}

async function openScript(item) {
  activeScript.value = item
  scriptText.value = ''
  scriptError.value = ''
  scriptLoading.value = true
  try {
    const response = await fetch(item.scriptSrc)
    if (!response.ok) throw new Error(String(response.status))
    scriptText.value = await response.text()
  } catch {
    scriptError.value = '脚本加载失败，请稍后重试。'
  } finally {
    scriptLoading.value = false
  }
}

function closeScript() {
  activeScript.value = null
  scriptText.value = ''
  scriptError.value = ''
}
</script>

<template>
  <div v-reveal class="case-gallery reveal" aria-label="产品案例展示">
    <article v-for="item in cases" :key="item.id" class="case-card">
      <div class="case-media">
        <template v-if="item.type === 'video'">
          <iframe
            v-if="item.embedSrc"
            class="case-embed"
            :src="item.embedSrc"
            :title="item.title"
            loading="lazy"
            allow="autoplay; fullscreen; encrypted-media"
            allowfullscreen
            scrolling="no"
          ></iframe>
          <template v-else>
            <video
              :src="item.src"
              preload="metadata"
              playsinline
              controls
              @play="onPlay(item.id)"
              @pause="onPause(item.id)"
              @ended="onPause(item.id)"
            ></video>
            <button
              v-if="!playing[item.id]"
              class="case-play"
              type="button"
              :aria-label="`播放：${item.title}`"
              @click="startVideo"
            >
              <AppIcon name="video" :size="28" />
              <span>点击播放</span>
            </button>
          </template>
        </template>

        <img
          v-else-if="item.type === 'image'"
          :src="item.src"
          :alt="item.title"
          loading="lazy"
          @click="activeImage = item"
        />

        <button
          v-else
          class="case-web-preview"
          type="button"
          :aria-label="`查看案例：${item.title}`"
          @click="activeWebCase = item"
        >
          <AppIcon name="browser" :size="32" />
          <span>点击展示案例</span>
          <small>{{ item.category }} · {{ item.audience }}</small>
        </button>
      </div>

      <div class="case-info">
        <div class="case-tags">
          <span class="chip">{{ item.category }}</span>
          <span class="chip">适用 {{ item.audience }}</span>
        </div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
        <button
          v-if="item.scriptSrc"
          class="case-script-btn"
          type="button"
          @click="openScript(item)"
        >
          <AppIcon name="code" :size="16" />
          <span>查看课件脚本</span>
        </button>
      </div>
    </article>
  </div>

  <div v-if="activeWebCase" class="case-modal" @click.self="closeWebCase">
    <div class="case-modal__panel" role="dialog" aria-modal="true" :aria-label="activeWebCase.title">
      <div class="case-modal__head">
        <div>
          <strong>{{ activeWebCase.title }}</strong>
          <span>交互式案例预览</span>
        </div>
        <button type="button" class="case-modal__close" aria-label="关闭案例" @click="closeWebCase">×</button>
      </div>
      <iframe :src="activeWebCase.src" :title="activeWebCase.title" loading="lazy"></iframe>
    </div>
  </div>

  <div v-if="activeImage" class="case-modal" @click.self="closeImage">
    <div class="case-modal__panel case-image-panel" role="dialog" aria-modal="true" :aria-label="activeImage.title">
      <div class="case-modal__head">
        <div>
          <strong>{{ activeImage.title }}</strong>
          <span>{{ activeImage.category }}</span>
        </div>
        <button type="button" class="case-modal__close" aria-label="关闭图片预览" @click="closeImage">×</button>
      </div>
      <img :src="activeImage.src" :alt="activeImage.title" />
    </div>
  </div>

  <div v-if="activeScript" class="case-modal" @click.self="closeScript">
    <div class="case-modal__panel case-script-panel" role="dialog" aria-modal="true" :aria-label="`${activeScript.title}脚本`">
      <div class="case-modal__head">
        <div>
          <strong>{{ activeScript.title }}</strong>
          <span>课件脚本 · 8 个模块 / 44 步</span>
        </div>
        <button type="button" class="case-modal__close" aria-label="关闭脚本" @click="closeScript">×</button>
      </div>
      <div v-if="scriptLoading" class="case-script-state">脚本加载中…</div>
      <div v-else-if="scriptError" class="case-script-state">{{ scriptError }}</div>
      <pre v-else class="case-script-body">{{ scriptText }}</pre>
    </div>
  </div>
</template>
