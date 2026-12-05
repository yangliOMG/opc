<script setup>
import AppIcon from './AppIcon.vue'
import TerminalDemo from './TerminalDemo.vue'
import { heroStats } from '../data/site'
</script>

<template>
  <section class="hero">
    <div class="container hero__grid">
      <div>
        <p class="eyebrow">OPC 科技 · AIGC 生成引擎</p>
        <h1>创意的未来，<br>正在被<span class="grad-text">生成</span>。</h1>
        <p class="hero__desc">
          图文、音频、视频、代码 —— 四条生成管线并行运转。
          从一张宣传海报到一整套系统，OPC 把想象力编译成作品。
        </p>

        <div class="hero__actions">
          <a class="btn btn--primary" href="#products">浏览产品服务</a>
          <a class="btn btn--ghost" href="#workflow">查看生成流程</a>
        </div>

        <div class="hero__stats">
          <div v-for="stat in heroStats" :key="stat.label" class="stat">
            <div class="stat__no">{{ stat.value }}<i>{{ stat.unit }}</i></div>
            <div class="stat__label">{{ stat.label }}</div>
          </div>
        </div>
      </div>

      <div style="height: 665px;">
        <div
          class="core-stage"
          role="img"
          aria-label="OPC 生成引擎核心：图文、音频、视频、代码四大能力围绕核心运转"
        >
          <svg class="shape shape--tri" width="70" height="70" viewBox="0 0 70 70" fill="none" aria-hidden="true">
            <path d="M35 6 64 56H6z" stroke="#4DE8FF" stroke-width="1.2" />
            <path d="M35 22 49 48H21z" stroke="#8B5CFF" stroke-width="1" />
          </svg>
          <svg class="shape shape--hex" width="80" height="88" viewBox="0 0 80 88" fill="none" aria-hidden="true">
            <path d="M40 2 76 22v44L40 86 4 66V22z" stroke="#8B5CFF" stroke-width="1.2" />
            <path d="M40 16 63 29v26L40 68 17 55V29z" stroke="#4DE8FF" stroke-width="1" />
          </svg>

          <div class="orbit orbit--outer" aria-hidden="true"></div>
          <div class="orbit orbit--mid" aria-hidden="true"></div>
          <div class="orbit orbit--inner" aria-hidden="true"></div>

          <div class="orbit-node orbit-node--outer" style="--ad: 0s" aria-hidden="true">
            <span class="orbit-node__chip"><AppIcon name="image" :size="14" />图文</span>
          </div>
          <div class="orbit-node orbit-node--outer" style="--ad: -23s" aria-hidden="true">
            <span class="orbit-node__chip"><AppIcon name="audio" :size="14" />音频</span>
          </div>
          <div class="orbit-node orbit-node--mid" style="--ad: -7.5s" aria-hidden="true">
            <span class="orbit-node__chip"><AppIcon name="video" :size="14" />视频</span>
          </div>
          <div class="orbit-node orbit-node--mid" style="--ad: -22.5s" aria-hidden="true">
            <span class="orbit-node__chip"><AppIcon name="code" :size="14" />代码</span>
          </div>

          <div class="core" aria-hidden="true"><span class="core__word">OPC</span></div>
        </div>

        <TerminalDemo />
      </div>
    </div>
  </section>
</template>
