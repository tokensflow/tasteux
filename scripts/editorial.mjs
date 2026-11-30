import { esc } from "../site/catalog.mjs";

export const schoolNotes = {
  bauhaus: {
    lede: "用模块网格、几何形和清晰的字体层级组织信息，再决定是否保留三原色。",
    subject: "一家独立书店",
    uses: ["书店、咖啡店或文化项目的落地页：把介绍、活动与预约入口放进有比例差异的模块。", "作品集与产品介绍：让标题、分隔线和图像共同建立层级，不依赖圆角卡片。"],
    caution: "几何形用来分组和标出导航，够用即可。长篇正文仍需舒服的行宽；换表皮后三原色可以替换，网格和字体层级保持不变。",
    mixes: [
      { s: "bauhaus", f: "fauvism", why: "保留模块布局与 Jost 标题，用野兽派的颜色增加情绪。质感仍受包豪斯上限约束，不让粗笔触影响阅读。" },
      { s: "bauhaus", f: "ukiyo-e", why: "让几何模块承载木版画式主视觉与配色。海浪和松枝留在插图里，不拿它们重画按钮与卡片。" },
    ],
    related: ["fauvism", "ukiyo-e", "memphis"],
  },
  memphis: {
    lede: "把撞色、错位与硬投影用于活动页面，正文仍按清楚的阅读层级排列。",
    subject: "一个周末创意市集",
    uses: ["创意市集、音乐活动与限定企划：用偏移模块和大标题建立活跃的入口。", "年轻品牌的短篇介绍页：把俏皮图形集中在主视觉与少量强调区块。"],
    caution: "不要把所有信息都做成争抢注意力的图形。密集表格、长篇说明和需要严肃决策的流程应优先保证扫描与阅读，少用错位。",
    mixes: [
      { s: "memphis", f: "fauvism", why: "错位布局、硬投影与野兽派用色一起强化活动气氛；正文仍放在稳定底色上，画面笔触只出现在背景和插图。" },
      { s: "bauhaus", f: "memphis", why: "想留下孟菲斯的颜色与母题，又不想让布局太跳，可以换成包豪斯骨架：排版全部按包豪斯网格，孟菲斯只提供颜色与几何母题。" },
    ],
    related: ["bauhaus", "fauvism", "art-deco"],
  },
  "art-deco": {
    lede: "用中轴、层叠和细线组织封面与分段节奏，适合剧场、展览和品牌故事页。",
    subject: "一场小剧场演出",
    uses: ["剧场、展览和文化活动页：把标题、日期与行动入口沿中轴组织，形成海报般的第一屏。", "精品旅宿或品牌故事页：用细线、留白与分段节奏代替通用阴影卡片。"],
    caution: "对称不能替代信息层级。装饰线应少而有目的；细体标题和窄字形不适合承担小字号说明，正文应使用流派库中的正文字体。",
    mixes: [
      { s: "art-deco", f: "dunhuang", why: "中轴与层叠保持装饰艺术的秩序，矿物色和壁画质感来自敦煌。母题作为插图使用，质感必须被骨架上限调淡。" },
      { s: "art-deco", f: "fauvism", why: "保留对称版面，改用更强烈的表皮颜色；不要因为更换色彩就让元素失去中轴关系。" },
    ],
    related: ["dunhuang", "bauhaus", "fauvism"],
  },
  "ukiyo-e": {
    lede: "把木版套色、轮廓线和风景母题带进主视觉，页面结构另选一副清楚的骨架。",
    subject: "一家旅行主题书店",
    uses: ["旅行、书店与文化主题页面：用风景插图建立气氛，把正文放在干净的色面上。", "海报与活动主视觉：以平涂、轮廓线和有限色彩表达主题，再补具体构图要求。"],
    caution: "浮世绘在这里不提供网页网格。不要把整页内容压在巨浪图片上，也不要让每个按钮都变成装饰图案；需要精确文字时，应在生成图片之后排字。",
    mixes: [
      { s: "minimalism", f: "ukiyo-e", why: "用极简主义的留白和单一焦点容纳一张主视觉；减少强调色和质感强度，把复杂性留给图像。" },
      { s: "bauhaus", f: "ukiyo-e", why: "用模块网格安排活动和图书信息，表皮提供木版画的颜色与主视觉。图像不改变模块的结构。" },
    ],
    related: ["bauhaus", "dunhuang", "art-deco"],
  },
  dunhuang: {
    lede: "借矿物色、壁面斑驳与飘带母题做文化主题页，正文区保持干净易读。",
    subject: "一个文化展览",
    uses: ["文化展览与专题页：以矿物色和单张壁画风格主视觉表达主题，信息区保持稳定。", "文创活动与图像创作：明确画面主体，把飘带、莲花等母题用于插图，而非正文背景。"],
    caution: "AI 图像只是风格示意，不应当作真实壁画或文物资料。斑驳质感不能覆盖文字，复杂母题也不能承担导航、按钮或图标的辨识任务。",
    mixes: [
      { s: "minimalism", f: "dunhuang", why: "当展览需要讲清大量内容时，用克制结构降低视觉负担；壁画质感由极简主义上限调淡。" },
      { s: "art-deco", f: "dunhuang", why: "需要海报式封面时，以中轴组织标题和入口，颜色与插图仍来自敦煌表皮。" },
    ],
    related: ["art-deco", "ukiyo-e", "bauhaus"],
  },
  fauvism: {
    lede: "用强烈的色块与笔触表达情绪，版面交给另一副有规则的骨架。",
    subject: "一家咖啡店",
    uses: ["咖啡店、艺术活动与短篇品牌页：用强烈的配色识别入口和分组，不靠写实图片建立气氛。", "情绪鲜明的海报主视觉：给定具体主体，让色彩关系比写实光影更突出。"],
    caution: "野兽派只提供颜色、质感和插图，版面由骨架决定。强烈的颜色集中用在强调位，数量由骨架决定；文字仍需按背景检查对比度。",
    mixes: [
      { s: "bauhaus", f: "fauvism", why: "这是首页轮播的第一组：几何网格提供秩序，野兽派负责颜色与主视觉。可以单独换表皮，观察布局和字体保持不变。" },
      { s: "minimalism", f: "fauvism", why: "只保留一个强调色与更淡的质感，让原本浓烈的表皮变得克制；调色板本身不改，也不额外加灰。" },
    ],
    related: ["bauhaus", "memphis", "art-deco"],
  },
};

export function guideBody(byId) {
  const S = byId.bauhaus;
  const F = byId.fauvism;
  const example = `请用${S.name}的结构 × ${F.name}的色彩与质感，为一家独立书店实现响应式落地页。\n保留已有技术栈和真实业务文案。\n按我接下来提供的 DESIGN.md 设置布局、字体和 CSS 变量。\n不要把主视觉压在正文下面；保留焦点环，并检查正文与按钮的对比度。`;
  return `<article>
    <header class="article-head"><p class="article-kicker">使用教程 · 网页设计与 AI 提示词</p><h1>如何把艺术流派变成网页设计与 AI 提示词</h1><p class="article-lede">先选负责排版的骨架，再选负责颜色的表皮。用对比预览确认两者的分工，再把规则复制给代码工具或生图工具。</p><a class="btn" href="/#mix=bauhaus+fauvism">从包豪斯 × 野兽派开始</a></header>
    <div class="article-body">
      <section><h2>工具的范围</h2><p>流派混合把艺术流派的特征整理成网页设计规则。工作台只在浏览器里生成提示词和文件，不调用任何模型；结果可以贴给 Claude Code、Cursor、v0 或支持英文提示词的生图工具。</p><p>骨架负责布局、字体、圆角、边框、阴影和动效；表皮负责调色板、质感、母题和生图媒介。每个维度只归一方，两套风格不取平均。</p></section>
      <section><h2>1. 选骨架：确定信息怎样排列</h2><p>在<a href="/#workbench">工作台</a>的黑白线框里比较网格、对角、中轴和模块关系。先不要被颜色吸引：你的页面是短篇品牌介绍、活动落地页，还是需要清楚分组的信息页？</p><p><a href="/schools/bauhaus/">包豪斯</a>用模块组织信息，<a href="/schools/memphis/">孟菲斯</a>更偏错位和俏皮，<a href="/schools/art-deco/">装饰艺术</a>强调中轴与层叠。这里的骨架只描述网页设计规则，不概括整段艺术史。</p></section>
      <section><h2>2. 选表皮：确定颜色与画面</h2><p>在主视觉卡片中选择颜色、笔触和题材。<a href="/schools/fauvism/">野兽派</a>让颜色表达情绪，<a href="/schools/ukiyo-e/">浮世绘</a>提供木版套色的画面，<a href="/schools/dunhuang/">敦煌壁画</a>提供矿物色和壁面质感。</p><p>浮世绘和野兽派在本工具里只做表皮，没有自己的网页布局。需要单独使用它们时，可以借极简主义的骨架；不能把“浮世绘 × 野兽派”当成两副可互换的骨架。敦煌壁画两边都能当：做骨架时是横向分栏的通栏横带，做表皮时只提供颜色和质感。</p></section>
      <section><h2>3. 打开对比预览，确认改了哪一层</h2><p>先只换一个维度，再打开“对比本次改动”。换骨架时，布局和字体应改变；换表皮时，配色和主视觉应改变，但骨架的布局规则不变。</p><p>部分颜色和质感会受骨架约束：强调色只取前 accentSlots 个，质感强度取表皮 level 与骨架 textureCap 的较小值。所以表皮的强烈效果可能被调淡。</p></section>
      <section><h2>例子：包豪斯 × 野兽派如何分工</h2><dl class="article-facts"><dt>骨架</dt><dd>${esc(S.structure.grid)}</dd><dt>字体</dt><dd>标题 ${esc(S.structure.type.display.family)}；正文 ${esc(S.structure.type.body.family)}</dd><dt>配色</dt><dd>${esc(F.colorUsage)}</dd><dt>强调色</dt><dd>${S.structure.accentSlots} 个，由包豪斯决定</dd><dt>质感</dt><dd>${esc(F.texture.desc)}；${F.texture.level} 被骨架上限 ${S.structure.textureCap} 限制为 ${Math.min(F.texture.level, S.structure.textureCap)}</dd></dl><p>骨架规则中的“黑线”“白格”等词表示角色，不要求保留原骨架颜色。混合时线条用表皮的 line，文字用 ink，底色用 bg。母题与布局冲突时，母题只留在插图里。</p></section>
      <section><h2>4. 把规则复制给代码工具</h2><ol><li>选择“写代码用”标签，复制完整提示词；已有项目时说明技术栈、页面用途和真实文案。</li><li>需要继续迭代或让多个工具共享规则时，下载 DESIGN.md，把它作为这次页面设计的依据。</li><li>让代码工具实现页面后，检查布局和字体是否来自骨架、颜色是否来自表皮，不要只看“像不像某个画派”。</li></ol><pre>${esc(example)}</pre><p>工作台的完整提示词包含实际 CSS 变量、字体、布局规则和禁忌。这里的简短示例用来说明提问方式，不替代完整规则。</p></section>
      <section><h2>5. 需要图片时，复制生图提示词</h2><p>切到“生图用”，在“画面主题”中填写具体主体与场景，再复制英文提示词。只写“好看的艺术图片”无法交代你要画什么。</p><p>例如把主题写成 <code>a quiet independent bookstore on a rainy evening, books visible through the window</code>。流派名、媒介、构图、配色与母题由组合补充；不要增加艺术家名字，也不要让图像承担需要精确排版的文字。</p><p>生成后检查文字、数字与水印。网站中的主视觉也是 AI 生成的风格示意，不是历史原作；需要艺术史或文物资料时，应另查可靠来源。</p></section>
      <section><h2>下载 HTML、DESIGN.md 还是安装技能</h2><p>“下载书店示例 .html”适合先拿到可打开的参考页面：主视觉内嵌，布局已经落地，但书店文案只是演示，需要改成你的内容。Google Fonts 仍需联网，离线会回退到系统字体。</p><p>“下载 DESIGN.md”适合在现有项目里使用，不要求替换已有框架。想让 Agent 每次按同一份流派库工作，可以到<a href="/#install">安装区</a>选择工具，按页面指令安装三个技能文件；本工具生成提示词不需要 API key，外部模型的账号与费用由对应服务决定。</p></section>
      <section><h2>交付前的检查清单</h2><ul><li>信息层级清楚：标题、正文和行动入口不争抢注意力。</li><li>手机没有横向溢出，正文行宽与字号可读。</li><li>质感只在底色上，主视觉单独占位、不作为正文底图。</li><li>正文与背景对比度至少 4.5:1；强调色上的文字按实际配对检查。</li><li>键盘焦点可见，按钮有反馈，动效尊重 prefers-reduced-motion。</li><li>代码工具没有擅自加入骨架不允许的圆角、阴影或布局。</li></ul></section>
      <section><h2>继续探索</h2><div class="related-links"><a href="/schools/bauhaus/">包豪斯网页设计</a><a href="/schools/fauvism/">野兽派配色与提示词</a><a href="/schools/ukiyo-e/">浮世绘主视觉与提示词</a></div><p class="article-provenance">本教程说明本项目的设计转译与使用方式。具体参数来自<a href="/skill/schools.json">流派库</a>，维度归属、质感上限和禁忌处理以<a href="/skill/references/mixing.md">混合规则</a>为准。</p><p>想知道规则和流派什么时候更新？在 GitHub 上关注<a href="https://github.com/tokensflow/tasteux">仓库</a>的版本发布：Watch → Custom → Releases。</p></section>
    </div>
  </article>`;
}

// 隐私政策正文。联系方式和关于页一致：只用 GitHub Issues。
export const PRIVACY_UPDATED = "2026-11-27";
export function privacyBody() {
  return `<article>
    <header class="article-head"><p class="article-kicker">隐私政策 · 更新于 <time datetime="${PRIVACY_UPDATED}">${PRIVACY_UPDATED}</time></p><h1>隐私政策</h1><p class="article-lede">流派混合不需要注册，也不收集你在工作台里的选择。下面写清楚访问本站时，哪些数据会经过谁。</p></header>
    <div class="article-body">
      <section><h2>工作台不上传任何东西</h2><p>选骨架、选表皮、生成提示词和 DESIGN.md，全部在你的浏览器里计算，不调用任何模型，也不发到我们的服务器。分享链接里的组合写在网址的 <code>#</code> 后面，这一段不会随请求发给服务器。</p><p>本站自己不设 Cookie，不用 localStorage，也没有装访问统计。点"复制"时，浏览器只把文字写进你的剪贴板。</p></section>
      <section><h2>托管：Cloudflare</h2><p>网站托管在 Cloudflare。和所有网站一样，每次请求都会让 Cloudflare 看到你的 IP 地址、浏览器标识和访问的网址，用于送达页面、缓存和防御攻击。Cloudflare 如何处理这些数据，见 <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare 隐私政策</a>。</p></section>
      <section><h2>字体：Google Fonts</h2><p>页面和预览用到的字体从 Google Fonts 加载，你的浏览器会直接向 Google 的服务器请求字体文件，Google 因此会看到你的 IP 地址。见 <a href="https://policies.google.com/privacy">Google 隐私权政策</a>。</p></section>
      <section id="ads"><h2>广告：Google AdSense</h2><p>本站用 Google AdSense 展示广告来维持运营，工具和 Skill 本身免费。广告只放在固定位置（首页图鉴中间、页脚上方），每一处都标着「广告」；首屏和工作台不放广告。每个页面都会加载 Google 的广告脚本（<code>adsbygoogle.js</code>），Google 及其合作伙伴可能使用 Cookie 和类似技术，根据你访问本站和其他网站的记录投放广告，并统计广告的展示和点击。这些数据由 Google 处理，我们看不到你个人的记录。</p><p>你可以在 <a href="https://adssettings.google.com/">Google 广告设置</a>里关闭个性化广告，也可以在 <a href="https://www.aboutads.info/choices/">aboutads.info</a> 关闭第三方供应商的个性化广告 Cookie。Google 怎样使用合作网站上的数据，见 <a href="https://policies.google.com/technologies/partner-sites">这一页</a>。</p><p>来自欧洲经济区、英国和瑞士的访客，会先看到 Google 认证的同意提示，选择是否允许个性化广告；不同意时只显示非个性化或有限广告。之后想改主意：同意提示加载后，下面会出现「更改广告同意设置」按钮；也可以清除浏览器里 tasteux.com 的 Cookie，下次访问时会再问一次。</p><p><button class="btn" type="button" id="ad-consent" hidden>更改广告同意设置</button></p><script>(function () { var b = document.getElementById("ad-consent"); window.googlefc = window.googlefc || {}; window.googlefc.callbackQueue = window.googlefc.callbackQueue || []; window.googlefc.callbackQueue.push({ CONSENT_API_READY: function () { b.hidden = false; b.onclick = function () { window.googlefc.showRevocationMessage(); }; } }); })();</script></section>
      <section><h2>安装 Skill</h2><p>用 <code>npx skills add</code> 安装时，文件从 GitHub 下载；用 curl 或 ZIP 安装时，文件从本站下载，只留下上面说的 Cloudflare 访问记录。装好以后，Skill 在你自己的电脑上运行，不会把你的项目或对话发给我们。</p></section>
      <section><h2>图片</h2><p>首页和图鉴里的原作是公有领域作品，图片文件放在本站，不从博物馆网站加载。图注里的馆藏链接只有你点击时才会打开。</p></section>
      <section id="contact"><h2>联系我们</h2><p>对这份政策或你的数据有疑问，请在 <a href="https://github.com/tokensflow/tasteux/issues">GitHub Issues</a> 里提，本站由 <a href="/about/">tokensflow</a> 维护。我们不通过邮件联系。</p></section>
      <section><h2>政策变更</h2><p>这份政策有改动时，会更新本页顶部的日期。</p></section>
    </div>
  </article>`;
}

// 英文首页正文（/en/）。工作台界面暂时只有中文，这里讲清楚概念并给出安装方式。
// 改版实录：tasteux.com 自己用 Style Mix 改版的过程，也是定制服务的第一个案例。事实以 DESIGN.md 的迭代记录为准；不写私人信息、内部提交号和对话链接。
export const REDESIGN = "/guides/tasteux-redesign/";
const shot = (src, alt, caption, w, h) => `<figure class="case-shot"><img src="/redesign/${src}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`;
const pair = (a, b) => `<div class="case-pair">${a}${b}</div>`;
export function redesignBody() {
  return `<article>
    <header class="article-head"><p class="article-kicker">改版实录 · 第一个案例</p><h1>tasteux.com 改版实录：用 Style Mix 改自己的官网</h1><p class="article-lede">四天里，这个网站从“极简 × 水墨”换成了“构成主义 × 浮世绘”。每一步都用自己的 skill 做、用它自带的检查验收。这篇记下我们怎么选、怎么改、哪里被评审挑出了毛病。</p><a class="btn" href="/#mix=constructivism+ukiyo-e">在工作台打开这一组</a></header>
    <div class="article-body">
      <section><h2>起点：极简 × 水墨，被否掉了</h2><p>第一版官网没有刻意选风格。按 skill 的流程补写 DESIGN.md 时，我们把现有样式和 24 个流派逐个比对，最接近的是“极简主义 × 水墨”：米白底、宋体大标题、一点印章红。</p><p>结论很直接：太俗套。这类样子在中文设计工具里很常见，放进一排同类网站里认不出来。一个卖“风格”的工具，自己的门面不能是最安全的那一种。</p>${pair(shot("before-1440", "改版前的首页：米白底、宋体大标题、AI 生成的读书人插图", "改版前，1440 宽。", 1200, 750), shot("before-390", "改版前的手机首页", "改版前，390 宽。", 600, 1298))}</section>
      <section><h2>先看原作，再动手</h2><p>换方向之前，我们先下载了 20 件公有领域原作，来自芝加哥艺术博物馆的开放图库和维基共享资源：北斋、广重、利西茨基、马列维奇、蒙德里安、修拉、慕夏、敦煌莫高窟第 428 窟等。并排看完，有四点和我们原来的做法不一样：</p><ul><li><b>一个主导动作。</b>好作品只有一个大动作：北斋的浪、利西茨基插进白圆的红楔子。其余元素都服从它。</li><li><b>颜色很少。</b>利西茨基只有奶白、黑、红；蒙德里安的彩色面积不到一成。</li><li><b>尺度反差大。</b>一个巨大的元素配许多很小的元素，中间不放中等大小的东西。</li><li><b>底色都不是白。</b>暖灰、绢黄、土红墙，没有一张是干净的白。</li></ul><p>同时也看清了我们自己的问题：官网上 24 张 AI 插图主题都是“一个人在读书”，有几张几乎是名作加几本书。这是在仿名作，不是在学流派。</p></section>
      <section><h2>三个方向</h2><p>用工作台各混了一组做首屏方向稿，每组只回答一个问题：这个外壳能不能一眼认出来。</p>${shot("direction-a", "方向 A：构成主义 × 浮世绘，倾斜大标题、普鲁士蓝斜带和朱红细线", "A　构成主义 × 浮世绘：一条斜带把视线推向按钮。", 1200, 750)}${shot("direction-b", "方向 B：风格派 × 敦煌壁画，粗黑线分格加土红和石青色块", "B　风格派 × 敦煌：粗黑线分格，色块太多，主次不清。", 1200, 650)}${shot("direction-c", "方向 C：至上主义 × 青绿山水，几块几何形漂浮在米色底上", "C　至上主义 × 青绿山水：几何块各自倾斜，没有共同的方向。", 1200, 750)}<p>按原作里看到的“一个主导动作”，A 最接近；B 和 C 元素太多。我们选了 A，并且做减法：只留一条斜带、一个大标题、一张原作，彩色面积不超过一成。方向稿里那张 AI 浪花加书本的图，换成了北斋《神奈川冲浪里》的原作，图注写明芝加哥艺术博物馆藏、CC0。</p></section>
      <section><h2>骨架和表皮各管什么</h2><p>这套外壳的每一项只归一个流派管，不取平均：</p><ul><li><b>构成主义是骨架：</b>斜向网格，标题沿 −8° 倾斜（手机上 −4°）；Oswald 全大写窄体标题、PT Sans 正文；直角，没有圆角和阴影；3–5 px 粗线分隔；按钮是实心色块加一个黑色箭头块。</li><li><b>浮世绘是表皮：</b>普鲁士蓝做大面积和按钮，朱红只用在小块和细线上，赭黄做次级底；底色是和纸色，带一层淡淡的纸纹；配图用原作，图注写出处。</li></ul><p>工作台本身按“反相区块”的规则做：深蓝底、米色字，不另造调色板以外的颜色。教程、关于、隐私这类阅读页用同一套颜色和字体，但不放斜带、标题不倾斜，正文单栏，纸纹减半。</p>${pair(shot("after-zh-1440", "改版后的首页：倾斜的大标题、普鲁士蓝斜带和北斋原作", "改版后，1440 宽。", 1200, 750), shot("after-zh-390", "改版后的手机首页", "改版后，390 宽。", 600, 1298))}</section>
      <section><h2>skill 和官网怎么互相约束</h2><p>官网的 DESIGN.md 不是手写的，是 skill 按“构成主义 × 浮世绘”生成的，项目只在后面加了自己的适用范围表和迭代记录。改版按 skill 里“迭代已有网站”的规矩来：</p><ul><li>以 DESIGN.md 为准，一轮只改一件事：一个区块、一个模板，或一条规则。</li><li>改风格的轮次不动 SEO、文案、统计和广告代码。</li><li>每轮都跑检查，在 1440 和 390 两个宽度截图，再在迭代记录里写一行。</li></ul><p>约束是双向的。官网改版时撞到的问题会回到 skill：检查脚本把没用到的字重当成“字体没加载”、把每次都变的广告 iframe 网址当成内容变化，这两处误报都在 skill 里修了；看过敦煌壁画的横向分带后，敦煌从“只做表皮”变成也能当骨架；至上主义的倾斜角、风格派的彩色面积、生图提示词不复刻名作构图，也都按原作改了数据。反过来，skill 每加一条新规则（无缝纹理、页面类型、按钮写法、字体加载、手机点按目标至少 32 px），官网就重新生成 DESIGN.md，再一轮一轮改到符合。现在工作台的导出直接调用 skill 的同一份代码，网页上导出的和 Agent 里生成的逐字一致。</p></section>
      <section><h2>check.mjs 怎么验收</h2><p>skill 自带一个浏览器检查脚本。每一轮把所有页面模板（现在是中英文共 12 个示例页）一起交给它，它在 1440 和 390 两个宽度打开每一页，对照 DESIGN.md 查：</p><ul><li>正文和按钮的对比度；</li><li>圆角、阴影、调色板以外的颜色；</li><li>声明的字体有没有真的加载；</li><li>有没有横向溢出、点按目标够不够大；</li><li>全站导航是不是同一套。</li></ul><p>它还会存一份基线，记下每页的标题、meta、结构化数据、链接和脚本。改风格时这些东西变了就报错，只有确认是有意改的，才保存新基线。展示其他组合的区域（轮播、图鉴、工作台预览）不归外壳管，在 DESIGN.md 里写明排除。</p><p>检查只管能量化的东西。质感、母题和整体观感，还是要看它每轮留下的首屏和整页截图。</p></section>
      <section><h2>两轮用户视角评审</h2><p>检查全过不等于好用。改版第一天结束时，我们请了两位没参与开发的评审，以第一次来的访客身份，在桌面和手机上把全站走一遍，只提问题、不改代码。</p><p><b>第一轮</b>觉得首屏的浮世绘配构成主义斜带“像展览图录”，不像常见的 AI 工具站；同时挑出十处显得廉价的地方。按轻重，我们改了：</p><ul><li>纸纹平铺有竖向接缝，换成无缝纹理；</li><li>Oswald 滚到图鉴才加载，标题中途换字体，改成首屏就加载；</li><li>子页面导航和首页不一样，统一成一套；教程、关于、隐私改成单栏阅读页；</li><li>粗框按钮像老系统，改成实心色块加箭头块；</li><li>隐私页还写着广告“计划中”，改成如实说明；</li><li>工作台默认组合和首屏不一致，统一成构成主义 × 浮世绘；安装区只留一个主入口；手机点按目标全部放大到 32 px。</li></ul><p><b>第二轮</b>先独立判断，再和第一轮对照，补上第一轮漏掉的：</p><ul><li>桌面的预览不吸顶，点“随机一组”看不到变化；手机上预览又占了半屏。改成桌面吸顶、手机压缩。</li><li>24 种表皮挤在一条没有箭头的横向滚动里，桌面改成按三组平铺的网格。</li><li>教程说敦煌只能当表皮，英文页说导出是英文，两处都不对，改正。</li><li>流派页看不到这个流派自己的网页长什么样，每页加了一张示例书店页。</li><li>超现实和波普的代表作还在版权期，原来用没图注的 AI 图顶替，现在写明是 AI 风格示意。</li></ul><p>两轮也有分歧：第二轮建议别把第 3 步的代码收起来，因为开发者正是看到代码才想装；骨架缩略图也不该上色，“黑白骨架、彩色表皮”就是这个工具的核心。这两条我们照做：代码保持展开，骨架换成黑白几何线框。</p></section>
      <section><h2>你也可以这样做</h2><p>同样的流程可以用在任何已有网站上：先让 skill 按现有样式写出 DESIGN.md，看清自己现在像什么；看几件原作再定方向；然后一轮改一件事，每轮过检查、留截图。</p><div class="related-links"><a href="/guides/art-movement-web-design/">使用教程：从流派到 AI 提示词</a><a href="/custom/">请我们替你做</a><a href="/schools/ukiyo-e/">浮世绘网页设计</a></div></section>
    </div>
  </article>`;
}

// 定制服务页。价格、折扣和联系方式按 viki 2026-11-30 的决定（变现调研第 7、8 节）；满 3 单后删掉 LAUNCH 那一行。
export const INQUIRY = "https://github.com/tokensflow/tasteux/issues/new?template=commission.yml";
export function customBody() {
  const book = (label) => `<p><a class="btn" href="${INQUIRY}">${label}</a></p>`;
  return `<article>
    <header class="article-head"><p class="article-kicker" lang="en">COMMISSIONS</p><h1>我们替你混一套。</h1><p class="article-lede">你说产品和想要的感觉，我们选两个流派分工，交回一份 DESIGN.md 和能直接用的提示词；需要的话，首页也一起做好。</p><a class="btn" href="#brief">看两档价格</a></header>
    <div class="article-body">
      <section id="brief"><p class="article-kicker" lang="en">01 BRIEF</p><h2>风格方案　¥1,200</h2><p>两个候选组合，你选一个，三个工作日交付全套规则。</p><ul><li>DESIGN.md</li><li>代码提示词</li><li>3 条插图提示词</li><li>1 张效果示意图</li><li>换 1 次组合，2 轮修改</li></ul><p class="price-note">首批案例价 ¥960，限前 3 单，需同意把作品放到官网当案例。全款预付。</p>${book("预约风格方案")}</section>
      <section id="build"><p class="article-kicker" lang="en">02 BUILD</p><h2>首页落地　¥4,800</h2><p>在风格方案之上，把首页做出来，桌面和手机两个宽度都过检查。</p><ul><li>风格方案的全部</li><li>首页源码</li><li>1440 和 390 截图</li><li>检查报告</li><li>2 轮修改</li><li>10 个工作日</li></ul><p class="price-note">首批案例价 ¥3,840，限前 3 单，需同意把作品放到官网当案例。先付 50% 定金，验收后付尾款。</p>${book("预约首页落地")}</section>
      <section id="process"><p class="article-kicker" lang="en">03 PROCESS</p><h2>四步，没有隐藏环节</h2><p>开一个询价 Issue 说明产品，在评论里确认需求，付款开工，交付后按约定次数修改。</p>${book("开一个询价 Issue")}</section>
      <section id="case"><p class="article-kicker" lang="en">04 CASE</p><h2>tasteux.com：构成主义 × 浮世绘</h2><p>构成主义管排版和节奏，浮世绘管颜色和画面，原作和生成的页面并排放。</p><p><a class="btn" href="${REDESIGN}">看改版实录</a></p></section>
      <section id="terms"><p class="article-kicker" lang="en">05 TERMS</p><h2>先说清楚</h2><p>不复刻某个品牌或某件名作；插图只用公有领域原作或生成图，并写明来源；交付后的设计归你，可以商用；skill 一直免费，不买服务也能自己做。</p><p><a class="btn" href="/#install">免费安装 skill</a></p></section>
      <section id="contact"><p class="article-kicker" lang="en">06 CONTACT</p><h2>每月两单</h2><p>在 GitHub 开一个询价 Issue，写明产品、链接和想要的感觉，两个工作日内回复。Issue 是公开的，机密资料下单后私信沟通。国内可开普通发票；海外用 PayPal 付款。</p>${book("在 GitHub 开询价 Issue")}</section>
    </div>
  </article>`;
}

// 关于页。署名和联系方式由 viki 定：tokensflow，只用 GitHub Issues，不放邮箱。
export const ISSUES = "https://github.com/tokensflow/tasteux/issues";
export const REPO = "https://github.com/tokensflow/tasteux";
export const ABOUT_UPDATED = "2026-11-27";
export function aboutBody(data) {
  const skeletons = data.schools.filter((s) => s.roles.includes("structure")).length;
  return `<article>
    <header class="article-head"><p class="article-kicker">关于 · 更新于 <time datetime="${ABOUT_UPDATED}">${ABOUT_UPDATED}</time></p><h1>关于 tasteux 和流派混合</h1><p class="article-lede">tasteux 做和审美有关的设计工具。流派混合（Style Mix）是 tasteux 的第一个产品：把两个艺术流派混成一套网页风格：一个管骨架，一个管表皮，规则固定。它是一个网页工具，也是一个可以装进 Claude Code、Codex 的 Agent Skill。</p><a class="btn" href="${ISSUES}">在 GitHub 上提问题</a></header>
    <div class="article-body">
      <section><h2>谁在做</h2><p>tasteux 由 <a href="https://github.com/tokensflow">tokensflow</a> 制作和维护，网站就是 tasteux.com。Agent Skill 的名字仍叫 style-mix，安装命令不变。网站和 Skill 的全部源码公开在 <a href="${REPO}">GitHub 仓库 tokensflow/tasteux</a>。</p></section>
      <section><h2>规则从哪里来</h2><p>${data.schools.length} 个流派的颜色、字体、版式规则和禁忌都写在同一份数据文件 <a href="/skill/schools.json">schools.json</a> 里，其中 ${skeletons} 个能当骨架。混合方法写在 <a href="/skill/references/mixing.md">mixing.md</a>：每一项只归一个流派管，不取平均。</p><p>每个流派旁边放的原作都是公有领域作品，图注写明作者、年代、收藏方和许可。我们学的是流派的规则，不复刻名作构图；生图提示词只写流派名，不写艺术家名字。</p><p>本站自己也按这套规则做：外壳是构成主义 × 浮世绘，每次改版都用 Skill 自带的浏览器检查在 1440 和 390 两个宽度验收。</p></section>
      <section><h2>收费吗</h2><p>工具和 Skill 都免费。网站用 Google AdSense 展示广告来维持运营，数据怎么处理见<a href="/privacy/">隐私政策</a>。</p></section>
      <section id="contact"><h2>联系我们</h2><p>问题、建议、流派数据的错误，或者原作出处和许可有疑问，都请在 <a href="${ISSUES}">GitHub Issues</a> 里提。我们不通过邮件联系。</p></section>
    </div>
  </article>`;
}
