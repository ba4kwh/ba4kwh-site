# BA4KWH · 王景堃的业余无线电日志

呼号 **BA4KWH** 的个人主页，站点域名为 **[ba4kwh.co](https://ba4kwh.co)**。内容围绕山东济宁、VHF/UHF、SSTV、QSL 卡片与 ARISS 空间通信展开。

纯 HTML / CSS / JavaScript，无构建步骤、无外部字体、无第三方脚本与追踪请求，下载后即可部署。

![BA4KWH 首页预览](preview.jpg)

## 本地预览

```bash
cd ba4kwh-site
python -m http.server 8000
```

打开 <http://127.0.0.1:8000>。使用本地服务器可以确保复制呼号、灯箱等浏览器能力正常工作。

调试主题时可以在地址后加 `?theme=light` 或 `?theme=dark`，强制预览对应主题。

## 页面结构

- **Hero** — BA4KWH 呼号、70cm 接收面板、QTH / GRID / CQ / ITU 信息与 ARISS 奖状入口
- **Operator** — 王景堃的操作员简介、信息卡与 VHF/UHF / SSTV / Space 三个兴趣方向
- **Station** — 台站照片与设备清单：QYT KT-8900D、Kenwood TM-471A、宝锋 UV-5R、Lite-On 电源
- **Logbook** — `log/` 下的通联日志：20 条 FM 通联的表格与手写原页，含灯箱
- **From Space** — ARISS SSTV Series 35 与 No. 351354 奖状的完整记录
- **QSL Gallery** — 两张 QSL 卡片 / 设计稿，支持点击查看大图
- **QSL & Contact** — QRZ 链接、邮箱、复制呼号、QSL 寄送方式与本地时间
- **Journal** — `blog/` 下的电波日志：归档页、文章页与 RSS 订阅
- **404** — 与主站同一视觉语言的“无信号”页面
- **Footer** — 版权、域名、时区与返回顶部

## 文件说明

```text
ba4kwh-site/
├─ index.html                 # 主页面内容与结构
├─ 404.html                   # 404 页面
├─ assets/
│  ├─ style.css               # 全部样式、主题与响应式
│  ├─ cute.css                # 暖色圆角视觉层（后加载覆盖）
│  ├─ mascot.svg              # 小电台吉祥物
│  ├─ main.js                 # 主题、时间、菜单、灯箱、复制等交互
│  ├─ qsl-787.webp            # QSL 001（波音 787）
│  ├─ qsl-sunset.webp         # QSL 002（黄昏设计稿）
│  ├─ ariss-award.webp        # ARISS SSTV Award 奖状
│  ├─ station-2026.webp       # 台站照片（2026.10）
│  ├─ log-2026-p1.webp        # 通联日志原页 01
│  ├─ log-2026-p2.webp        # 通联日志原页 02
│  ├─ og-cover.jpg            # 1200 × 630 社交分享封面
│  ├─ favicon.svg             # 矢量站点图标
│  ├─ icon-512.png            # PWA 图标
│  └─ apple-touch-icon.png    # iOS 主屏图标
├─ site.webmanifest           # PWA / 主屏信息
├─ blog/
│  ├─ index.html               # 电波日志归档页
│  ├─ feed.xml                 # RSS 2.0 订阅
│  └─ desk-station/
│     └─ index.html            # 文章：把台站搬上书桌
├─ log/
│  └─ index.html               # 通联日志（表格 + 原页）
├─ CNAME                      # GitHub Pages 自定义域名
├─ robots.txt
├─ sitemap.xml
├─ .nojekyll                  # 避免 GitHub Pages 走 Jekyll
├─ preview.jpg                # 首屏预览图
└─ README.md
```

## 写一篇新文章

博客是纯静态的，没有构建步骤。新增一篇：

1. 复制 `blog/desk-station/index.html` 到 `blog/<slug>/index.html`，改标题、日期、正文与 canonical。
2. 在 `blog/index.html` 的 `.post-list` 里加一条 `<li class="post-item">`。
3. 在 `blog/feed.xml` 里加一个 `<item>`，并更新 `lastBuildDate`。
4. 在 `sitemap.xml` 里加一条 `<url>`。
5. 路径：文章页引用资源用 `../../assets/`，回首页用 `../../#section`；归档页用 `../assets/`。

## 已实现的功能

- 响应式布局，已检查 320 / 390 / 768 / 1024 / 1440 px
- 自动跟随系统 / 记忆用户选择的浅色与深色主题
- 手机端全屏菜单，支持 Esc 关闭、点击链接自动收起
- 滚动进度条、滚动显现、当前栏目高亮
- QSL 卡片与 ARISS 奖状的大图灯箱
- 电波日志归档页、文章页与 RSS 2.0 订阅
- 通联日志页：数据表格 + 手写原页灯箱
- 暖色圆角视觉层与小电台吉祥物（`assets/cute.css`）
- 一键复制呼号，附成功 / 失败提示
- 山东济宁时间（Asia/Shanghai）自动更新
- 语义化 HTML、跳过导航链接、键盘焦点样式、`prefers-reduced-motion` 支持
- 完整 SEO：canonical、Open Graph、Twitter Card、Person JSON-LD、sitemap、robots
- 不使用 CDN、不发送第三方请求

## 发布前建议确认的内容

当前页面信息来自呼号、两张 QSL 卡片与 ARISS 奖状图片。以下项目建议按实际情况确认：

1. **姓名与呼号**
   全文搜索 `BA4KWH`、`王景堃`，替换为最终写法。英文拼写目前使用 `WANG JINGKUN`。

2. **QTH 与网格**
   QTH 使用“山东 · 济宁”；GRID 使用 `OM85HJ`，这是按济宁坐标计算的六位网格。第二张 QSL 设计稿上写的是 `OM85P`，且地名为“某省 · 某市”留白，因此页面把它标注为 **QTH DRAFT**，没有把草稿地名当作真实 QTH。若你的实际网格不同，请全文搜索 `OM85HJ` 并统一替换。

3. **个人简介**
   About 中的“VHF/UHF、SSTV 图像传输”和三个兴趣方向依据现有图片与奖状撰写。可以替换为你的实际设备、常驻频段、操作模式与业余无线电经历。

4. **联系方式**
   页面公开了邮箱 `ba4kwh@163.com`（`mailto:` 链接），并保留 QRZ 页面：
   `https://www.qrz.com/db/BA4KWH`
   公开邮箱可能收到垃圾邮件；如需改成表单或移除，修改 `index.html` 中 `QSL & Contact` 部分与 JSON-LD 里的 `email` 字段。
   “QSL via Bureau / Direct” 只是页面说明；Direct 地址未公开。

5. **QSL 卡片**
   两张图片已转为 WebP 并压缩。替换时保持文件名不变最省事，或同步修改 `index.html` 中的 `src`、`data-lightbox`、`alt` 与说明文字。

6. **配色与字体**
   颜色在 `assets/style.css` 顶部的 `:root` 与 `html[data-theme="dark"]` 中。字体使用本机字体栈：
   `Noto Serif SC`、`Noto Sans SC`、`Cascadia Mono`，无需联网加载。

7. **SEO / 域名**
   站点 canonical、Open Graph 与 sitemap 均使用 `https://ba4kwh.co`。如果更换域名，请同步修改：
   `index.html` 的 canonical / og:url / og:image / JSON-LD，`robots.txt`、`sitemap.xml`、`CNAME` 与 `site.webmanifest`。

8. **年份 / 状态**
   页面多处使用 2026；如跨年使用，记得同步 `2026`、`2026.11` 等文字。

9. **通联日志数据**
   `log/index.html` 的 20 条记录按手写原页录入，时间按原页记录（UTC 框未勾选）。若呼号或频率辨认有误，直接改对应 `<tr>` 中的文字即可。

## 部署

### GitHub Pages

1. 把 `ba4kwh-site` 目录内容推送到仓库根目录。
2. Settings → Pages：选择分支与根目录。
3. `CNAME` 已写入 `ba4kwh.co`，在域名服务商处配置：
   - 根域名 `ba4kwh.co` 的 A 记录指向 GitHub Pages 的 IP；
   - `www` 的 CNAME 指向 GitHub Pages 默认域名。
4. 开启 Enforce HTTPS。

### Netlify / Vercel / 普通虚拟主机

目录拖入或连接仓库即可，无构建命令；`CNAME` 文件在非 GitHub Pages 平台会被忽略，不影响访问。

## 图片说明

- `qsl-787.webp`：由提供的 BA4KWH QSL 卡片图优化而来。
- `qsl-sunset.webp`：由提供的 BA4KWH QSL 卡片设计稿优化而来（地名为留白）。
- `ariss-award.webp`：由提供的 ARISS SSTV Award 奖状图优化而来。
- `log-2026-p1.webp` / `log-2026-p2.webp`：手写通联日志原页，已旋转、裁切并压缩。

图片与奖状内容版权归原权利人所有；发布前请确认你拥有使用授权。

---

73 DE BA4KWH · [ba4kwh.co](https://ba4kwh.co)
