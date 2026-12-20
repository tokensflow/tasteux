# 输出格式（手算时用）

`scripts/mix.mjs --lang zh` 按这份格式输出（不带 `--lang` 时输出英文版，节名见 SKILL.md）。没有 Node、需要手算时，照这里逐项填写。

## 1. 展签

一行：`主 · {主.name} {主.en}，副 · {副.name} {副.en}`；纯粹形态写 `{name} {en} 原样`。
再用一句话写出视觉主张，说清骨架和表皮各来自哪里。不要写"融合了 A 与 B 的精髓"这类空话。
然后两小段，分别介绍两个流派：先照抄 `intro`，再写一句"这次负责"（骨架：网格和标题字体；表皮：配色、质感和主视觉题材）。纯粹形态合成一段。

## 2. DESIGN.md

手算时可以省略 YAML 前言（mix.mjs 会生成 Google Stitch 格式的 token 前言），但要保留第一行之前的这三行，让 check.mjs 和下一轮迭代认得出组合：

```markdown
---
x-style-mix: "{主.id}+{副.id}"
---
# {主.name} × {副.name}（纯粹形态写 # {name} 原样）

## 主张
{一句话视觉主张}

## 适用范围
整个页面。（多页面网站逐个列出页面模板，每个写一个示例网址、管或不管、展示页还是阅读页，比如「- 隐私页 `/privacy/`：管，阅读页」；和首页共用一套外壳样式的页面默认算管，不管的写明原因。外壳和展品分开时，写明只管哪部分，再加一行：检查时排除：`.gallery`、`#preview`；只写展品本身，翻页、页码、标签这些控件属于外壳，不要一起排除）

## 色彩
:root {
  --bg: {副.palette.bg};
  --surface: {副.palette.surface};
  --ink: {副.palette.ink};
  --muted: {副.palette.muted};
  --line: {副.palette.line};
  --accent: {副.palette.accent};
  --on-accent: {副.palette.onAccent};
  （按 accentSlots 继续列出 --accent2、--accent3）
}
用法：{副.colorUsage}
只使用 accentSlots 个强调色；少于 3 个时按 `副.accentNames` 点名留下哪几个、裁掉的那个这次不用（比如构成主义 × 波普："--accent（红）、--accent2（黄）。波普的蓝（--accent3）这次不用"）

## 字体
- 标题：font-family: "{display.family}", {zh}；字重 {display.weight}；transform 为 uppercase 时写"全大写"，为 none 时不写；字距 {tracking}
- 正文：font-family: "{body.family}", {zh}；字重 {body.weight}
- 中文标题：拉丁标题字体没有中文字形，中文会落到回退字体，所以中文标题单独指定 700–900 字重，和拉丁标题的分量一致；字距不要用负值
- Google Fonts：{google}
- 加载：整站只用一种 font-display（推荐 swap），每个字体族只请求一次：在每个页面的 <head> 里用同一条 Google Fonts 链接加载，并 preconnect fonts.gstatic.com；不要在某个区块或懒加载的模块里再请求一次

## 布局
- 栅格：{grid}
- 规则：{rules，逐条}
- 规则后面加说明（跨流派时）：颜色词只表示角色；骨架要粗黑线而 --line 在 --bg 上不到 3:1 时，粗线改用 --ink（mixing.md 第 5 条）；骨架和表皮禁忌冲突时写出裁决（mixing.md 第 4 条）
- 窄屏（390px 左右的手机）：{structure.narrow}。旋转和叠压不能让内容超出屏幕
- 圆角：{radius}；边框：{border}；阴影：{shadow}；密度：{density}
- 按钮：{structure.button}

## 张力
按 mixing.md 第 11 条写：主导动作（主.structure.tension.source）、表皮带来的张力（副.tension，冲突时作唯一例外）、尺度（displayToBody 倍、中等块 ≤ 2、强调色 ≤ accentMax）、疏密、例外、不规整、镜头蓄推停、怠速最多一处。

## 页面类型
- 展示页（首页、落地页、作品或流派展示页）：用上面全部布局规则。
- 阅读页（文档、教程、关于、隐私、条款、文章）：色彩、字体、圆角、边框、按钮和展示页完全一样；{structure.reading}。正文单栏，每行 35–45 个汉字或 60–75 个字母，质感强度减半，主视觉和装饰不压正文。
- 导航和页脚全站一套：同样的条目、顺序和写法，只在各语言版本里翻译。

## 质感
{副.texture.desc}，强度 {计算后的强度}
强度是质感的浓淡（0–1），按观感理解：0.15 几乎看不见，0.3 能看出，0.5 明显，0.6 很重。不同质感换算成 CSS 不透明度时系数可以不同，以观感为准。质感层铺在页面底色上、正文下层，不进卡片，不压文字。强度上限由主流派的 textureCap 决定，比如极简主义最多 0.15，几乎看不见。

## 母题
{副.motifs}
母题首先用在主视觉和插图里。纯粹形态或没有冲突时，母题也可以做成界面上的单个图形（比如包豪斯的圆、方、三角），但不要铺成重复的底纹。有冲突时按 mixing.md 第 4 条只放进插图。

## 动效
{motion.desc}，{duration} {easing}。卡片、链接和图片的悬停：{motion.hover}；150–250ms，只动 transform 和颜色，:focus-visible 给同样的反馈；触屏没有悬停，按下的反馈放在 :active 上。用键盘快捷键触发的状态切换不加过渡，遵守 prefers-reduced-motion。展示页的首屏（或展示区）一打开就自己放一段进场，不等滚动，放完停住；访客不滚动也能看到页面活起来。减少动态效果时显示定格画面。只有超过约 1s 的进场或会循环的动画，才另配一个小的"播放动效"按钮和一行说明（设备要求减少动态效果，所以暂停了），按了才播放；1s 以内放完就停的进场直接显示最后一帧。所有动效挂在 html.motion 下面，不写进 @media (prefers-reduced-motion: no-preference)；后面照抄 mix.mjs 输出的动效开关脚本（十几行，放在 <head>）。
- 滚动镜头：按 `structure.motion.camera` 和 mixing.md 第 9 条写（写 cameraMove 和对应幅度，none 写不用），后面跟停稳、只动 transform/opacity、原作只缩放平移、减少动态效果时静止、overflow-x: clip 几条。

## 图标
图标一律用内联 SVG，不用能显示成 emoji 的字符（见 mixing.md 第 10 条）。

## 禁止
{主.structure.dont + 副.dont，逐条}

## 无障碍
- 正文与背景对比度 ≥ 4.5:1。
- 文字放在 --accent 上用 --on-accent。
- --accent2、--accent3 没有校验过文字对比度：在 --ink 和 --on-accent 里选对比度更高的那个；≥ 4.5:1 才放正文，3–4.5:1 只放 24px 以上或 18.7px 以上粗体的大字和图标，< 3:1 只做色块，不放文字。强调色直接当 --bg 上的文字色时也按这个分级。
- 焦点环 2px，颜色在 --ink 和 --accent 里选与所在背景对比度 ≥ 3:1 的那个。即使主流派禁止描边，焦点环也必须保留。
- 点按目标：手机上可点元素 ≥ 32×32px（按钮、导航、标签、图片出处链接、轮播圆点都算）；正文句子里的行内链接除外。
```

## 3. 写代码用的提示词

用一个代码块给出，让用户能直接贴进 Claude Code、Cursor、Codex 这类编程 agent；Lovable、v0、Bolt 这类建站工具可以上传 style-mix.zip 或从 GitHub 导入整个技能。内容是第 2 部分的压缩版：先一句话说明风格，再列出 CSS 变量、字体、布局规则和禁止项。用中文写，token 值保持原样。结尾加一句"不要使用渐变文字、默认玻璃卡片、通用圆角阴影卡片网格"。

## 4. 生图用的提示词

用英文写，因为生图模型对英文更稳定。格式：

```
{主题}, {副.medium}, palette of {副.colorWords}
（主题还是占位符时：{主题}, {副.medium}, {主.structure.composition}, palette of {副.colorWords}, featuring {副.motifsEn}）
Negative: {主.structure.negative + 副.negative，去重}
```

- 跨流派时，把 `composition` 里的 black 换成 dark（比如 black lines 写成 dark lines），具体颜色交给 palette of 那一段。
- 负向词只在和副流派的 `medium` 或 `motifsEn` 整词冲突时删除（curves 对 whiplash curves 删；symmetry 对 asymmetric 不删），不要凭联想删。
- 会被画成乱码文字的母题（题跋 inscription、书法 calligraphy、题签框 cartouche、字母 lettering、typography、剪报 newspaper、印章 stamp）不写进 featuring。负向词末尾加 `text, letters, calligraphy, watermark, signature`；媒介或构图本身就是字的（比如达达的剪报和混排字体），只加 `watermark, signature`。

- 有具体主题时，画面内容只听主题：不写 `{主.structure.composition}` 和 `featuring {副.motifsEn}`，只保留主题、`{副.medium}` 和 palette of 一段。否则不管画什么都会冒出同一片河岸和阳伞，构图也被拧成版面网格。只有主题还是占位符时，才用构图和母题起头。

用户没给主题时，按场景补一个具体主题（比如落地页就写这个产品的主视觉），不要写 "beautiful artwork" 这种空主题。只用流派名，不写艺术家名字。

## 5. 手算时还要补的几节

- 原作：副流派 `works` 非空时，DESIGN.md 在"母题"后面加"## 原作"，逐条列出作品、作者、年代、许可和出处，规则见 mixing.md 第 7 条。
- 界面框式：副流派 `frames` 非空时，列在"母题"一节末尾。
- 无障碍：加一行反相区块（--ink 底、--bg 字）的对比度。
- 生图提示词末尾加 `original composition, do not reproduce any famous artwork`。

## 6. 迭代记录

DESIGN.md 末尾固定是这一节，每轮加一行，不改旧行：

```markdown
## 迭代记录

| 日期 | 这一轮 | 偏离的规则 |
|---|---|---|
| 2026-11-27 | 生成：包豪斯 × 野兽派 | 无 |
| 2026-11-28 | 补建：页面现状对照规则 | 圆角 0 → 按钮 2px（待确认）；标题字体 Jost → Noto Serif SC（用户确认） |
| 2026-11-29 | 按规则修：首屏和导航 | 无 |
```

## 7. 没有 check.mjs 时的手查清单

在 1440px 和 390px 下各截首屏和改动区块，逐条写"通过"或"未通过 + 位置 + 原因"：

- 正文对比度 ≥ 4.5:1，大字 ≥ 3:1；强调色上的文字按"无障碍"的分级。
- 圆角、阴影、边框符合"布局"；没有渐变文字、玻璃卡片、通用圆角阴影卡片网格。
- 只用调色板里的颜色，强调色不超过规定的数量。
- 标题和正文是"字体"里的字体，中文标题字重 700–900。
- 390px 下没有横向滚动，可点元素不小于 32×32px（正文句子里的行内链接除外）。
- Tab 能看到 2px 焦点环；`prefers-reduced-motion` 下没有位移动效。
- 质感层在正文下层，主视觉图不压正文；质感平铺没有接缝（用 references/textures.css；自己写 feTurbulence 时要 stitchTiles="stitch"，滤镜区域设成 x=0 y=0 width=100% height=100%）。
- 按钮按"布局"里的按钮写法，没有立体斜面、双线边框和内阴影。
- 同一个字体族只用一种 font-display 加载一次。
- 多页面时：导航全站一样；阅读页没有斜带、倾斜标题这类展示页的招牌动作。
- 原作放在 `<figure data-original>` 里，没有滤镜和半透明，图注链接出处、写明许可。
- 深色区块只用 --ink 做底、--bg 做字。
- 迭代已有网站时：标题、meta、canonical、JSON-LD、h1–h3、链接、统计和广告代码没有变。
