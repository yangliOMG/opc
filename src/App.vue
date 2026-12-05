<script setup>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import MarqueeStrip from './components/MarqueeStrip.vue'
import CapabilitiesSection from './components/CapabilitiesSection.vue'
import ProductsSection from './components/ProductsSection.vue'
import WorkflowSection from './components/WorkflowSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactCta from './components/ContactCta.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useBackgroundMusic } from './composables/useBackgroundMusic'

useBackgroundMusic()
</script>

<template>
  <a class="skip-link" href="#main">跳到主要内容</a>

  <SiteHeader />

  <main id="main">
    <HeroSection />
    <MarqueeStrip />
    <CapabilitiesSection />
    <ProductsSection />
    <WorkflowSection />
    <AboutSection />
    <ContactCta />
  </main>

  <SiteFooter />
</template>
