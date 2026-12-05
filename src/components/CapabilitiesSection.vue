<script setup>
import AppIcon from './AppIcon.vue'
import SectionHeading from './SectionHeading.vue'
import { capabilities } from '../data/site'

function trackPointer(event) {
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  card.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
</script>

<template>
  <section id="capabilities" class="section">
    <div class="container">
      <SectionHeading
        no="01 / PIPELINES"
        title="四条生成管线"
        note="一条需求进来，四条管线并行开工 —— 这是 OPC 与传统创意公司最大的不同。"
      />

      <div class="caps">
        <article
          v-for="cap in capabilities"
          :key="cap.no"
          v-reveal
          class="cap reveal"
          @pointermove="trackPointer"
        >
          <span class="cap__no">{{ cap.no }}</span>
          <div class="cap__icon" aria-hidden="true">
            <AppIcon :name="cap.icon" :size="24" />
          </div>
          <h3>{{ cap.title }}</h3>
          <p>{{ cap.desc }}</p>
          <div class="cap__tags">
            <span v-for="tag in cap.tags" :key="tag" class="chip">{{ tag }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
