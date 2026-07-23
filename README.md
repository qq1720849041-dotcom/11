# VICE AFTER DARK

一个原创、非官方的开放世界犯罪游戏粉丝概念网站。项目以电影预告片的镜头语言呈现虚构的热带海滨城市，并完整保留开场、Hero、城市、角色档案、新闻墙、互动式车库、世界数据、Trailer 与 Footer。

> This is an unofficial fan-made concept project and is not affiliated with Rockstar Games or Take-Two Interactive.

## 本地运行

建议使用 Node.js 20 或更高版本。

```bash
npm install
npm run dev
```

生产检查与预览：

```bash
npm run check
npm run preview
```

## 技术栈

- Vite + React + TypeScript
- GSAP + ScrollTrigger
- React Three Fiber + Three.js + Drei
- Framer Motion
- Lucide Icons
- 原生 CSS 响应式设计

## 核心实现

- 7～9 秒、六镜头电影开场，支持跳过、`sessionStorage` 单次播放与 `prefers-reduced-motion`。
- Hero 采用天空、城市、街道、人物与车辆、烟雾颗粒五层景深。
- 六个地区使用六套独立 WebP 场景，并提供可键盘操作的地区档案弹窗。
- 新闻墙使用独立新闻素材；SOCIAL 卡片为真实 9:16 循环短视频，按视口与悬停状态播放。
- 默认展示高质量静态车辆海报，用户主动进入后才加载 CC0 GLB 互动模式；WebGL 或模型失败时自动回退。
- 35 秒、1080p 原创概念预告片使用原生 `<video>`，支持播放、暂停、进度、音量、全屏与 Esc 关闭。
- 环境音默认静音；预告片播放时环境音自动渐弱暂停，关闭后仅在用户此前启用时恢复。
- 弹窗具有焦点锁定，关闭后焦点返回原触发按钮。

## 素材目录

所有运行时媒体路径集中在 `src/config/media.ts` 管理。

```text
src/assets/images/districts      六个地区场景
src/assets/images/hero           Hero 分层素材
src/assets/images/news           新闻海报与移动端版本
src/assets/images/vehicles       静态车辆主视觉
src/assets/models                GLB 模型与许可说明
src/assets/textures              3D 纹理
public/audio                     环境音
public/videos                    Trailer 与新闻短视频
production/vice-trailer          Trailer 可编辑制作工程
production/news-social-loop      SOCIAL 视频可编辑制作工程
```

关键可替换文件：

- `public/videos/concept-trailer.mp4`：35 秒 16:9 预告片。
- `public/videos/news/social-video.mp4`：4 秒 9:16 静音 SOCIAL 循环视频。
- `public/audio/vice-ambience.mp3`：环境音。
- `src/assets/models/toy-car.glb`：按需加载的互动式车辆模型。
- `src/assets/models/MODEL-LICENSE.md`：车辆模型来源、许可与保留说明。

替换媒体时保持路径不变即可；若更换路径，请同步修改 `src/config/media.ts`。

## 部署

仓库包含 `.github/workflows/deploy-pages.yml`。推送到 `main` 后，GitHub Actions 会执行类型检查与 Vite 构建，并自动发布 GitHub Pages。

线上地址：<https://qq1720849041-dotcom.github.io/11/>
