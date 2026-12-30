# Bilibili 桌面端首页体验重设计

> 课程设计项目：以 Bilibili 桌面端首页为对象，探索内容发现效率、信息层级与跨设备浏览体验的优化。

[Pages 首页](https://canyeeeeeeee-rgb.github.io/bilibili-desktop-redesign/) · [播放页](https://canyeeeeeeee-rgb.github.io/bilibili-desktop-redesign/video.html?id=5) · [个人空间](https://canyeeeeeeee-rgb.github.io/bilibili-desktop-redesign/profile.html) · [测试记录](Agent-Test-Review-Report.md)

## 项目简介

本项目重新规划 Bilibili 桌面端首页的信息结构与视觉呈现，并补充搜索结果、视频播放、个人主页等关键页面。设计在保留平台核心观看与内容浏览体验的基础上，尝试让内容入口更清晰、页面层级更明确，并延伸至平板与手机尺寸。

本项目为课程概念设计，**非 Bilibili 官方产品**。

## 项目目标

- 优化首页导航、分类与推荐内容的信息层级。
- 改善用户浏览、搜索与进入视频内容的操作路径。
- 建立统一的视觉规范与页面组件。
- 补充搜索结果、视频播放与个人主页等关键场景。
- 探索桌面、平板与手机的响应式布局。

## 设计交付

| 页面 / 项目 | 说明 | 当前状态 |
|---|---|---|
| Project Brief | 项目背景、问题与目标 | 已建立 |
| Persona & CMJ | 目标用户与使用旅程 | 已建立 |
| Sitemap & User Flow | 网站结构与主要使用流程 | 已建立 |
| Wireframe | 首页线框布局 | 已建立 |
| Design System | 视觉规范与设计基础 | 已建立 |
| Desktop Home | 桌面端首页 | 已建立 |
| Search Results | 搜索结果页 | 已建立 |
| Video Player | 视频播放页 | 已建立 |
| Personal Space | 个人主页 / 创作者主页 | 已建立 |
| Tablet | 768 px 平板布局 | 初版已建立，待完整验收 |
| Mobile | 390 px 手机布局 | 初版已建立，待完整验收 |
| Prototype | 页面间主要跳转 | 已建立部分交互，仍需测试 |

## Figma 设计文件

[打开 Figma 设计文件](https://www.figma.com/design/kR4KEoG2vIPGA0xzCdgJiE/Bilibili-%E6%A1%8C%E9%9D%A2%E7%AB%AF%E9%A6%96%E9%A1%B5%E4%BD%93%E9%AA%8C%E9%87%8D%E8%AE%BE%E8%AE%A1?node-id=0-1)

## 主要原型流程

目前已建立的主要页面跳转包括：

- 首页搜索入口 → 搜索结果页
- 首页推荐视频 → 视频播放页
- 首页头像 → 个人主页
- 搜索结果视频 → 视频播放页
- 播放页 / 个人主页 Logo → 首页
- 个人主页视频 → 视频播放页

说明：上述为 Figma 原型连线，不代表已完成真实网站功能开发。

## 响应式设计

- 平板画板：768 × 1700 px，采用双列内容布局。
- 手机画板：390 × 2620 px，采用单列内容布局。


## 运行与技术架构

下载仓库并解压，保留同级文件，双击 index.html 即可浏览。建议用 VS Code 的 Live Server 打开首页，在同一站点下测试本地存储和分享。项目使用 HTML、CSS Grid、Flexbox 和原生 JavaScript，无需构建或安装依赖。

| 文件 | 维护内容 |
| --- | --- |
| index.html | 导航、搜索表单、精选区、分类和推荐列表 |
| video.html | 16∶9 预览区、标题、互动栏、简介和侧栏 |
| profile.html | 横幅、头像、关注按钮、统计和投稿 |
| common.css | 在各页内嵌样式后加载，统一页头、卡片、焦点和断点 |
| videos.js | 八条样例数据、卡片生成、页面事件、本地状态 |
| desk.png、world.png、food.png、city.png | Figma 原稿导出的四张本地封面，按主题复用 |
| Agent-Test-Review-Report.md | 浏览器实测、线上检查与未测项目 |

## 交互与演示边界

- 首页按标题和频道实时匹配，回车或搜索按钮定位到结果。分类保留关键词，顶部频道会清空关键词。无结果时显示提示，少于两条时禁用“换一换”。换一换只调整本地顺序。
- 搜索结果显示在首页，Figma 中的独立结果画板没有单独路由。导航只展示有数据的频道。精选、推荐、投稿均打开 video.html?id=编号，缺失或无效编号显示第一条。
- 关注、点赞和收藏可再次点击取消。状态写入当前浏览器 localStorage，禁用存储时仅在当页生效。分享尝试复制当前网址，失败时显示可手动复制的链接。
- 播放区仅展示封面，没有视频源。创作者、统计和播放量为示例数据。没有账号登录、后台同步、真实推荐算法或社交平台分享。

## Handoff 开发交接

桌面内容最大宽度 1280px，首页四列、投稿三列。900px 及以下改双列，收起顶部频道和今日精选，保留分类。800px 及以下相关推荐移到播放区下方。650px 及以下缩小个人资料区。560px 及以下卡片改为单列，搜索独占第二行，个人空间留在第一行。重点复查 768px 和 390px。

1. 新增视频时在 videos.js 的 videos 数组追加唯一数字 id、category、title、views、cover。cover 写同目录 PNG 文件名，不含扩展名。保持现有顺序，精选和投稿通过 id 减一取数组下标。
2. 新增频道时同步修改首页导航和分类按钮。优先在 common.css 调整共享组件，在各页 style 内维护独有布局。
3. 提交前按测试报告复查搜索、返回、关注和窄屏布局。发布到 [原仓库](https://github.com/canyeeeeeeee-rgb/bilibili-desktop-redesign) 的 main 根目录，保留相对路径。在 Settings → Pages 选择 Deploy from a branch、main、/(root)，到 Actions 查看 pages build and deployment。
4. 后续可接入已授权的视频源，补充真机、键盘与读屏测试，完成 Pitch 录影。

本项目仅用于课程学习与体验设计展示。Bilibili 名称及相关品牌资产归其权利人所有。
