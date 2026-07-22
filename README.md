# VICE AFTER DARK

一个原创、非官方的开放世界犯罪游戏粉丝概念网站。项目以电影预告片的镜头语言呈现一座虚构的热带海滨城市，保留开场、Hero、城市、角色档案、新闻墙、PBR 车库、世界数据、Trailer 和 Footer 九个完整章节。

> This is an unofficial fan-made concept project and is not affiliated with Rockstar Games or Take-Two Interactive.

## 本地运行

需要 Node.js 20 或更高版本。

```bash
npm install
npm run dev
```

生产检查：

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

- 7–9 秒、六镜头电影开场；支持跳过、`sessionStorage` 单次播放和 `prefers-reduced-motion`。
- Hero 分为天空、城市、街道、双主角与逃逸车辆、空气层五级景深。
- 六个地区使用六套独立 WebP 场景，并提供可键盘操作的地区档案弹窗。
- 新闻墙使用五套独立 WebP 素材，分别对应追车直播、手机视频、BOLO、港口 CCTV 和电台调度；每条都能打开案件档案。
- 桌面端与移动端都先显示高清静态车辆海报，只有用户点击后才加载 CC0 GLB；WebGL 或模型失败时自动回退。
- Trailer 是一支 35 秒、1080p 的原创概念短片，使用真实 `<video>`，支持播放、暂停、进度、音量、全屏和 Esc 关闭。
- 环境音为原创 48 秒循环 MP3，默认静音，手动开启后渐入，切到后台自动暂停。
- 所有弹窗均有焦点锁定，关闭后焦点会返回原按钮。

## 素材替换

所有可替换媒体统一登记在 `src/config/media.ts`。

```text
src/assets/images/districts   六个地区主视觉与小屏版本
src/assets/images/hero        Hero 双主角前景及小屏版本
src/assets/images/news        五套新闻素材及小屏版本
src/assets/images/vehicles    车辆静态 fallback
src/assets/images             角色图与共享主视觉
src/assets/models             GLB/GLTF 模型与授权说明
public/audio                  环境音 MP3
src/assets/textures           可选 3D 纹理
public/videos                 Trailer 视频
public/og-image.webp          社交分享封面
```

替换素材时请保持文件名，或同步更新 `src/config/media.ts`。正式 Trailer 的替换位置是：

```text
public/videos/concept-trailer.mp4
```

当前文件是项目内制作的 35 秒正式概念短片（1920×1080 / H.264 / AAC）。其 HyperFrames 源文件、设计规范、镜头时间线和原创配乐位于 `production/vice-trailer`，便于后续重渲染。

## 3D 模型授权

车库使用 Khronos glTF Sample Assets 的 `Toy Car` 作为 PBR 基础模型，采用 CC0 授权。详情见 `src/assets/models/TOY-CAR-LICENSE.md`。项目不包含 Rockstar 官方车辆模型、Logo 或角色素材。

## GitHub Pages

`.github/workflows/deploy-pages.yml` 会在 `main` 分支推送后自动：

1. 安装依赖；
2. 执行 lint、TypeScript 与生产构建；
3. 按仓库名设置 Vite base path；
4. 上传并部署 `dist/client` 到 GitHub Pages。

仓库的 **Settings → Pages → Build and deployment → Source** 需要设置为 **GitHub Actions**。
