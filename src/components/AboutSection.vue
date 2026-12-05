<script setup>
import SectionHeading from './SectionHeading.vue'
import CaseGallery from './CaseGallery.vue'
</script>

<template>
  <section id="about" class="section" style="padding-top: 0;">
    <div class="container">
      <SectionHeading no="04 / ABOUT" title="为每个品牌部署一台生成引擎" />

      <p v-reveal class="trust__lead reveal">
        OPC 相信：好创意不该被预算和排期卡住。
        我们用 <mark>AIGC 生成管线</mark> 把创意生产的成本降到十分之一、速度提到十倍，
        让中小企业也拥有一支「全年无休的创意部」。
      </p>

      <CaseGallery />
    </div>
  </section>
</template>
