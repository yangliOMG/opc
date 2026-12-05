<script setup>
import AppIcon from './AppIcon.vue'
import SectionHeading from './SectionHeading.vue'
import { products } from '../data/site'
</script>

<template>
  <section id="products" class="section" style="padding-top: 0;">
    <div class="container">
      <SectionHeading
        no="02 / PRODUCTS"
        title="五条产品线，按需下单"
        note="明码标价，标准交付。像执行指令一样采购创意，不必再为排期发愁。"
      />

      <div class="products">
        <article
          v-for="product in products"
          :key="product.title"
          v-reveal
          class="product reveal"
          :class="{ 'product--wide': product.wide }"
        >
          <div class="product__top">
            <div class="product__icon" aria-hidden="true">
              <AppIcon :name="product.icon" :size="20" />
            </div>
            <div class="product__price">
              <b>{{ product.price }}</b>
              <span>{{ product.priceNote }}</span>
            </div>
          </div>
          <h3>{{ product.title }}</h3>
          <p>{{ product.desc }}</p>
          <ul class="product__list">
            <li v-for="item in product.list" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
