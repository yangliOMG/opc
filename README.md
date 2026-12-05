# OPC 科技 · AIGC 生成引擎门户

 Vue 3 + Vite 单页门户首页，风格为 Dark Futurism（深空实验室）。

## 技术栈

- Vue 3（Composition API / `<script setup>`）
- Vite 6
- 原生 CSS（设计令牌、响应式布局、关键帧动效）

## 快速开始

```bash
npm install
npm run dev
```

浏览器打开 http://localhost:5173/

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 生产构建，产物输出到 `dist/` |
| `npm run preview` | 本地预览构建产物 |

## 目录结构

```
src/
├─ App.vue                        # 页面分区组合
├─ main.js                        # 应用入口
├─ components/                    # 页面组件（导航、Hero、案例展示、各内容分区、页脚）
├─ composables/
│  └─ useBackgroundMusic.js       # 背景音乐播放、开关与暂停控制
├─ data/site.js                   # 页面文案、案例与演示数据
├─ directives/reveal.js           # 滚动显现指令
└─ styles/main.css                # 全局样式与设计令牌

public/
├─ audio/BGM.mp3                  # 背景音乐
└─ case/                          # 产品案例资源（视频、图片、交互网页）
```

`public/` 下的资源在构建时原样复制到 `dist/` 根目录，可通过 `/audio/BGM.mp3`、`/case/xxx` 直接访问。

## 功能说明

- 玻璃质感顶部导航与移动端折叠菜单
- Hero 轨道核心动画、终端打字与生成状态演示
- 跑马灯、能力矩阵、产品线、生成流程、案例展示、CTA 与页脚
- 背景音乐：进入页面尝试自动播放；受浏览器策略拦截时在首次交互后播放；Header 提供开关；播放案例视频时自动暂停
- 产品案例：视频点击播放、交互式网页点击后在弹窗中预览、图片点击放大；每个案例均附类型、适用对象与说明
- 联系方式：电脑端点击复制号码/邮箱到剪贴板，移动端点击拨号或发送邮件
- 卡片鼠标光晕、滚动显现动画，并适配 `prefers-reduced-motion`

## 设计稿

原始静态设计稿保留在 `web-demo.html`，供对照参考。
