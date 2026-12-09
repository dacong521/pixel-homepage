# 像素主页 · pixel-homepage

8-bit 复古像素风的个人单页主页，纯原生 HTML/CSS/JS，单文件实现，无任何依赖与构建步骤。风格参考自「20 款个人交互主页」合集中的 05 号模板，交互与像素绘制为重新实现。

在线预览：https://dacong521.github.io/pixel-homepage/

## 特性

- 16×16 像素头像：CSS grid 逐格上色，非图片资源，任意缩放不模糊
- 眨眼彩蛋：每 3.8 秒自动眨一次，点头像或按 `K` 手动触发
- 像素爆炸：按钮抛出 34 个彩色方块，带重力和旋转，按 `B` 快捷触发
- 8-bit 音效：WebAudio 方波，首次交互后才创建 AudioContext
- CRT 质感：扫描线步进下移 + 缓慢扫过的亮带 + 像素格纹背景
- 顶部跑马灯：悬停暂停，两份文案错位复制保证无缝循环
- 全响应式，手机上头像自动缩到 144px

## 改成自己的

所有个人信息集中在 `index.html` 里 `CONFIG` 对象（搜索「只改这一块就够了」），改完刷新即可：

```js
const CONFIG = {
  name: "布点",
  title: "折腾派 · 数码与自建服务",
  motto: "人生苦短，及时行乐！",
  marquee: "♪ 欢迎来到布点的小站 ♪ ...",
  stats: "折腾派 · 自建服务 · 持续记录",
  skills: [
    { icon: "code",  name: "Linux" },
    { icon: "js",    name: "Docker" },
    { icon: "music", name: "Hexo" },
    { icon: "star",  name: "自建服务" }
  ],
  links: [
    { label: "GITHUB", href: "https://github.com/dacong521" },
    { label: "博客",   href: "https://blog.budian.top/" }
  ]
};
```

`skills[].icon` 可选 `code` / `js` / `music` / `star` 四种；新增图标在同文件 `ICONS` 里按 8×8 字符画补一条，`#` 为像素点，`ICON_COLOR` 里配颜色。

## 改头像

`FACE` 是 16 行 ×16 列的字符画，映射关系：

| 字符 | 含义 | 颜色 |
| --- | --- | --- |
| `.` | 透明 | — |
| `H` | 头发 | `#3b2b1f` |
| `S` | 皮肤 | `#f6c79f` |
| `E` | 眼白 | `#fdf8f2` |
| `P` | 瞳孔 | `#241f21` |
| `M` | 嘴 | `#e2574c` |
| `C` | 衣服 | `#4d96ff` |

改色只需动 `PALETTE`；改了眼睛所在行，记得同步 `EYE_ROWS`，否则眨眼会错位。

## 本地运行

直接用浏览器打开 `index.html` 即可，不需要起服务。

## 部署到 GitHub Pages

仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`、目录 `/ (root)`，保存后等一分钟即可用 `https://dacong521.github.io/pixel-homepage/` 访问。

## 声明

个人使用随意取用，无需署名。
