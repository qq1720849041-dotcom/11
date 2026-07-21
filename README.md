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
- Hero 分为天空、城市、街道、车辆故事焦点、空气层五级景深。
- 六个地区使用六套独立 WebP 场景，并提供可键盘操作的地区档案弹窗。
- 新闻墙采用真实场景图、时间码、扫描线和轻微失真反馈。
- 桌面端按需加载 CC0 GLB 车辆；移动端先显示静态海报，用户确认后才加载 WebGL。
- Trailer 使用真实 `<video>`，支持播放、暂停、进度、音量、全屏和 Esc 关闭。
- 所有弹窗均有焦点锁定，关闭后焦点会返回原按钮。

## 素材替换

所有可替换媒体统一登记在 `src/config/media.ts`。

```text
src/assets/images/districts   六个地区主视觉与小屏版本
src/assets/images/vehicles    车辆静态 fallback
src/assets/images             Hero 与角色图
src/assets/models             GLB/GLTF 模型与授权说明
src/assets/audio              可选环境音文件
src/assets/textures           可选 3D 纹理
public/videos                 Trailer 视频
public/og-image.webp          社交分享封面
```

替换素材时请保持文件名，或同步更新 `src/config/media.ts`。正式 Trailer 的替换位置是：

```text
public/videos/concept-trailer.mp4
```

当前视频是短时、可替换的 CC0 功能占位文件；页面已有正式控制器与 poster。

## 3D 模型授权

车库使用 Khronos glTF Sample Assets 的 `Toy Car` 作为 PBR 基础模型，采用 CC0 授权。详情见 `src/assets/models/TOY-CAR-LICENSE.md`。项目不包含 Rockstar 官方车辆模型、Logo 或角色素材。

## GitHub Pages

`.github/workflows/deploy-pages.yml` 会在 `main` 分支推送后自动：

1. 安装依赖；
2. 执行 lint、TypeScript 与生产构建；
3. 按仓库名设置 Vite base path；
4. 上传并部署 `dist/client` 到 GitHub Pages。

仓库的 **Settings → Pages → Build and deployment → Source** 需要设置为 **GitHub Actions**。
