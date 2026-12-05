<script setup>
import { footerLinks } from '../data/site'
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <div class="footer__wordmark grad-text">OPC</div>
          <p>AIGC 生成引擎 · 图文 / 音频 / 视频 / 代码四条管线，把想象力编译成作品。</p>
        </div>

        <div v-for="column in footerLinks" :key="column.title">
          <h4>{{ column.title }}</h4>
          <ul class="footer__links">
            <li v-for="link in column.links" :key="link.label">
              <a>{{ link.label }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© 2026 OPC 科技 · AIGC Engine</span>
        <!-- <span>沪ICP备00000000号 · 设计稿演示（客户与数据为示意）</span> -->
      </div>
    </div>
  </footer>
</template>
