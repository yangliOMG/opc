<script setup>
defineProps({
  no: { type: String, required: true },
  title: { type: String, required: true },
  note: { type: String, default: '' }
})
</script>

<template>
  <div v-reveal class="sec-head reveal">
    <span class="sec-head__no">{{ no }}</span>
    <h2 class="sec-head__title">{{ title }}</h2>
    <p v-if="note" class="sec-head__note">{{ note }}</p>
  </div>
</template>
