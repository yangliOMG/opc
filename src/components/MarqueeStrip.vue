<script setup>
import { marqueeItems } from '../data/site'
</script>

<template>
  <div class="marquee" aria-hidden="true">
    <div class="marquee__track">
      <div v-for="group in 4" :key="group" class="marquee__group">
        <template v-for="item in marqueeItems" :key="`${group}-${item}`">
          <span class="marquee__item">{{ item }}</span>
          <span class="marquee__star">✦</span>
        </template>
      </div>
    </div>
  </div>
</template>
