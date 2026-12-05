<script setup>
import { ref } from 'vue'
import { contact } from '../data/site'

const copied = ref('')
let resetTimer = null

function isMobile() {
  return window.matchMedia('(pointer: coarse)').matches
    || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
}

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  textarea.remove()
}

function handleContactClick(value, key, event) {
  if (isMobile()) return

  event.preventDefault()
  copyText(value).then(() => {
    copied.value = key
    clearTimeout(resetTimer)
    resetTimer = setTimeout(() => {
      if (copied.value === key) copied.value = ''
    }, 1800)
  }).catch(() => {
    copied.value = ''
  })
}
</script>

<template>
  <section id="contact" class="cta section" style="padding-bottom: var(--section-gap);">
    <div class="container">
      <div v-reveal class="cta__panel reveal">
        <h2>让想象力，<br>即刻开始编译。</h2>
        <div>
          <div class="cta__actions">
            <a class="btn btn--dark" :href="`mailto:${contact.email}`">预约免费方案</a>
            <a
              class="btn btn--dark btn--outline-dark"
              :href="`tel:${contact.phone}`"
              @click="handleContactClick(contact.phone, 'phone', $event)"
            >
              <div>{{ copied === 'phone' ? '号码已复制' : `号码：${contact.phone}` }}</div>
            </a>
            <a
              class="btn btn--dark btn--outline-dark"
              :href="`mailto:${contact.email}`"
              @click="handleContactClick(contact.email, 'email', $event)"
            >
              <div>{{ copied === 'email' ? '邮箱已复制' : `邮箱：${contact.email}` }}</div>
            </a>
          </div>
          <p class="cta__contact">
            <!-- <span>{{ contact.hours }}</span> -->
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
