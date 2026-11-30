---
version: alpha
name: "装饰艺术 × 超现实主义"
description: "装饰艺术搭骨架：严格中轴对称；超现实主义上颜色：沙色做底。"
x-style-mix: "art-deco+surrealism" # 重新生成：node scripts/mix.mjs art-deco surrealism --lang zh；数据 schools.json v1
colors:
  primary: "oklch(0.45 0.12 250)" # --accent
  on-primary: "oklch(0.97 0.015 70)" # --on-accent
  secondary: "oklch(0.72 0.11 60)" # --accent2
  background: "oklch(0.9 0.04 70)" # --bg
  on-background: "oklch(0.22 0.03 260)" # --ink
  surface: "oklch(0.85 0.05 230)" # --surface
  on-surface: "oklch(0.22 0.03 260)" # --ink
  on-surface-variant: "oklch(0.42 0.04 250)" # --muted
  outline: "oklch(0.55 0.05 250)" # --line
typography:
  display:
    fontFamily: "Poiret One"
    fontWeight: 400
    letterSpacing: 0.12em
  body:
    fontFamily: "Josefin Sans"
    fontWeight: 400
rounded:
  none: 0px
omitted:
  - spacing
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-background}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
  caption:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface-variant}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
  secondary-block:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-background}"
  divider:
    backgroundColor: "{colors.outline}"
---
# 装饰艺术 × 超现实主义

## 展签
主 · 装饰艺术 Art Deco，副 · 超现实主义 Surrealism

**装饰艺术 Art Deco** · 骨架 · 1920s–1930s · 法国 / 美国

装饰艺术因 1925 年巴黎装饰艺术博览会得名，盛行于两次大战之间。它把机器时代的流线型和古典的对称结合在一起，常见于摩天楼、海报和远洋邮轮。

这次负责：
- 排版：严格中轴对称
- 标题字体：Poiret One

**超现实主义 Surrealism** · 表皮 · 1924–1940s · 法国

超现实主义随 1924 年布勒东的宣言诞生，受弗洛伊德梦的理论影响。达利、马格利特把精确写实的物体放进不可能的场景，呈现潜意识的逻辑。

这次负责：
- 配色：沙色做底
- 质感：从上往下褪开的天色，强度 0.5
- 主视觉：空旷地平线、长长的投影

## 主张
装饰艺术搭骨架：严格中轴对称；超现实主义上颜色：沙色做底。

## 适用范围
官网 tasteux.com 的页面外壳：顶栏、首屏标题区、章节标题、按钮、安装区。图鉴图版、轮播海报和工作台预览展示的是其他组合，按各自流派的数据渲染，不归本文件管；流派原作按"原作"一节放在 `figure[data-original]` 里。
页面模板（和首页共用 `style.css` 外壳、同一套顶栏和页脚，全部算管）：

| 模板 | 示例网址 | 管不管 | 页面类型 |
|---|---|---|---|
| 首页（中文） | `/` | 管 | 展示页 |
| 英文首页 | `/en/` | 管 | 展示页 |
| 教程文章 | `/guides/art-movement-web-design/` | 管 | 阅读页 |
| 流派详情页（6 个同一模板） | `/schools/ukiyo-e/` | 管 | 展示页 |
| 隐私政策 | `/privacy/` | 管 | 阅读页 |
| 关于 | `/about/` | 管 | 阅读页 |
| 定制服务（中英两页同一模板） | `/custom/` | 管 | 阅读页 |
| 改版实录（中英两页同一模板） | `/guides/tasteux-redesign/` | 管 | 阅读页 |

检查时排除：`#hero-carousel`、`.thumb`、`.pv`、`.plate-visual`、`.study-img`、`.skin-img`、`.adsbygoogle`

## 色彩
```css
:root {
  --bg: oklch(0.9 0.04 70);
  --surface: oklch(0.85 0.05 230);
  --ink: oklch(0.22 0.03 260);
  --muted: oklch(0.42 0.04 250);
  --line: oklch(0.55 0.05 250);
  --accent: oklch(0.45 0.12 250);
  --on-accent: oklch(0.97 0.015 70);
  --accent2: oklch(0.72 0.11 60);
}
```
用法：沙色做底，天蓝做面板，深蓝做 CTA；琥珀色只用在受光面。
只使用 2 个强调色（装饰艺术的规矩）。上面的用法如果提到更多颜色，以这一条为准。

## 字体
- 标题：font-family: "Poiret One", "Songti SC", "Noto Serif SC", serif；字重 400；全大写；字距 0.12em
- 正文：font-family: "Josefin Sans", "Songti SC", "Noto Serif SC", serif；字重 400
- 中文标题：拉丁标题字体没有中文字形，中文会落到回退字体，所以中文标题单独指定 700–900 字重，和拉丁标题的分量一致；字距不要用负值
- 中文大标题不套用全大写和窄体：中文用 900 字重、字距 0 到 0.05em；要窄体的分量感时，在中文大标题上方配一行全大写的拉丁小标题。不要用 font-stretch、transform: scaleX 压扁汉字，也不要用 skewX 或 oblique 做伪斜体；骨架要求倾斜时用 rotate 把整块标题转过去。
- Google Fonts：Poiret One / Josefin Sans:wght@400;600
- 加载：整站只用一种 font-display（推荐 swap），每个字体族只请求一次：在每个页面的 <head> 里用同一条 Google Fonts 链接加载，并 preconnect fonts.gstatic.com；不要在某个区块或懒加载的模块里再请求一次

## 布局
- 栅格：严格中轴对称，内容居中，两侧镜像
- 规则：
  - 所有区块居中，用双线框包住
  - 标题区做成阶梯式层叠
  - 用放射纹或扇形纹做分隔
  - 标题全大写，字距拉宽
  - 规则里的颜色词只表示角色：黑线 = --line，黑字 = --ink，白格 = --bg，彩色格 = 强调色。
- 圆角：0（扇形与拱形作为图形可用）；边框：1px 金线，常用双线；阴影：无；密度：中等
- 按钮：主按钮是 --ink 实心底配 --accent 全大写字，字距拉宽，外面一圈 1px --accent 细线；双线只用于区块框，按钮最多一层细线。这套调色板里 --accent 在 --ink 上只有 2.33:1，按钮的字和细线改用 --accent2（6.80:1，在 --ink 上）

## 页面类型
- 展示页（首页、落地页、作品或流派展示页）：用上面全部布局规则。
- 一页只有一个滚动：main 里的元素不自己滚动（不用 overflow-y: auto / scroll 配 max-height，也不用 overscroll-behavior: contain 把滚轮困住），长内容随页面一起变长；只有代码行的横向滚动和模态对话框除外。
- 阅读页（文档、教程、关于、隐私、条款、文章）：色彩、字体、圆角、边框、按钮和展示页完全一样；保留居中排版和双线框标题；去掉放射纹、扇形纹和阶梯层叠。正文单栏，每行 35–45 个汉字或 60–75 个字母，质感强度减半，主视觉和装饰不压正文。
- 导航和页脚全站一套：同样的条目、顺序和写法，只在各语言版本里翻译。

## 质感
从上往下褪开的天色，强度 0.5
强度是质感的浓淡（0–1），按观感理解：0.15 几乎看不见，0.3 能看出，0.5 明显，0.6 很重。质感层铺在页面底色上、正文下层，不进卡片，不压文字，也不盖在原作上。
实现：复制本技能 references/textures.css，页面里放 `<div class="texture" data-texture="sky" aria-hidden="true"></div>`，在 :root 设 `--tex-level: 0.5;`。

## 母题
空旷地平线、长长的投影、漂浮的物体、融化的钟
母题首先用在主视觉和插图里。和骨架规则不冲突时，也可以做成界面上的单个图形，但不要铺成重复的底纹。有冲突时按 mixing.md 第 4 条只放进插图。

## 动效
缓慢、庄重：淡入，金线逐段描出，480ms cubic-bezier(0.2, 0, 0, 1)。按下时也要有反馈。用键盘快捷键触发的状态切换不加过渡，遵守 prefers-reduced-motion。
- 滚动镜头（只在展示页，glide）：沿中轴推向中心（比如画面里的太阳），再拉回。幅度：主视觉景物在前 110vh 里从 1 放大到 2.4，用 linear 或 ease-in 计时，边缘也要守住速度上限（(缩放 − 1) × 一半宽度 ≤ 滚动距离；ease-out 这类前快后慢的缓动会在一开头超速）；区块标题从 1.9 拉回 1；区块进场 0.82 → 1 缩放，位移不超过 12vh；开门、拉幕这类揭开最多一屏高。
- 镜头只在区块之间运动，读文字、用控件之前必须停稳。矮于约 40vh 的元素用固定区间，比如 animation-range: cover 0% cover 45%（不要用 entry 0% entry 90%：小卡片上整个位移会挤进几十像素的滚动里）；比视口高的区块在滚动 60vh 以内落定（用长度区间，比如 cover 0vh cover 60vh；entry 百分比在长区块上会失效）。表单、工具等可操作区域里面什么都不动。阅读页完全静止。
- 不只限幅度，还要限速度：任何元素每滚动 1px 最多移动 1px（位移除以它 animation-range 对应的滚动距离）。进场横移不超过 14vw。过冲保持同一个倾斜方向（不能像 −26° → +7° 那样斜切或旋转换号），超出落定位置最多 3°；否则滚轮一快就像在抖。
- 只动 transform 和 opacity（或 scale、translate 属性），用 CSS animation-timeline: scroll() / view()，再加一个 requestAnimationFrame 兜底，写 0–1 的进度变量。
- 原作（figure[data-original]）只能缩放和平移，用 scale、translate 属性以便和别的变换叠加；不能淡入淡出。
- 整套写在 @media (prefers-reduced-motion: no-preference) 里，减少动态效果时页面静止。含运动或缩放子元素的区块加 overflow-x: clip（不用 hidden，否则 sticky 子元素失效）。
- 本站首页的镜头（中英文首页同一套，写在 style.css，兜底在 app.js 末尾）：① 首屏：前 12vh 不动（蓄），12–100vh 用 ease-in 推进（越推越快），景物从 1 推到 1.45，原作以底边为轴从 1 放大到 1.3、始终立在地平线上，标题和导语在 12–60vh 上移 18vh 并淡出，100vh 以后停住；② 进工作台：两扇 --ink 幕（各半屏，交界是 --accent2 3px 双线，和首屏地平线的双线同一种线）从中间上下分开，工作台导语从 1.18 落定，都在 cover 60vh 以内停稳；工作台里的控件、预览和代码提示词不动；③ 图鉴：章节标题从 1.9 拉回 1（entry 0–70%），第一排图版从下方 12vh、0.82 依次排开（entry 90% 落定）。不支持 scroll-driven animations 时 app.js 写 --cam-hero（已做 ease-in 平方）/ --cam-words / --cam-bench / --cam-plates 兜底。首屏只有原作 7 秒一来回的浮动这一处怠速动作。

## 图标
图标一律用内联 SVG（stroke 或 fill 用 currentColor），不用 Unicode 里 Emoji=Yes 的字符（比如 U+00A9, U+00AE, U+203C, U+2049, U+2122, U+2139, U+2194–U+2199, U+21A9, U+21AA, U+25B6, U+25C0, U+2600, U+26A0, U+2714, U+2716, U+2764, U+27A1, U+2B05–U+2B07 里的箭头、播放键、对勾、版权和商标符号）：它们在 iPhone 上会变成彩色 emoji 方块，加 U+FE0E 也不可靠。→ ← ↑ ↓ ✓ ★ 不是 Emoji=Yes，可以当文字用。

## 禁止
- 不对称散乱布局
- 大圆角
- 杂乱拼贴
- 粗糙笔触
- 平面装饰
- 渐变文字、默认玻璃卡片、通用圆角阴影卡片网格

## 无障碍
- 正文与背景对比度 ≥ 4.5:1（--ink / --bg 12.79:1，--muted / --bg 6.23:1）。
- --accent 上的文字用 --on-accent（6.81:1）。
- --accent2 上的文字用 --ink（6.80:1）。
- --accent 可以直接做 --bg 上的文字色（5.49:1）。
- --accent2 不做 --bg 上的文字色（1.88:1），链接和强调文字用 --ink 加下划线或粗细区分。
- 反相区块（深色通栏，比如展厅、页脚）：--ink 做底，--bg 做字（12.79:1），次要文字也用 --bg，不用 --muted（只有 2.05:1），按钮仍是 --accent 配 --on-accent；不要另造调色板以外的深色。
- 焦点环 2px，颜色在 --ink 和 --accent 里选与所在背景对比度 ≥ 3:1 的那个。即使主流派禁止描边，焦点环也必须保留。
- 点按目标：手机上可点元素 ≥ 32×32px（按钮、导航、标签、图片出处链接、轮播圆点都算）；正文句子里的行内链接除外。

## 提示词

### 写代码用
```text
请按下面的设计系统实现页面：装饰艺术（Art Deco）的结构 × 超现实主义（Surrealism）的色彩与质感。
装饰艺术搭骨架：严格中轴对称；超现实主义上颜色：沙色做底。

【CSS 变量】
:root {
  --bg: oklch(0.9 0.04 70);
  --surface: oklch(0.85 0.05 230);
  --ink: oklch(0.22 0.03 260);
  --muted: oklch(0.42 0.04 250);
  --line: oklch(0.55 0.05 250);
  --accent: oklch(0.45 0.12 250);
  --on-accent: oklch(0.97 0.015 70);
  --accent2: oklch(0.72 0.11 60);
}
用色：沙色做底，天蓝做面板，深蓝做 CTA；琥珀色只用在受光面。
只使用 2 个强调色（装饰艺术的规矩）。上面的用法如果提到更多颜色，以这一条为准。

【字体】
标题：Poiret One 400，全大写，字距 0.12em
正文：Josefin Sans 400
中文回退："Songti SC", "Noto Serif SC", serif；中文标题 700–900 字重，字距不用负值。中文大标题不套用全大写和窄体：中文用 900 字重、字距 0 到 0.05em；要窄体的分量感时，在中文大标题上方配一行全大写的拉丁小标题。不要用 font-stretch、transform: scaleX 压扁汉字，也不要用 skewX 或 oblique 做伪斜体；骨架要求倾斜时用 rotate 把整块标题转过去。
Google Fonts：Poiret One / Josefin Sans:wght@400;600
加载：整站只用一种 font-display（推荐 swap），每个字体族只请求一次：在每个页面的 <head> 里用同一条 Google Fonts 链接加载，并 preconnect fonts.gstatic.com；不要在某个区块或懒加载的模块里再请求一次

【布局】
栅格：严格中轴对称，内容居中，两侧镜像
- 所有区块居中，用双线框包住
- 标题区做成阶梯式层叠
- 用放射纹或扇形纹做分隔
- 标题全大写，字距拉宽
规则里的颜色词只表示角色：黑线 = --line，黑字 = --ink，白格 = --bg，彩色格 = 强调色。
圆角 0（扇形与拱形作为图形可用）；边框 1px 金线，常用双线；阴影 无；密度 中等
按钮：主按钮是 --ink 实心底配 --accent 全大写字，字距拉宽，外面一圈 1px --accent 细线；双线只用于区块框，按钮最多一层细线。这套调色板里 --accent 在 --ink 上只有 2.33:1，按钮的字和细线改用 --accent2（6.80:1，在 --ink 上）

【页面类型】
- 展示页（首页、落地页、作品或流派展示页）：用上面全部布局规则。
- 一页只有一个滚动：main 里的元素不自己滚动（不用 overflow-y: auto / scroll 配 max-height，也不用 overscroll-behavior: contain 把滚轮困住），长内容随页面一起变长；只有代码行的横向滚动和模态对话框除外。
- 阅读页（文档、教程、关于、隐私、条款、文章）：色彩、字体、圆角、边框、按钮和展示页完全一样；保留居中排版和双线框标题；去掉放射纹、扇形纹和阶梯层叠。正文单栏，每行 35–45 个汉字或 60–75 个字母，质感强度减半，主视觉和装饰不压正文。
- 导航和页脚全站一套：同样的条目、顺序和写法，只在各语言版本里翻译。

【质感】从上往下褪开的天色，强度 0.5，只铺在背景上，不盖住文字
【母题】空旷地平线、长长的投影、漂浮的物体、融化的钟。母题首先用在主视觉和插图里。和骨架规则不冲突时，也可以做成界面上的单个图形，但不要铺成重复的底纹。有冲突时按 mixing.md 第 4 条只放进插图。
【主视觉】超现实主义没有公有领域原作，主视觉用生图提示词生成；不要拿装饰艺术的原作代替，画面归表皮流派管。
【动效】缓慢、庄重：淡入，金线逐段描出，480ms cubic-bezier(0.2, 0, 0, 1)。按下时也要有反馈。用键盘快捷键触发的状态切换不加过渡，遵守 prefers-reduced-motion。
- 滚动镜头（只在展示页，glide）：沿中轴推向中心（比如画面里的太阳），再拉回。幅度：主视觉景物在前 110vh 里从 1 放大到 2.4，用 linear 或 ease-in 计时，边缘也要守住速度上限（(缩放 − 1) × 一半宽度 ≤ 滚动距离；ease-out 这类前快后慢的缓动会在一开头超速）；区块标题从 1.9 拉回 1；区块进场 0.82 → 1 缩放，位移不超过 12vh；开门、拉幕这类揭开最多一屏高。
- 镜头只在区块之间运动，读文字、用控件之前必须停稳。矮于约 40vh 的元素用固定区间，比如 animation-range: cover 0% cover 45%（不要用 entry 0% entry 90%：小卡片上整个位移会挤进几十像素的滚动里）；比视口高的区块在滚动 60vh 以内落定（用长度区间，比如 cover 0vh cover 60vh；entry 百分比在长区块上会失效）。表单、工具等可操作区域里面什么都不动。阅读页完全静止。
- 不只限幅度，还要限速度：任何元素每滚动 1px 最多移动 1px（位移除以它 animation-range 对应的滚动距离）。进场横移不超过 14vw。过冲保持同一个倾斜方向（不能像 −26° → +7° 那样斜切或旋转换号），超出落定位置最多 3°；否则滚轮一快就像在抖。
- 只动 transform 和 opacity（或 scale、translate 属性），用 CSS animation-timeline: scroll() / view()，再加一个 requestAnimationFrame 兜底，写 0–1 的进度变量。
- 原作（figure[data-original]）只能缩放和平移，用 scale、translate 属性以便和别的变换叠加；不能淡入淡出。
- 整套写在 @media (prefers-reduced-motion: no-preference) 里，减少动态效果时页面静止。含运动或缩放子元素的区块加 overflow-x: clip（不用 hidden，否则 sticky 子元素失效）。
【图标】图标一律用内联 SVG（stroke 或 fill 用 currentColor），不用 Unicode 里 Emoji=Yes 的字符（比如 U+00A9, U+00AE, U+203C, U+2049, U+2122, U+2139, U+2194–U+2199, U+21A9, U+21AA, U+25B6, U+25C0, U+2600, U+26A0, U+2714, U+2716, U+2764, U+27A1, U+2B05–U+2B07 里的箭头、播放键、对勾、版权和商标符号）：它们在 iPhone 上会变成彩色 emoji 方块，加 U+FE0E 也不可靠。→ ← ↑ ↓ ✓ ★ 不是 Emoji=Yes，可以当文字用。
【禁止】不对称散乱布局、大圆角、杂乱拼贴、粗糙笔触、平面装饰。不要使用渐变文字、默认玻璃卡片、通用圆角阴影卡片网格。
【无障碍】
- 正文与背景对比度 ≥ 4.5:1（--ink / --bg 12.79:1，--muted / --bg 6.23:1）。
- --accent 上的文字用 --on-accent（6.81:1）。
- --accent2 上的文字用 --ink（6.80:1）。
- --accent 可以直接做 --bg 上的文字色（5.49:1）。
- --accent2 不做 --bg 上的文字色（1.88:1），链接和强调文字用 --ink 加下划线或粗细区分。
- 反相区块（深色通栏，比如展厅、页脚）：--ink 做底，--bg 做字（12.79:1），次要文字也用 --bg，不用 --muted（只有 2.05:1），按钮仍是 --accent 配 --on-accent；不要另造调色板以外的深色。
- 焦点环 2px，颜色在 --ink 和 --accent 里选与所在背景对比度 ≥ 3:1 的那个。即使主流派禁止描边，焦点环也必须保留。
- 点按目标：手机上可点元素 ≥ 32×32px（按钮、导航、标签、图片出处链接、轮播圆点都算）；正文句子里的行内链接除外。
```

### 生图用
```text
{主题：按场景写一个具体画面}, Surrealist oil painting, dreamlike impossible scene, hyper-precise rendering, vast desert horizon, twilight sky, strict central symmetry, stepped tiers rising to a central focal point, palette of desert sand, twilight blue, amber light, clay, long violet shadows, featuring an empty horizon, long cast shadows, floating objects, melting clocks, original composition, do not reproduce any famous artwork
Negative: asymmetry, messy layout, collage, rough brushwork, flat pattern, cartoon, text, letters, calligraphy, watermark, signature
```

## 迭代记录

| 日期 | 这一轮 | 偏离的规则 |
|---|---|---|
| 2026-11-27 | 补建 DESIGN.md：按 `site/style.css` 的现有变量，外壳最接近 极简主义 × 水墨（`--c-seal` 与水墨强调色完全一致，`--c-ink` / `--c-muted` 只差 0.01–0.02 亮度）。只记录现状，不改页面。 | 已有偏离，待确认是否保留：① 标题用 Noto Serif SC 700/900，不用 Instrument Sans；② 底色稍亮（`--c-paper` 0.972 0.006 85）；③ 工作台用深色"展厅"（`--c-room*`），不在调色板里；④ 图鉴和安装区是多栏，不是单栏；⑤ 按钮圆角 2px。 |
| 2026-11-27 | 改一个区块（安装）：在下载卡片前加"一行安装" `npx skills add 24kHandsome1201/style-mix`，带复制按钮；手机上命令不折行。 | 无 |
| 2026-11-27 | 改一个区块（首屏标题区）：h1 下加一句介绍，写明两个独有特点：按规则分骨架和表皮混合、附带网页插图用的生图提示词。`<title>`、meta、h1 不变。 | 无 |
| 2026-11-27 | 改一个区块（安装）："单独下载"补上 format.md 和 mix.mjs，与技能包的 5 个文件一致。 | 无 |
| 2026-11-27 | viki 否决了外壳基础组合"极简主义 × 水墨"（太俗套）。本文件暂时只记录现状，新组合定下来后重新生成。 | — |
| 2026-11-27 | 按规则修：手机上工作台预览的吸顶面板去掉模糊阴影，改成 1px 分隔线（check.mjs 报的唯一一项 FAIL；三个候选方向都规定无阴影）。 | 无 |
| 2026-11-27 | 换组合：viki 看过三个方向稿和原作观察笔记后，外壳改用 构成主义 × 浮世绘（减法版：一条斜带、一个大标题、一张原作，彩色面积不超过一成）。按新数据重新生成本文件，旧记录保留在上面。 | 无 |
| 2026-11-27 | 改一个区块（首屏标题区）：按减法版方向 A 重做：大标题沿 -8° 倾斜、一条普鲁士蓝斜带加朱红细线把视线引向 CTA、右侧放北斋《神奈川冲浪里》原作（芝加哥艺术博物馆藏，CC0，图注写出处）。h1 文字、title、meta 不变；新增一个原作出处链接。顶栏、章节、按钮、图鉴还是旧样式，后面几轮再改。 | 无（首屏底色按数据铺和纸纹，强度 0.5。全站按钮的 2px 圆角留到下一轮统一改成 0） |
| 2026-11-27 | 按规则修：外壳圆角全部改成 0（通用按钮、工作台分组按钮、主题输入框、步骤序号）。check.mjs 首次 PASS，没用 --allow。 | 无 |
| 2026-11-27 | 按新版 skill（4b03ef4）重新生成：多出"原作"、界面框式和反相区块规则。首屏原作改成 `<figure data-original>`，从"检查时排除"里删掉 `.hero-original`。baseline 认可的变化：无。 | 无 |
| 2026-11-27 | 改一个区块（图鉴）：有原作的 20 个流派，图版主视觉换成 schools.json `works[0]` 的原作（`figure[data-original]`，图注写作者、年代、收藏方和许可并链接出处，整幅 contain 不裁切）。能当骨架的 8 个改成\"原作 | 按它生成的网页\"左右对照；只做表皮的把 AI 示意图换成原作，下面留调色板和质感色条。极简、孟菲斯、超现实、波普没有原作，暂时还是 AI 示意图。baseline 认可的变化：新增 20 个原作出处链接。 | 无 |
| 2026-11-27 | 配合 skill a5a2dab（敦煌可当骨架）：`site/preview.css` 加 `.pv[data-structure="dunhuang"]` 横向分栏版式（通栏横带、中心圆形背光、右侧一排拱形龛、底部供养人式窄带；窄画框单栏），骨架数量测试改为按数据计数。baseline 认可的变化：H3\"能当骨架的十个/只做表皮的十四个\"→\"十一个/十三个\"。 | 无 |
| 2026-11-27 | 配合 skill aff1a57：青绿山水图版的原作换成新的 works[0]《明皇幸蜀图》，重新下载；图注直接用新的 license 字段，去掉了官网这边去括号的处理。baseline 认可的变化：青绿出处链接从《千里江山图》卷首换成《明皇幸蜀图》。 | 无 |
| 2026-11-27 | 改一个区块（安装）：仓库公开为 tokensflow/tasteux，\"一行安装\"命令改成 `npx skills add tokensflow/tasteux`（README 同步）。已在未登录的干净 HOME 实测可装。baseline 认可的变化：无（只改了 pre 里的命令文字）。 | 无 |
| 2026-11-27 | 改一个区块（首屏）：按营销策划决定记录第 3 条换导语：去掉"每一组还附带生图提示词"（留在工作台第 ③ 步），换成"规则写死，不取平均，同一组合每次结果一样"。baseline 认可的变化：无（标题和链接不变）。 | 无 |
| 2026-11-27 | SEO（不改页面）：sitemap 每个 URL 加 `<lastmod>`，取内容源文件（site/、schools.json、editorial.mjs、build-site.mjs）最后一次提交的日期；没有 git 历史时不写，避免把构建时间当更新时间。部署工作流改为完整拉取历史（fetch-depth: 0）。页面无变化，未截图。 | 无 |
| 2026-11-27 | GEO（不改页面）：build-site 生成 `/llms.txt`：一句话定位（骨架/表皮、规则固定、每次结果一样）、安装命令、skill 文件、教程和已发布流派页，数量从 schools.json 取。测试保证其中每个链接都指向构建产物、并覆盖 sitemap 里的内容页。页面无变化，未截图。 | 无 |
| 2026-11-27 | 新页面（隐私政策，不含作者信息）：build-site 生成 `/privacy/`，正文在 editorial.mjs，写明工作台不上传、本站不设 Cookie、Cloudflare 托管、Google Fonts、计划中的 AdSense 和退出个性化广告的方法；首页和文章页页脚加"隐私政策"链接，页脚链接最小高度 24px（顺带消掉 390px 的点击目标提醒）。没进 sitemap 和 llms.txt。联系方式等关于页定稿再补。baseline 认可的变化：links + privacy/。文章页仍是旧外壳（衬线标题、未加载 Oswald），属于下一轮。 | 无 |
| 2026-11-27 | 新页面（英文首页）：按决定记录第 2 条，build-site 生成 `/en/`（正文在 editorial.mjs：骨架/表皮、产出、流派清单从 schools.json 取、一行安装、工作台暂只有中文）。中英首页互写 hreflang（x-default 指中文），`/en/` 进 sitemap 和 llms.txt；中文首页导航加 EN。AGENTS.md 的\"UI 只用中文\"改为\"中文为主，英文放 /en/\"（viki 已同意）。baseline 认可的变化：links + en/。英文页沿用文章页旧外壳，和隐私页一起留给下一轮。 | 无 |
| 2026-11-27 | 配合 skill e210bfa（多页面检查、列出页面模板）：适用范围改成按页面模板列出 5 类，全部算管；以后验收一次传 5 个示例网址给 check.mjs，基线按页面存。此时文章类 4 个模板（/en/、教程、流派页、/privacy/）仍是旧外壳，check 报衬线 h1、Oswald 未加载、颜色不在调色板里，记为待办，下面几轮逐个改。 | 待办：文章页外壳 |
| 2026-11-27 | 改一个模板组（文章类外壳：教程、流派页、/privacy/、/en/）：page() 给 `<html>` 加 `doc` 类并铺和纸质感层；style.css 在 `.doc` 上设 DESIGN.md 色板，把外壳的 --c-* 映射到它，标题 Oswald / 中文 900、拉丁标题全大写 700、首屏标题 rotate(-8deg)（390 用 -4deg）、贯穿全宽的普鲁士蓝斜带、3–5px 粗线、CTA 普鲁士蓝、h2 前朱红小块、页脚反相（--ink 底 --bg 字）、正文左对齐不居中。共用字体链接加 PT Sans 400/700。Oswald 只加载实际用到的 700，不加载 DESIGN.md 列出的 500：多声明 500 后，check.mjs 用 400 字重探测会落到未加载的 500 字面而误报，已反馈 skill 线程。5 页一起 check：文章类 4 页 0 提醒；首页 6 条提醒是首页自己的旧色和正文字体，留给首页配色轮。baseline 无变化。 | 无（字体一条已由 skill 7919360 改成规则本身） |
| 2026-11-27 | 改一个模板（首页配色）：首页 `<html>` 也加 `doc` 类，根元素上有了 --bg/--ink/--accent，正文换 PT Sans。工作台按反相规则：--c-room* 全部映射到 --ink 底、--bg 字和 --bg 细线，不再有调色板以外的深色；原来用 --c-room-seal 的三处小字（--accent2 在 --ink 上只有 4.04:1）改成 --bg 加粗。预览画框底 --ink、衬纸 --bg，警告字 --accent2。5 页一起 check：0 项未通过、0 项提醒。baseline 无变化。 | 无 |
| 2026-11-27 | 配合 skill 7919360（字体检查按"任一字重加载即算"，构成主义只请求 Oswald 700）：用 mix.mjs 重新生成后同步了 Google Fonts 一行和原作出处的许可写法；上一行"只载 Oswald 700"的偏离随之取消。5 页 check：0 项未通过、0 项提醒。baseline 无变化。 | 无 |
| 2026-11-27 | 新页面（关于）+ 改一处（隐私）：viki 定了署名 tokensflow、联系方式只用 GitHub Issues、不放邮箱。build-site 生成 `/about/`（谁在做、规则和原作从哪里来、收费吗、联系我们），JSON-LD 用 AboutPage + Organization（contactPoint 指向 Issues），进 sitemap 和 llms.txt；隐私页加\"联系我们\"一节；所有页脚加\"关于\"。适用范围加\"关于\"模板。6 页一起 check：0 项未通过、0 项提醒。baseline 认可的变化：各页 links + /about/，隐私页 + H2 联系我们、+ Issues 链接；/about/ 新加入基线。 | 无 |
| 2026-11-27 | 改一处（品牌露出）：tasteux 当主品牌，Style Mix 当产品名。顶栏字标 = Oswald 700 全大写 TASTEUX + 普鲁士蓝方块标签 STYLE MIX（390 也显示，导航间距收到 7px 防止溢出）；页脚\"tasteux 出品 · 流派混合 Style Mix\"/ 英文\"Style Mix by tasteux\"；title 后缀改为\"｜tasteux Style Mix\"，og:site_name = tasteux，JSON-LD Organization 名 = tasteux（首页新增 Organization，WebApplication / SoftwareApplication 的 publisher 指向它），面包屑根 = tasteux Style Mix；关于页 h1 改为\"关于 tasteux 和流派混合\"并写明 skill 仍叫 style-mix。skill 名和安装命令不变。6 页 check：除 baseline 外 0 项；baseline 认可的变化：title/og/JSON-LD/面包屑/关于页 h1，以及 b0e74da 接入的 AdSense 脚本。剩下的 baseline FAIL 只有 AdSense 动态插入的广告 iframe（网址每次加载都带新的 lmt/dt/correlator），连续两次保存基线后仍变，是 check.mjs 的问题，已反馈 skill 线程。 | 无（广告 iframe 误报已由 skill e24c0dd 修复） |
| 2026-11-27 | 配合 skill e24c0dd（baseline 的 scripts / iframes 只取页面 HTML 原文）：6 个页面模板重新 --save-baseline，连续两次复查都是 0 项未通过、0 项提醒；基线 scripts 只剩 app.js 和 adsbygoogle.js，iframes 为空。上一行品牌轮的偏离随之取消。 | 无 |
| 2026-11-27 | 改一页（隐私政策，评审第 3 条）：广告已上线，不再写\"计划\"；写明广告只在固定位置并标注「广告」、首屏和工作台不放、Google 用 Cookie 投放和统计、退出个性化广告的方法；欧洲经济区 / 英国 / 瑞士访客看到 Google 认证的同意提示（需 viki 在 AdSense 后台发布\"欧洲法规\"消息），页内加\"更改广告同意设置\"按钮，只在 Google 同意组件就绪（googlefc CONSENT_API_READY）后显示并调用 showRevocationMessage。关于页\"计划\"同步改掉。6 页 check 0/0。baseline 认可的变化：隐私页 description。 | 无 |
| 2026-11-27 | 新区块（固定广告位，viki 定\"固定位置，不用自动广告\"）：只在图鉴两组之间（`<!-- ad:plates -->`）和每页页脚上方；`aside.ad-slot` 上方一枚 --ink 底方块标签\"广告\"/\"Advertisement\"，下面 3px --line 粗框、高度固定 250px 的 `ins.adsbygoogle`，加载时不跳；没广告（unfilled）时整块收起。广告位 ID 在 build-site 的 AD_SLOTS，留空就不输出，现在两处都空，等 viki 建广告单元。代码里没有 enable_page_level_ads。适用范围的排除行加 `.adsbygoogle`（第三方广告内容不归本文件管）。用假 ID 构建验过 1440 / 390 无溢出、6 页 check 0/0，验完改回空。 | 无 |
| 2026-11-27 | 配合 skill 6e0df6f（无缝纹理、页面类型、按钮写法、字体加载）：用 mix.mjs 重新生成，适用范围保留项目自己的页面模板表，加"页面类型"一列：首页、英文首页、流派页是展示页，教程、关于、隐私是阅读页。规则同步后，下面几轮逐项改网站。 | 待办：纹理、导航、阅读页、按钮、字体 |
| 2026-11-27 | 改质感（评审第 2 条，skill 6e0df6f）：preview.css 的纸纹两层、壁画一层的噪点图块同步 textures.css：滤镜区域对齐图块、开 stitchTiles，拉丝图块 600px、对比度降低。首页、子页、图鉴和导出 HTML 共用这份 CSS，竖向接缝一起消失。6 页 check：texture 全过，剩 4 项是 nav（下一轮）。 | 无 |
| 2026-11-27 | 统一导航（评审第 9 条后半，skill 6e0df6f 的 nav 规则）：子页导航改成和首页一样的\"混合 图鉴 安装 EN\"，EN 带 hreflang=\"en\"；教程入口留在页脚和工作台。6 页 check 0/0。 | 无 |
| 2026-11-27 | 阅读页（评审第 9 条，skill 6e0df6f 的页面类型）：教程、关于、隐私的 `<html>` 加 `doc-reading`：不放斜带、标题横排不倾斜、标题区和正文单栏最宽 40em（约 40 个汉字/行）、正文 16px、质感 0.25（展示页的一半）；配色、字体、按钮、导航、页脚不变。首页、英文首页、流派页仍是展示页。6 页 check 0/0。 | 无 |
| 2026-11-27 | 按钮（评审第 10 条，skill 6e0df6f 的按钮写法）：主按钮（首屏\"去混合你的风格\"、各页标题区按钮）改成 --accent 实心色块、Oswald 700 全大写、右侧 --ink 实心箭头块（::after），去掉 4px 粗框；文字里的\" →\"挪到箭头块。次按钮统一 3px --ink 实线框；工作台反相区块里用 --bg 线框，选中态 --bg 底 --ink 字，修掉深底深框的\"内凹\"感。6 页 check 0/0。 | 无 |
| 2026-11-27 | 字体加载（评审第 5 条，skill 6e0df6f 的加载规则）：head 里那条 Google Fonts 链接从 display=optional 改成 swap（仍是非阻塞的 media=print/onload）；fonts.mjs 的懒加载器读出 head 已请求的字体族（Oswald、PT Sans 等），这些族不再请求第二次。整页滚到底：Oswald 只有 1 条请求，logo 不再中途换字体。性能测试加一条：已在 head 的族不重复请求。6 页 check 0/0。 | 无 |
| 2026-11-27 | 文案（第二份评审）：教程第 2 步不再说敦煌壁画只做表皮，写明它两边都能当；/en/ 改成如实说明工作台导出的代码提示词和 DESIGN.md 是中文、只有生图提示词是英文。顺带核实：手机 390 顶栏溢出在统一导航那轮已修（各页 scrollWidth 390，EN 完整）。6 页 check 0/0。 | 无 |
| 2026-11-27 | 工作台预览吸顶（第二份评审）：桌面右栏预览改为吸顶，比视口高时在栏内滚动，预览按视口高度限宽；手机吸顶区预览缩到 19svh、说明压成一行（完整内容仍由 aria-live 读出），吸顶区从屏幕 50% 降到 41%。对比模式仍不吸顶。6 页 check 0/0。 | 无 |
| 2026-11-27 | 选表皮（第二份评审）：桌面端 24 种表皮不再挤在一条无箭头的横向滚动里，改为按东方 / 西方古典 / 二十世纪三组平铺成每行 5 张的网格（组名取自分组的 aria-label），分组按钮在桌面隐藏；手机保留横滑和分组按钮。6 页 check 0/0。 | 无 |
| 2026-11-27 | 流派页网页预览（第二份评审）：包豪斯等 6 个流派页套站点自己的壳（构成主义 × 浮世绘）是按本 DESIGN.md 有意为之，不改；缺的是该流派自己的网页样子。现在每页标题下先放一张构建时上色的示例书店页（和工作台同一个 #pv-tpl；骨架流派用自己当骨架，表皮流派借极简主义），按断点固定缩放，不靠 JS；示例页的标题在静态副本里改成普通元素，不进页面标题大纲。配色变量抽到 site/palette.mjs，工作台和流派页共用。6 页 check 0/0。 | 无 |
| 2026-11-27 | 图鉴（第二份评审）：超现实主义和波普的代表作仍在版权期，原来用无图注的 AI 图顶替、标题比同行高约 117px。现在 AI 示意图放在原作的位置（4:3，裁切填满），图注写明“代表作仍在版权期内，不收录原作；上图是 AI 生成的风格示意”，下面接同样的色条；原作图注预留两行高度，同一行标题对齐（误差 0px）。6 页 check 0/0。 | 无 |
| 2026-11-27 | 骨架缩略图（viki 定：黑白，换成线框）：第 1 步不再把整张示例页缩到约 0.11 倍，改为每副骨架一张手绘的黑白几何线框（SVG，viewBox 90×76），按 schools.json 的 grid 规则画：立体主义叠压四边形、未来主义同向斜推、至上主义陡对角漂浮、构成主义斜带、达达乱叠拼贴、风格派粗黑线分格、包豪斯 12 栏、装饰艺术中轴双框、极简单栏留白、孟菲斯错位硬投影、敦煌通栏横带。不放文字、不上色。顺带：首页标题大纲少了 11 组缩略页带进来的“ReadSlowly / 本周新书…”标题，已重存 baseline。6 页 check 0/0。 | 无 |
| 2026-11-28 | 工作台默认组合（viki 定）：默认从包豪斯 × 野兽派改为构成主义 × 浮世绘，和站点自己的壳一致；直接打开首页不再把网址改写成 #mix=…，只有访客换过组合、或带着 #mix= 打开时才写网址。6 页 check 0/0。 | 无 |
| 2026-11-28 | 标题大纲：工作台示例页模板（#pv-tpl）的 "Read Slowly" 和三张卡片标题从 h2/h3 改为普通元素（.pv-title / .pv-h），首页大纲不再混入示例页标题；导出的示例 HTML 里仍换回 h1 + h2。流派页原来的构建时替换随之删除。渲染尺寸不变。重存 baseline。6 页 check 0/0。 | 无 |
| 2026-11-28 | 手机点击区（viki 定：至少 32px）：900px 以下顶栏 EN、轮播 01–04 至少 32px 宽；图注链接、"看教程"、"认识这两个流派"、面包屑、相关阅读、图鉴标题链接、页脚链接至少 32px 高（页脚另加 32px 宽）。正文段落里的行内链接按 WCAG 2.5.8 豁免。390 下 6 个页面不在正文里的可点元素全部 ≥32×32，scrollWidth 都是 390，无横向溢出。6 页 check 0/0（check 的门槛是 24px，这一轮用页面脚本按 32px 量）。 | 无 |
| 2026-11-28 | 安装区（viki 定：只留一个主入口）：主入口只有 npx 一行命令（带复制）、一个通用技能包 .zip 和“装好以后这样说”；按 Agent 的三个下载包、终端安装脚本、单独文件收进默认折叠的“高级”区（details/summary，48px 高）。手机（≤640px）主入口只留复制命令。单独文件链接点击区 32px。重存 baseline（标题顺序、新增 style-mix.zip 链接）。6 页 check 0/0。 | 无 |
| 2026-11-28 | 英文站：新增 /en/guides/art-movement-web-design/、/en/schools/<6 个>/、/en/about/、/en/privacy/（正文在 scripts/editorial-en.mjs，事实以 schools.json 为准），每页和中文页两两互加 hreflang（x-default 指中文），顶栏 EN / 中文 直接跳到对应页；英文流派页的书店示例页换成英文文案；/en/ 首页加“Read more”入口；sitemap 从 10 页扩到 20 页（含中英隐私页），llms.txt 同步。英文页说明工作台界面和导出的代码提示词、DESIGN.md 仍是中文。顺带：野兽派页不再说包豪斯 × 野兽派是“工作台默认组合”，教程把“灰阶缩略图”改成“黑白线框”。拉入 skill fa84987（点按目标门槛 32px，FAIL），用 mix.mjs 重新生成 DESIGN.md（只多了“点按目标 ≥ 32×32px”一行，适用范围和迭代记录保留）。check 页面加入 /en/schools/bauhaus/ 和英文教程，共 8 页，按 32px 门槛 0/0。 | 无 |
| 2026-11-29 | 重定向（Search Console“重定向页面”）：线上 20 页的 sitemap、canonical、hreflang、og:url、JSON-LD 和站内链接共指向 29 个网址，全部直接 200，没有指向跳转网址。会跳转的只有：http→https、www→裸域（301，Cloudflare）；少末尾斜杠和 /index.html（307，Workers 静态资源自动补斜杠）；旧的 /site/…（301）。这些是故意的规范化，不用管。唯一的问题是 /site/index.html 要跳两次（301 到 /index.html 再 307 到 /），已在 _redirects 加规则一跳到 /。check-published.mjs 新增：sitemap 页面和它们指向的站内网址都必须不跳转直接 200。8 页 check 0/0。 | 无 |
| 2026-11-29 | 工作台导出改用 skill 的 style.mjs（a74c3fd 拉入）：app.js 删掉自己的一套混合、代码提示词、生图提示词和 DESIGN.md 拼接（共约 180 行），改为 import style.mjs（打进带哈希的资源目录）。工作台导出和 mix.mjs 现在逐字一致，按钮、页面类型、字体加载、点按目标这些新规则也就进了工作台导出。实测孟菲斯 × 野兽派：代码提示词、生图提示词、DESIGN.md（8777 字）都和 style.mjs 输出相同；示例 HTML 照常生成。页面语言为 en 时自动用英文数据和英文导出（下一轮接 /en/）。8 页 check 0/0。 | 无 |
| 2026-11-30 | 英文工作台：/en/ 从静态介绍页换成和中文首页同一个模板的完整英文首页（首屏、工作台、图鉴、教程入口、安装区、页脚），app.js 的界面文字全部移到 site/i18n.mjs（中英各一套），页面 lang=en 时用 skill 的英文数据，导出英文代码提示词、DESIGN.md 和示例 HTML。实测构成主义 × 浮世绘：三份导出和 style.mjs en 输出逐字一致。英文流派页的“去工作台试试”改指 /en/，英文导航统一为 Mix / Catalogue / Install / 中文。顺带修了两处英文才暴露的版面问题：表皮卡片被长名字撑宽而重叠（卡片内列锁宽、名字可折行），390 宽第 3 步标题行横向溢出 20px。中文首页静态输出不变。8 页 check 0/0，52 个测试通过。 | 无 |
| 2026-11-30 | 英文文案润色（合入 fdae538，viki 同意）：英文统一美式拼写；骨架/表皮的英文叫法统一为 Structure / Surface，“流派”统一叫 movement；Catalogue 改 Catalog；英文教程页删掉过时的“(both in Chinese)”，两处英文链接不再指向中文首页；24 个流派的 i18n.en、英文 DESIGN.md 和代码提示词措辞润色。中文 10 页静态输出逐字节不变，中文导出 792 份（全部骨架 × 表皮的代码提示词、生图提示词、DESIGN.md）与改前一致。标题和导航文字是有意改的，已存新基线。8 页 check 0/0，52 个测试通过。 | 无 |
| 2026-11-30 | 新页面（定制服务，viki 定，见变现调研第 7、8 节）：build-site 生成 `/custom/` 和 `/en/custom/`，阅读页，文案按调研第 8 节：首屏加 6 个区块（风格方案 ¥1,200 / $300、首页落地 ¥4,800 / $1,200、流程、案例、条款、联系），每块一个标题、一句话、一个按钮；价格下一行写首批案例价（前 3 单八折，需同意作品放官网当案例；满 3 单后删 editorial 里这两行）。询价按钮都链到 GitHub Issue 模板 commission.yml（新增，自动打 commission 标签，顶部提醒 Issue 公开、别贴未公开信息）。机密资料：中文页写"下单后私信沟通"，爱发电主页建好再补链接；英文页写进 PayPal 账单备注，不提爱发电。案例区块原文案"看改版实录"那篇还没写，按钮先指向首页。入口只放页脚（导航四项在 390 已经满了）。JSON-LD 用 Service + Offer，两页互为 hreflang，进 sitemap 和 llms.txt。另加一句关注版本更新（Watch → Custom → Releases），放在中英文教程末尾和安装区；viki 定不收邮箱。阅读页正文里的按钮沿用首屏按钮样式。10 页 check 0/0（新增两页），52 个测试通过。 | 待办：爱发电链接；改版实录写好后换案例按钮 |
| 2026-11-30 | 新页面（改版实录，viki 同意，第一个案例兼教程）：build-site 生成 `/guides/tasteux-redesign/` 和 `/en/guides/tasteux-redesign/`，阅读页，正文按本表的迭代记录、原作观察笔记和两轮用户视角评审写：极简 × 水墨被否、先看 20 件公有领域原作、A/B/C 三个方向和减法版 A、骨架和表皮分工、skill 和官网互相约束、check.mjs 验收、两轮评审的发现和改法。截图 9 张放在 `site/redesign/`（webp）：改版前 1440/390、三个方向稿（B 裁掉了底部旧安装命令）、改版后中英文 1440/390。不写私人信息、提交号和对话链接。两页互为 hreflang，进 sitemap、llms.txt 和中英首页的“从流派到网页”列表；定制服务页案例按钮改指这篇（迭代记录上一行的待办之一）。12 页 check 0/0（新增两页，已存基线），52 个测试通过。 | 待办：爱发电链接 |
| 2026-11-30 | 英文优先（viki 定方案 B：网址不动）：所有中英页面的 hreflang x-default 改指英文页；中文页底部加“Switch to English”提示条，只在浏览器首选语言是英文时显示，链到对应英文页，可关闭并记在 localStorage，不自动跳转（不产生重定向）。提示条按外壳规则：--ink 底反相横条、--accent 顶线、--accent 实心按钮、40px 方形关闭钮、无圆角无阴影；手机上只留按钮和关闭钮，按钮拉满。README、llms.txt 改成英文在前、中文在后；AGENTS.md 语言规则同步。12 页 check 0/0（检查用的浏览器是英文，提示条在场），52 个测试通过。 | 无 |
| 2026-11-30 | 配合 skill 英文优先（mix.mjs、style.mjs 默认 en，中文要 --lang zh；check.mjs 默认英文报告，遇到中文 DESIGN.md 仍用中文；SKILL.md 改英文、保留中文触发词）：本文件前言的重新生成命令改为 `node scripts/mix.mjs constructivism ukiyo-e --lang zh`。网站代码不用改：工作台一直显式传语言。核对：全站静态页面逐字节不变；全部 264 组中文代码提示词、生图提示词不变，中文 DESIGN.md 只有前言那行命令多了 --lang zh。12 页 check 0/0（报告仍是中文），53 个测试通过。 | 无 |
| 2026-11-30 | 换组合：viki 看过五版大胆预览后选定 v5，外壳改用 装饰艺术 × 超现实主义（严格中轴对称、双金线框、阶梯标题、放射纹分隔；沙色底、深蓝 CTA、琥珀受光面、天色质感 0.5）。按 skill 6f1f588 重新生成本文件，适用范围和旧记录保留。同一轮换外壳：色板、Poiret One / Josefin Sans（head 里一条 Google Fonts 链接，换下 Oswald / PT Sans）、子页质感从和纸换成天色；顶栏居中镜像（字标居中，导航两两分在两侧）、底边 3px 琥珀双线；页脚和章节分隔改琥珀双线；文章页标题区居中、h1 套双金线框，去掉斜带和倾斜；h2 前的朱红方块改成琥珀小菱形；流派页预览框居中、双金线；主按钮 --ink 底、--accent2 字和细线、宽字距，悬停字距拉开（480ms）；次按钮 1px --line 线框。首页首屏还是构成主义的斜带和倾斜标题，下一轮重做，这一轮不推送。6f1f588 的新对比度探测在本站误报 1.00:1（取到吸顶顶栏），已报 skill 线程，700e0dd 修好；这一轮当时用 579ac2a 的 check.mjs 验收，12 页 0/0。baseline 未重存（首屏下一轮还要改）。 | 无 |
| 2026-11-30 | 改一个区块（首屏，按 v5）：中轴对称；h1 两层阶梯（上层细金线框、下层 --ink 实底 --accent2 字外加一圈细线，h1 文字不变）；下面一整幅超现实地平线（SVG：落日、25 条放射线 480ms 逐条描出、透视线、地平线、一道长投影），原作悬在地平线上方、双金线画框、轻轻上下浮动（减少动态时不动）；首屏质感从和纸换天色；去掉斜带、倾斜标题和北斋原作；右下组合标签改成 Art Deco × Surrealism。英文页同步替换 alt 和图注。12 页 check（skill 700e0dd，含新的色面对比度和原作遮挡检查）0/0，baseline 无变化。另用 v1 预览把深红斜板挪回正文下面，check 报 3.48:1 FAIL，证明新探测生效。 | 主视觉原作：规则写“超现实主义没有公有领域原作，主视觉用生图提示词生成，不要拿装饰艺术的原作代替” → 首屏用装饰艺术原作（巴比耶《科莫湖》，1924，维基共享资源，公有领域），是 viki 选定的 v5 的样子（待确认；备选：按生图提示词生成一张超现实主视觉） |
| 2026-11-30 | 按规则修（图标，viki 在 iPhone 上发现）：首屏轮播的“试试这组风格”箭头 U+2197 在 iOS 上被渲染成蓝色方块 emoji。按 Unicode emoji-data.txt（Emoji=Yes）扫全站源文件、构建产物、hero.mjs/app.js、v1–v5 预览：只有这一个字符（另有 v1 预览的 U+2198）。改成 1.25px 细线内联 SVG（`.icon`，跟随文字颜色）；轮播左右箭头和语言提示条的关闭钮也换成同一套 SVG。→ ← ↓ × 不在 emoji 列表里，正文链接里的保留。性能：head 里的 Google Fonts 去掉已不用的 Bodoni Moda、Noto Serif SC 只留中文标题用的 900、JetBrains Mono 只留 400；首屏原作加 480 宽 webp，srcset 写实际宽度（800 那张是 569 宽）。WebKit + iPhone 15 模拟（不是真机）确认箭头是细线。12 页 check 0/0。 | 无 |
| 2026-11-30 | 改一个区块（工作台滚动，viki：第 3 步“滑动很难受”）：原因是页面里套了两个会滚动的框：代码提示词限高 320px 内部滚动（内容 1680px），右栏吸顶预览限高一屏、内部滚动并 overscroll-behavior: contain（内容 1082px），滚轮停在哪边就滚哪边。改成：提示词完整展开跟着页面走；吸顶区只放预览和一行说明（745px，一屏放得下），不再内部滚动；对比模式不吸顶。viki 定工作台里不要“认识这两个流派”和展签（图鉴里有），隐藏；桌面加“收起左栏 / 展开左栏”按钮，收起后预览居中占满。实测滚轮 18 格全部滚页面；两种宽度页面内 0 个滚动容器。12 页 check 0/0。 | 无 |
| 2026-11-30 | 改一个区块（滚动镜头，viki 同意上线首页）：按 skill 新规则把预览里的 v5 镜头搬进 style.css 和 app.js，中英文首页都有，三段见"动效"一节。按新规则把落定点收紧：工作台的幕和导语从 cover 85vh / 95vh 改到 60vh 以内，图鉴第一排从 entry 100% 改到 90%。同轮：接入 skill 新版（每个结构的滚动镜头、图标只用内联 SVG、emoji / 滚动溢出 / 一页一个滚动检查），用 mix.mjs 重新生成本文件（只多了镜头、图标、一页一个滚动几行，适用范围和迭代记录保留）；接入文案改写（全站中英文去 AI 味，SEO title、description 未动）。baseline 认可的变化：各页 H2/H3 文案，改版实录新增指向装饰艺术流派页的链接；已重存基线。 | 无 |
| 2026-11-30 | 改一个区块（长模块收起，viki 同意）：图鉴两组默认只露第一排（骨架 2 张；表皮桌面 3 张、窄屏 2 张），下面"展开全部 N 个流派 / 收起"；工作台第 ③ 步的代码提示词默认只露开头两行白话总结（约 4 行高），"展开完整代码 / 收起代码"，复制按钮收起时也复制全文。收起用 display:none 和固定高度加 overflow: clip，不产生内部滚动；按钮由 app.js 加，没有脚本时全部展开；`#plate-xxx` 链接会先展开所在的组。这推翻了之前"代码提示词保持展开"的决定（viki 最新意见）。同轮：进工作台的两扇幕从 --bg 改成 --ink 反相，交界换成 --accent2 双线，让幕看得见（viki 选的深色）。1440 / 390 下 main 里 0 个自己滚动的元素，收起展开后镜头照常。 | 无 |
| 2026-11-30 | 配合 skill 2a2864e 和 4b59105（镜头速度上限：每 px 滚动最多移动 1px，小元素用 cover 0% cover 45%，主视觉推近用 linear 或 ease-in；steps() 抖动按每步 ≤ 40px 算）：用 mix.mjs 重新生成，只有镜头几行的措辞变了。本站首页的镜头本来就是 linear，check 的 camera 项 0 提醒，页面不用改。 | 无 |
| 2026-11-30 | 改一组区块（图鉴以下的章节标题，v5 第一轮，viki："图鉴往下的目录和首页对应不起来"）：图鉴、从流派到网页、安装三个章节标题改沿中轴居中，h2 用 Poiret One，--accent2 细线框外加一圈细线（和首屏标题同一做法），章节之间的分隔从 1px 灰线换成 --accent2 3px 双线。图版、阅读卡片和安装区内容还是旧样式，后面几轮改（安装区的浅蓝终端框是下一轮）。 | 无 |
| 2026-11-30 | 改一组区块（图鉴卡片、阅读卡片、安装终端区，v5 第二轮，viki 看录屏问"图鉴卡片为什么不是 v5"）：三处都换成工作台混合器的面板语言：--surface 底、--accent2 单线框、内容沿中轴居中、标题 Poiret One、小标 Josefin Sans 字距 0.24em 大写、按钮 --ink 底 --accent2 字、悬停字距拉开；卡片悬停时外面再出一圈细线（outline-offset 6px，480ms）。图版的特征表改成单列居中（小标在上、内容在下），分组标题换 Poiret One、分隔线换金色。安装区终端框改成 --ink 底、金色细线、金色小标和复制按钮，"装好以后这样说"和"高级"的分隔线换金色。双线框仍只给章节标题，卡片平时只用单线。12 页 check 0/0，baseline 无变化。 | 无 |
| 2026-11-30 | 改一个区块（首屏张力，viki 同意按《生命力与张力》研究改，P1–P8）：首屏只留一条中轴力线：落日 → 原作 → 影子 → CTA。落日半径从 250 放大到 1000（手机 640），被画面左右裁切，标题和导语叠在天空和落日上（实测深蓝字和背后最差像素的对比度 6.71:1）；原作缩到 180px（手机 40vw）立在地平线上，不再挡住落日中心；影子从原作脚下沿中轴落向 CTA（太阳在正后方，光源一致），CTA 紧接在影子末端。25 条放射线长短（1900/1450）、粗细（3/1.4）交替，越近中轴越密越长，从中轴向两侧依次描出、间隔越来越长；透视线越近中轴越密。阶梯标题拉开层差（上层 0.5em，下层 1.18em）。镜头：先停 12vh，再 ease-in 推进到 100vh，停住；推进幅度 1.45（1.6 时 check 报边缘每 100px 移 129px）。首屏只剩原作浮动一处怠速动作。疏密（P7，先量后改）：改前三个章节上下留白都是 96/112px，首屏标题到导语 40px；改后标题到导语 24px，"从流派到网页" 64/80px（密），安装 144/160px（疏）。12 页 check 0 FAIL，4 条 contrast 提醒是文字叠在 SVG 上脚本算不了，已用像素实测确认。CTA 在 1440 和 390 都在 1.2 屏以内。 | 无 |
