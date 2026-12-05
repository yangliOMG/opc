<script setup>
import SectionHeading from './SectionHeading.vue'
import { workflow } from '../data/site'
</script>

<template>
  <section id="workflow" class="section" style="padding-top: 0;">
    <div class="container">
      <SectionHeading
        no="03 / WORKFLOW"
        title="四步交付，全程透明"
        note="AI 提速，人类把关。你随时知道项目编译到了哪一步。"
      />

      <div class="flow">
        <div v-for="step in workflow" :key="step.no" v-reveal class="step reveal">
          <div class="step__no grad-text">{{ step.no }}</div>
          <h3>{{ step.title }} <small>{{ step.tag }}</small></h3>
          <p>{{ step.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
