# leoxool.github.io

个人主页与实验作品集。这个仓库同时托管两个独立的小作品，并作为 GitHub Pages 的发布源。

线上地址：<https://leoxool.github.io>

## 仓库里有什么

### 1. PixelStick 光棒作品（p5.js）

一个把「一张图片」变成「一根会流动的像素光棒」的生成艺术作品。

- `run.js` —— 主逻辑：读取用户上传的图片、逐像素提取颜色数据（`imgData`）、计算 LED 屏的行列换算、维护一个横向扫描器 `scanerX` 在画面上推进
- `LED.js` —— `LED` 类：一颗灯珠的位置、尺寸、开关状态与颜色，`display()` / `displayColor(r, g, b, a)`
- `PixelStick.js` —— `PixelStick` 类：管理整列灯珠（默认 120 颗）的布局、方向（水平/垂直）、从像素数据中按帧取色并逐颗上色
- `libraries/p5.min.js` —— p5.js 库文件
- `sketch.properties` —— Processing 风格的 sketch 配置

运行机制：上传图片 → 逐像素取色 → 映射到 120 颗灯珠 → 扫描器逐列扫过 → 形成光棒上流动的画面。

### 2. AR.js 增强现实示例

根目录的 `index.html` 是一个 A-Frame + AR.js 的入门示例：调用摄像头作为 AR 画面源，用 Hiro 标记触发一段 3D 文字。

```html
<a-scene vr-mode-ui="enabled: false" embedded arjs="sourceType: webcam; debugUIEnabled: false">
  <a-marker preset="hiro">
    <a-text value="Hello AR World!" position="0 1.5 0" color="#FF00FF" align="center"></a-text>
  </a-marker>
  <a-entity camera></a-entity>
</a-scene>
```

> **当前 Pages 站点呈现的是根目录的 `index.html`，也就是这个 AR.js 示例。** 上方的 PixelStick 光棒作品代码在本仓库中完整保留，但尚未被 `index.html` 引用，因此没有出现在站点首页。若希望光棒作品成为主页，需要把 PixelStick 的 HTML 结构接入 `index.html`（相关实现见 [pixelStick](https://github.com/leoxool/pixelStick) 仓库，其 `index.html` 是光棒版本）。

## 图片素材

| 文件 | 用途 |
|---|---|
| `me.jpg` | 个人图片素材 |
| `qw.jpg` | 作品素材 |
| `vermeer.jpeg` | 维米尔作品参考图 |

## 运行方式

两个作品都是纯静态页面，无需构建：

```bash
# 方式一：任意静态服务器
python3 -m http.server 8000
# 然后打开 http://localhost:8000

# 方式二：直接用浏览器打开 index.html
open index.html
```

光棒作品需要浏览器允许选择本地图片文件（`index.html` 中的隐藏上传按钮）。

## 目录结构

```
.
├── index.html            # AR.js 增强现实示例（当前站点首页）
├── LED.js                # 灯珠类
├── PixelStick.js         # 光棒类
├── run.js                # PixelStick 主逻辑
├── sketch.properties     # sketch 配置
├── libraries/
│   └── p5.min.js         # p5.js
├── me.jpg
├── qw.jpg
└── vermeer.jpeg
```

## 许可

MIT License，见 [LICENSE](./LICENSE)。
