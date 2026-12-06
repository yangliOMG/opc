export const navLinks = [
  { label: '能力矩阵', href: '#capabilities' },
  { label: '产品服务', href: '#products' },
  { label: '生成流程', href: '#workflow' },
  { label: '关于我们', href: '#about' }
]

export const marqueeItems = [
  '宣传海报', '广告歌', '广告视频', '网站定制',
  '系统开发', '品牌图文', 'AI 编码'
]

export const heroStats = [
  { value: '4', unit: '条', label: '生成管线' },
  { value: '5', unit: '大', label: '核心产品线' },
  { value: '48', unit: 'h', label: '平均交付周期' },
  { value: '1200', unit: '+', label: '服务品牌' }
]

export const capabilities = [
  {
    no: 'P-01',
    icon: 'image',
    title: '图文生成',
    desc: '品牌海报、营销长图文、社媒素材，多风格多尺寸批量产出，保持品牌视觉一致性。',
    tags: ['海报', 'Banner', '推文配图']
  },
  {
    no: 'P-02',
    icon: 'audio',
    title: '音频创作',
    desc: '广告歌、品牌配音、音效设计，AI 作曲出 Demo，专业音乐人精修成片。',
    tags: ['广告歌', '配音', '音效']
  },
  {
    no: 'P-03',
    icon: 'video',
    title: '视频制作',
    desc: '广告视频、产品演示、信息流短片，从脚本、分镜到成片渲染一条龙完成。',
    tags: ['TVC', '短视频', '产品演示']
  },
  {
    no: 'P-04',
    icon: 'code',
    title: '智能编码',
    desc: '官网、营销系统、小程序，AI 生成代码 + 资深工程师验收，快而稳。',
    tags: ['网站', '系统', '小程序']
  }
]

export const products = [
  {
    icon: 'poster',
    price: '¥499 起',
    priceNote: '每套 / 48H 交付',
    title: '宣传海报',
    desc: '活动、产品、节日营销海报，一次需求三版提案，选中再精修到满意。',
    list: ['3 版风格提案', '主流尺寸全套源文件', '可商用字体与素材授权'],
    wide: false
  },
  {
    icon: 'music',
    price: '¥2,999 起',
    priceNote: '每首 / 5 天交付',
    title: '广告歌',
    desc: '品牌主题曲、广告配乐、魔性 jingle，AI 作曲先行。',
    list: ['AI Demo × 3 首选曲', '演唱 / 纯音乐版本', '版权完全归属甲方'],
    wide: false
  },
  {
    icon: 'film',
    price: '¥5,999 起',
    priceNote: '每支 / 7 天交付',
    title: '广告视频',
    desc: '15/30/60 秒规格成片，脚本、分镜、配音、渲染全流程包办。',
    list: ['脚本 + 分镜脚本确认', 'AI 混剪 / 实拍合成两种工艺', '横竖屏双版本输出'],
    wide: false
  },
  {
    icon: 'browser',
    price: '¥19,999 起',
    priceNote: '每站 / 3 周上线',
    title: '网站定制',
    desc: '企业官网、活动落地页、H5 —— 设计到上线一站完成，SEO 友好，速度拉满。',
    list: ['响应式设计（桌面 / 移动 / 平板）', 'SEO 结构与性能优化', '1 年免费维护与迭代'],
    wide: true
  },
  {
    icon: 'system',
    price: '方案计价',
    priceNote: '需求评估后报价',
    title: '系统开发',
    desc: '营销系统、管理后台、小程序 —— AI 加速开发，工程规范不打折，支持私有化部署。',
    list: ['免费需求评估与原型', '私有化 / 云端灵活部署', '全生命周期技术支持'],
    wide: true
  }
]

export const workflow = [
  {
    no: '01',
    title: '简报',
    tag: 'Brief · 10 min',
    desc: '说清目标、风格与预算，产品顾问帮你把需求翻译成生成指令。'
  },
  {
    no: '02',
    title: '生成',
    tag: 'Generate · 24h',
    desc: 'AI 多方案并行产出初稿，提案直达你的邮箱，附修改建议入口。'
  },
  {
    no: '03',
    title: '精修',
    tag: 'Refine',
    desc: '创意总监与工程师人工把关，两轮免费修改，细节打磨到位。'
  },
  {
    no: '04',
    title: '交付',
    tag: 'Deliver · 48h 起',
    desc: '源文件、版权文件、部署上线，一次打包交付，附使用说明。'
  }
]

export const clients = [
  { name: '云顶咖啡', tag: 'COFFEE' },
  { name: '长风出行', tag: 'MOBILITY' },
  { name: '白鹭书店', tag: 'BOOKS' },
  { name: 'NovaFit', tag: 'FITNESS' },
  { name: '青野农场', tag: 'FARM' },
  { name: 'PixelMart', tag: 'RETAIL' }
]

export const cases = [
  {
    id: 'solar',
    type: 'video',
    title: '太阳直射与南北回归线',
    category: '知识科普视频',
    audience: '知识科普博主 教师',
    desc: '以动画演示太阳直射点在南北回归线之间的周年移动，讲清回归线的形成与四季变化，适合科普博主制作地理知识内容。',
    src: 'https://www.bilibili.com/zh-Hans/video/BV1KLCNzSE78/?vd_source=2849c226f3fc1e8b3ab9a44dcf3d797e',
    embedSrc: 'https://player.bilibili.com/player.html?bvid=BV1KLCNzSE78&page=1&high_quality=1&autoplay=0'
  },
  {
    id: 'fraction',
    type: 'web',
    title: '分数除法互动课件',
    category: '交互式教学网页',
    audience: '教师',
    desc: '面向六年级数学的分数除法交互网页，通过可操作的图示拆解算理，教师可用于课堂演示，也适合学生课后自主练习。',
    src: `${import.meta.env.BASE_URL}case/fraction-division-offline.html`,
    scriptSrc: `${import.meta.env.BASE_URL}case/fraction-division-script.md`
  },
  {
    id: 'ring-poster',
    type: 'image',
    title: '银璃 · 情侣对戒海报',
    category: '宣传海报',
    audience: '广告商户',
    desc: '围绕情侣对戒打造的情感化视觉海报，突出材质质感与佩戴氛围，适用于门店陈列、社媒推广与活动主视觉。',
    src: `${import.meta.env.BASE_URL}case/ring-poster.png`
  },
  {
    id: 'ring-ad',
    type: 'video',
    title: '银璃 · 情侣对戒广告片',
    category: '广告视频',
    audience: '广告商户',
    desc: '情侣对戒品牌广告视频，呈现产品细节与佩戴场景，可用于线上投放、门店循环播放及社交媒体传播。',
    src: 'https://www.bilibili.com/zh-Hans/video/BV1NnCNzjEAw/?vd_source=2849c226f3fc1e8b3ab9a44dcf3d797e',
    embedSrc: 'https://player.bilibili.com/player.html?bvid=BV1NnCNzjEAw&page=1&high_quality=1&autoplay=0'
  }
]

export const contact = {
  email: '562792542@qq.com',
  phone: '17781686956',
  hours: '周一至周五 9:00 – 18:00'
}


export const footerLinks = [
  {
    title: '产品服务',
    links: [
      { label: '宣传海报', href: '#products' },
      { label: '广告歌', href: '#products' },
      { label: '广告视频', href: '#products' },
      { label: '网站定制', href: '#products' },
      { label: '系统开发', href: '#products' }
    ]
  },
  {
    title: '公司',
    links: [
      { label: '关于我们', href: '#about' },
      { label: '生成流程', href: '#workflow' },
      { label: '技术能力', href: '#capabilities' },
      { label: '加入我们', href: '#' }
    ]
  },
  {
    title: '联系',
    links: [
      { label: '562792542@qq.com', href: '#' },
      { label: '17781686956', href: '#' },
      { label: '', href: '#' }
    ]
  }
]
export const terminalScenes = [
  {
    prompt: '生成海报 --品牌 "云顶咖啡" --风格 温暖 --数量 3',
    states: [
      { name: '海报 A · 复古插画风', done: true },
      { name: '海报 B · 极简大字风', done: true },
      { name: '海报 C · 实拍合成风', done: false }
    ]
  },
  {
    prompt: '生成广告歌 --时长 15秒 --情绪 欢快 --记忆点 "醒着，追梦"',
    states: [
      { name: 'Demo 1 · City Pop', done: true },
      { name: 'Demo 2 · 清新民谣', done: true },
      { name: 'Demo 3 · 电子律动', done: false }
    ]
  },
  {
    prompt: '生成广告视频 --文案 产品说明 --比例 9:16 --前三秒 强钩子',
    states: [
      { name: '分镜脚本 v1', done: true },
      { name: 'AI 混剪成片 · 竖版', done: true },
      { name: '配音音轨 · 双语', done: false }
    ]
  },
  {
    prompt: '生成落地页 --技术栈 Vue --表单 收集 --今晚 部署',
    states: [
      { name: '页面框架 · 12 组件', done: true },
      { name: '表单 + 校验逻辑', done: true },
      { name: '构建部署 · CDN', done: false }
    ]
  }
]
