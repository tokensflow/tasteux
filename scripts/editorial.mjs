import { esc } from "../site/catalog.mjs";

export const schoolNotes = {
  bauhaus: {
    lede: "用严谨的模块网格、粗黑分栏线和几何字形立起版面骨架，至于三原色留不留，全看你配哪一层表皮。",
    subject: "一家独立书店",
    uses: ["书店、咖啡馆或展览落地页：把简介、活动排期和预约入口切进大小错落的矩形模块里，一眼就能扫清结构。", "设计师作品集与产品主页：靠字号反差、粗黑分隔线和色块分出主次，不用满屏堆圆角卡片。"],
    caution: "圆、方、三角只用来分组和点明视线入口，别当成贴纸到处撒。遇到长文还是要给足舒服的行宽；换上别的表皮后，红黄蓝三原色会退场，但 12 栏网格和字号阶梯纹丝不动。",
    mixes: [
      { s: "bauhaus", f: "fauvism", why: "包豪斯的模块网格和 Jost 标题镇住阵脚，野兽派的浓烈撞色负责抓人。包豪斯的质感上限会把粗笔触压淡，不怕底纹抢了正文的戏。" },
      { s: "bauhaus", f: "ukiyo-e", why: "硬朗的现代主义网格里，镶进江户木版画的靛蓝、朱红与浮世绘插图。海浪和松枝只待在画框里，不去把按钮和卡片也画成古典花边。" },
    ],
    related: ["fauvism", "ukiyo-e", "memphis"],
  },
  memphis: {
    lede: "故意拧歪的卡片、粗黑描边和无模糊硬投影，天生适合热闹的活动页；但闹归闹，正文照样要好读。",
    subject: "一个周末创意市集",
    uses: ["周末市集、演出与快闪企划：用错位卡片、波浪线和大字标题，一进页面就把热闹劲儿立住。", "年轻品牌的短平快介绍页：把俏皮的几何碎片集中在首屏和几个重点模块，别处留出喘气的地方。"],
    caution: "别让满屏元素同时扯着嗓子喊。碰到价格表、长文说明或结账表单，先把倾斜收一收，让视线能顺顺当当地扫完。",
    mixes: [
      { s: "memphis", f: "fauvism", why: "错位卡片和硬投影碰上野兽派的生猛撞色，现场感拉满。正文依然稳稳落在浅色底板上，粗笔触只留给背景和插画。" },
      { s: "bauhaus", f: "memphis", why: "想要孟菲斯那股糖果撞色和波浪母题，又怕版面太跳？把骨架换成包豪斯，所有模块立刻归位对齐，只留孟菲斯的色彩在网格里撒欢。" },
    ],
    related: ["bauhaus", "fauvism", "art-deco"],
  },
  "art-deco": {
    lede: "严整的中轴对称、阶梯式收束和双层金色细线，自带剧院海报与精装画册的仪式感。",
    subject: "一场小剧场演出",
    uses: ["剧场演出、特展与文化活动页：把大标题、展期和购票按钮钉死在中轴线上，第一屏就像一张立在剧院门口的海报。", "精品酒店、酒庄或品牌故事页：用双层细线外框、放射折线和从容的留白撑起气场，彻底告别千篇一律的圆角阴影卡片。"],
    caution: "把所有东西居中不代表就有排版层级。金色装饰线贵精不贵多；修长的几何标题字只适合大号展示，一旦缩成小字说明就会糊成一团，正文务必切回正文字体。",
    mixes: [
      { s: "art-deco", f: "dunhuang", why: "装饰艺术的双线中轴稳住礼仪感，敦煌壁画送来土红、石青与赭黄。原本粗粝的泥壁质感被骨架压薄，只留一点温润的矿物颗粒感。" },
      { s: "art-deco", f: "fauvism", why: "对称规整的礼服骨架，突然换上一身野兽派的高饱和撞色。越是颜色生猛，中轴线和字距就越不能松。" },
    ],
    related: ["dunhuang", "bauhaus", "fauvism"],
  },
  "ukiyo-e": {
    lede: "用江户木版画的普鲁士蓝、朱印红和细黑骨线来定色调与插图，版面结构则借一副干净的骨架。",
    subject: "一家旅行主题书店",
    uses: ["书店、旅宿与风物志页面：让一幅木版套色风景先把气韵立起来，正文安安静静地排在和纸色底板上。", "展演海报与专题头图：用平涂色面、墨骨线和天空拭晕来出图，省掉写实照片的琐碎。"],
    caution: "浮世绘在这套工具里只做表皮，不提供分栏网格。千万别拿一张巨浪大图当整页底图、把字全叠在浪花上；也别把每个按钮都描成云纹。需要准确排字的地方，交给 HTML，别让生图模型硬画汉字。",
    mixes: [
      { s: "minimalism", f: "ukiyo-e", why: "极简骨架只留单栏和温和的纸感，把整页的视觉重心全让给那张木版画主视觉，疏朗又耐看。" },
      { s: "bauhaus", f: "ukiyo-e", why: "包豪斯用利落的几何格把书目和活动码齐，浮世绘给它染上靛蓝、赭黄与和纸底色，刚硬与温润刚好互补。" },
    ],
    related: ["bauhaus", "dunhuang", "art-deco"],
  },
  dunhuang: {
    lede: "既能用横向通栏长卷当骨架，也能单取土红、石青、石绿和泥壁肌理当表皮，适合展览与文化专题。",
    subject: "一个文化展览",
    uses: ["展览专题与博物馆数字页：用通栏横带一段段铺开叙事，或单取矿物色板配一张壁画感主视觉，正文留在干净的赭石底上。", "节庆与文创企划：把飞天飘带、忍冬纹和藻井莲花收进插图框里，别让繁复纹样爬满按钮和正文背景。"],
    caution: "AI 生成的配图只是借用壁画的设色与笔意，不能当成莫高窟的真实洞窟档案或文物图版。斑驳的泥壁底纹只能铺在底色层，决不能糊在字上影响阅读。",
    mixes: [
      { s: "minimalism", f: "dunhuang", why: "遇到展品说明多、文字量大的页面，借极简主义的单栏骨架给版面减负，同时把泥壁斑驳感调到最轻。" },
      { s: "art-deco", f: "dunhuang", why: "想要殿堂感十足的开场，用装饰艺术的中轴对称和双线框立住门面，里面填上敦煌的土红、石青与藻井意象。" },
    ],
    related: ["art-deco", "ukiyo-e", "bauhaus"],
  },
  fauvism: {
    lede: "把朱红、翠绿、钴蓝直接撞在一起，不画写实光影，只留滚烫的色块与粗笔触；版面秩序交给骨架去管。",
    subject: "一家咖啡店",
    uses: ["独立咖啡馆、音乐节与短篇品牌页：不用找精修商业摄影，光靠大块撞色和一幅粗笔触插画就能让人记住。", "展览海报与活动头图：给一个具体的画面主体（比如夜雨里的书店橱窗），让冷暖互补色正面交锋。"],
    caution: "野兽派只管给色板、笔触底纹和插图，自己不管怎么排网格。再狂野的颜色上了网页也得守规矩：高饱和色块只填在骨架允许的强调位上，压在上面的字必须逐对验过对比度。",
    mixes: [
      { s: "bauhaus", f: "fauvism", why: "首页轮播的第一张就是它：包豪斯的网格把版面箍得方方正正，野兽派在格子里放肆涂色。你可以试着只换表皮，看骨架怎么纹丝不动。" },
      { s: "minimalism", f: "fauvism", why: "用极简骨架锁死一个强调色、压淡笔触肌理，原本火辣的野兽派色板立刻变得冷静克制，却不用往颜色里掺一滴灰。" },
    ],
    related: ["bauhaus", "memphis", "art-deco"],
  },
};

export function guideBody(byId) {
  const S = byId.bauhaus;
  const F = byId.fauvism;
  const example = `请用${S.name}的结构 × ${F.name}的色彩与质感，为一家独立书店实现响应式落地页。\n保留已有技术栈和真实业务文案。\n按我接下来提供的 DESIGN.md 设置布局、字体和 CSS 变量。\n不要把主视觉压在正文下面；保留焦点环，并检查正文与按钮的对比度。`;
  return `<article>
    <header class="article-head"><p class="article-kicker">使用教程 · 网页设计与 AI 提示词</p><h1>如何把艺术流派变成网页设计与 AI 提示词</h1><p class="article-lede">先挑一副管排版的骨架，再配一层管颜色的表皮。在预览里点开对比，看清两边各自改了什么，最后把生成的 DESIGN.md 和提示词交给代码或生图工具。</p><a class="btn" href="/zh/#mix=bauhaus+fauvism">从包豪斯 × 野兽派开始</a></header>
    <div class="article-body">
      <section><h2>这套工具在做什么</h2><p>如果你直接对 AI 说“做个包豪斯风格的网页”，它多半会堆几个红黄蓝圆圈，字距和网格全靠碰运气。Style Mix 把 24 个艺术流派拆成了具体的网页规则：工作台纯在浏览器里运行，不调大模型，算出来的 DESIGN.md 和提示词可以直接贴给 Claude Code、Cursor、Codex 或生图工具。</p><p>核心规矩只有一条：<b>骨架</b>管版式、字体、圆角、边框、阴影和动效；<b>表皮</b>管色板、底纹、母题和生图画材。每一项只听一边的，两套风格绝不取平均。</p></section>
      <section><h2>1. 先选骨架：版面怎么立起来</h2><p>打开<a href="/zh/#workbench">工作台</a>，第一排故意做成了黑白几何线框。先别管颜色好不好看，光看结构：你要做的是一页简短的品牌宣言、热闹的市集报名页，还是要排很多资讯的内容页？</p><p><a href="/zh/schools/bauhaus/">包豪斯</a>靠模块和粗黑线切分信息，<a href="/zh/schools/memphis/">孟菲斯</a>故意把卡片拧歪、加硬投影，<a href="/zh/schools/art-deco/">装饰艺术</a>则守住中轴对称与阶梯式抬头。这里的“骨架”只讲网页怎么排版，不替整部艺术史下定义。</p></section>
      <section><h2>2. 再选表皮：换上哪套色板与画风</h2><p>定好骨架，再去挑主视觉卡片。<a href="/zh/schools/fauvism/">野兽派</a>靠生猛的互补色抓人眼球，<a href="/zh/schools/ukiyo-e/">浮世绘</a>带来江户木版画的普鲁士蓝、朱印红与和纸纹，<a href="/zh/schools/dunhuang/">敦煌壁画</a>则是氧化褪色的土红、石青与泥壁颗粒。</p><p>有件事要先分清：浮世绘和野兽派在这套工具里只做表皮，本身不管分栏。想单独用它们，可以借极简主义的骨架；但你没法把“浮世绘 × 野兽派”当成两副骨架来回对调。敦煌壁画是个例外，它两头都能当：做骨架时是横贯全屏的分段长卷，做表皮时就只出矿物色和壁面底纹。</p></section>
      <section><h2>3. 点开对比预览，验一验分工</h2><p>每次只换一层，然后点预览右上角的“对比刚才的改动”。只换骨架时，你会看到网格、字形和排版全变了，但色调还是原来那套；只换表皮时，颜色、底纹和插图换了，版面结构纹丝不动。</p><p>遇到表皮太闹、骨架偏素的时候，骨架会自动收住表皮：强调色最多只取骨架允许的 <code>accentSlots</code> 个，底纹强度也卡在表皮 <code>level</code> 和骨架 <code>textureCap</code> 的较小值。所以哪怕选了野兽派表皮，只要配的是极简骨架，做出来照样干净克制。</p></section>
      <section><h2>拆开看：包豪斯 × 野兽派怎么分工</h2><dl class="article-facts"><dt>骨架</dt><dd>${esc(S.structure.grid)}</dd><dt>字体</dt><dd>标题 ${esc(S.structure.type.display.family)}；正文 ${esc(S.structure.type.body.family)}</dd><dt>配色</dt><dd>${esc(F.colorUsage)}</dd><dt>强调色</dt><dd>${S.structure.accentSlots} 个，由包豪斯决定</dd><dt>质感</dt><dd>${esc(F.texture.desc)}；原始强度 ${F.texture.level} 受骨架上限 ${S.structure.textureCap} 约束，实取 ${Math.min(F.texture.level, S.structure.textureCap)}</dd></dl><p>注意一个小细节：骨架规则里写的“黑线”“白格”说的是结构角色，不是逼你非用黑白不可。一旦混上野兽派，分隔线自动取表皮的 <code>--line</code>，正文取 <code>--ink</code>，底色取 <code>--bg</code>。万一表皮的母题跟骨架规矩犯冲，母题就老老实实留在插图里，不跑出来掰弯版面。</p></section>
      <section><h2>4. 把规则交给代码工具</h2><ol><li>在工作台第 3 步选“写代码用”，复制完整提示词；如果是改手头已有的项目，顺手写明技术栈、页面用途和真实文案。</li><li>如果要连续改好几轮，或者让多个工具共享同一套规矩，把 <code>DESIGN.md</code> 下载到项目里，当作这页的设计准绳，并在 AGENTS.md 或 CLAUDE.md 里加一行：改 UI 前先读 DESIGN.md。</li><li>代码跑出来后，重点查两件事：排版和字体是不是真按骨架走了？颜色是不是表皮给的？别被几张好看的配图糊弄过去。</li></ol><pre>${esc(example)}</pre><p>上面只是提问的开头写法。工作台里复制出来的完整提示词自带全套 CSS 变量、字体栈、排版规则和禁忌清单，直接贴过去最省心。</p></section>
      <section><h2>5. 配图怎么生才不翻车</h2><p>切到“生图用”标签，在“画面主题”里写一句具体的场景描述，再复制生成的英文提示词。别只写“一张好看的艺术背景图”，模型猜不出你要画什么。</p><p>比如写成 <code>a quiet independent bookstore on a rainy evening, books visible through the window</code>。流派名称、画材媒介、构图方式、色板和负向词，工作台都已经替你拼好了。记住两条底线：提示词里不点名具体艺术家；需要精确看清的标题和按钮文字一律用 HTML 排，别让生图模型在画里硬凑字母。</p><p>图生出来后扫一眼有没有乱码、假签名或水印。顺带一提，本站里凡是没标馆藏出处的配图，也都是用这套提示词生成的流派示意，不能当成艺术史原作或文物图录用。</p></section>
      <section><h2>下载 HTML、拿 DESIGN.md，还是装进 Agent？</h2><p>想先在浏览器里看个大概，点“下载书店示例 .html”：主视觉已经内嵌在文件里，双击就能打开，换掉里面的书店演示字就能改。Google Fonts 需要联网，离线时会自动回退到系统字体。</p><p>想直接融进现有代码库，下载 <code>DESIGN.md</code> 最轻巧，不绑架任何前端框架。要是你常在 Claude Code、Codex、Cursor 这类读 SKILL.md 的 agent 里写页面，直接去<a href="/zh/#install">安装区</a>把技能装进本地目录，以后一句话就能调出来用。生成规则本身完全免费、不用 API key，只有调外部模型时才走你自己的账号。</p></section>
      <section><h2>上线前最后扫一眼</h2><ul><li>主次分明：大标题、正文和主按钮各安其位，不抢戏。</li><li>手机端没有横向滚动条，正文字号和行宽读着不累。</li><li>底纹只铺在页面底色上；主视觉规规矩矩待在画框里，没垫在正文底下。</li><li>正文对底色的对比度至少 4.5:1；压在强调色块上的字逐对验过对比度。</li><li>键盘焦点清晰可见，按钮点按有反馈，动画遵守 <code>prefers-reduced-motion</code>。</li><li>代码工具没有自作主张塞进骨架禁止的圆角、柔光阴影或卡片布局。</li></ul></section>
      <section><h2>继续逛逛</h2><div class="related-links"><a href="/zh/schools/bauhaus/">包豪斯网页设计</a><a href="/zh/schools/fauvism/">野兽派配色与提示词</a><a href="/zh/schools/ukiyo-e/">浮世绘主视觉与提示词</a></div><p class="article-provenance">具体流派参数都在开源的 <a href="/skill/schools.json">schools.json</a> 里，两层怎么合并、底纹怎么封顶写在 <a href="/skill/references/mixing.md">mixing.md</a>。</p><p>想在流派库或规则更新时收到提醒，可以去 GitHub 关注<a href="https://github.com/tokensflow/tasteux">本仓库</a>的发布通知：Watch → Custom → Releases。</p></section>
    </div>
  </article>`;
}

// 隐私政策正文。联系方式和关于页一致：只用 GitHub Issues。
export const PRIVACY_UPDATED = "2026-12-12";
export function privacyBody() {
  return `<article>
    <header class="article-head"><p class="article-kicker">隐私政策 · 更新于 <time datetime="${PRIVACY_UPDATED}">${PRIVACY_UPDATED}</time></p><h1>隐私政策</h1><p class="article-lede">流派混合不需要注册账号。预览、提示词和导出文件都在本地生成，不上传这些内容；部分操作会发送匿名计数事件。下面用大白话写清楚：当你打开这个网站时，哪些数据会经过谁的手。</p></header>
    <div class="article-body">
      <section><h2>预览和导出文件都在本地生成</h2><p>选骨架、换表皮、生成提示词、导出 DESIGN.md 和示例 HTML，全部在你的浏览器本地算完，不调用远端模型，生成的预览、提示词和文件也不会上传。部分操作会发送一条只含动作和流派名的匿名计数，见下面“网站托管”一节。分享链接里的流派组合写在网址的 <code>#</code> 后面，按浏览器规范，这一截不会随网络请求发给服务器。</p><p>本站自己不种第一方 Cookie。只有你点过页面上的中文 / EN 切换时，浏览器的 <code>localStorage</code> 里才会记一个“zh”或“en”，下次按你的选择打开对应语言，这个值不会发给任何服务器。点“复制”时，文字只是写进你本机的剪贴板。定制页的询单表单是唯一例外：你点“发送需求”后，表单内容会通过邮件发到我们的收件箱用于回复你，回信地址用你填写的邮箱，不另作他用。</p></section>
      <section><h2>网站托管：Cloudflare</h2><p>本站托管在 Cloudflare 上。和所有正常网站一样，你的每次访问都会经过 Cloudflare 节点，Cloudflare 会看到你的 IP 地址、浏览器标识（User-Agent）和请求的网址，用来分发页面、做缓存和拦截恶意攻击。具体处理方式见 <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare 隐私政策</a>。</p><p>本站用 <a href="https://www.cloudflare.com/web-analytics/">Cloudflare Web Analytics</a> 统计访问量。它不使用 Cookie、不做跨站追踪，只汇总页面地址、来源、国家 / 地区、设备类型和加载性能这类匿名数据。</p><p>首页混合工作台另有一个我们自己的匿名计数：你在一组搭配上停留 2 秒、复制提示词、下载 DESIGN.md、示例 HTML 或技能包 .zip 时，浏览器会发一条只含“动作 + 骨架 + 表皮”的消息（下载技能包这类和搭配无关的动作只含动作本身），服务器只把它加进当天这一组的总数，用来看大家最常选哪些搭配。不带 Cookie，不记 IP、浏览器标识或任何能认出你的信息。</p></section>
      <section><h2>字体加载：Google Fonts</h2><p>页面和预览里的西文字体从 Google Fonts 加载。你的浏览器会直接向 Google 服务器请求字体文件，因此 Google 会看到你的 IP 地址。详见 <a href="https://policies.google.com/privacy">Google 隐私权政策</a>。</p></section>
      <section id="ads"><h2>广告展示：Google AdSense</h2><p>工具和 Skill 完全免费，本站通过 Google AdSense 展示少量广告来补贴运维开销。我们没有在页面里设固定广告位：是否出现广告、出现在哪里，由 Google 的自动广告按页面情况决定，Google 会给每条广告标上「广告」字样。定制服务页（中英两版）不加载广告脚本。其他页面会加载 Google 的广告脚本（<code>adsbygoogle.js</code>），Google 及其合作伙伴可能使用 Cookie 或类似技术，根据你访问本站及其他网站的记录投放广告，并统计展示量与点击量。这些数据由 Google 直接处理，我们看不到任何访客的个人记录。</p><p>你可以随时在 <a href="https://adssettings.google.com/">Google 广告设置</a>里关掉个性化广告，或通过 <a href="https://www.aboutads.info/choices/">aboutads.info</a> 停用第三方广告商的个性化 Cookie。关于 Google 如何使用合作网站上的数据，请看<a href="https://policies.google.com/technologies/partner-sites">这篇官方说明</a>。</p><p>来自欧洲经济区（EEA）、英国和瑞士的访客首次访问时，会先看到经 Google 认证的同意弹窗，由你决定是否允许个性化广告；如果拒绝，页面只会展示非个性化或受限广告。日后想改主意，等同意模块加载完后点击下方的「更改广告同意设置」按钮即可；你也可以直接清空浏览器里 tasteux.com 的 Cookie，下次打开时会重新询问。</p><p>来自美国部分州（例如加利福尼亚）的访客会看到 Google 的美国州级隐私消息，可以选择「不出售或分享我的个人信息」，不让 Google 把你的信息用于定向广告。</p><p><button class="btn" type="button" id="ad-consent" hidden>更改广告同意设置</button></p><script>(function () { var b = document.getElementById("ad-consent"); window.googlefc = window.googlefc || {}; window.googlefc.callbackQueue = window.googlefc.callbackQueue || []; window.googlefc.callbackQueue.push({ CONSENT_API_READY: function () { b.hidden = false; b.onclick = function () { window.googlefc.showRevocationMessage(); }; } }); })();</script></section>
      <section><h2>安装本地 Skill</h2><p>用 <code>npx skills add</code> 安装时，文件直接从 GitHub 拉取；用 curl 或下载 ZIP 安装时，文件从本站下载，只产生前面提到的 Cloudflare 基础访问日志。安装完成后，Skill 完全在你自己的电脑上运行，不会向我们回传你的代码库或对话内容。</p></section>
      <section><h2>馆藏图片</h2><p>首页和图鉴里展示的公有领域画作直接存放在本站服务器上，不会在加载页面时偷偷请求各大博物馆的图床。只有当你主动点击图注里的馆藏链接时，才会跳转到对应博物馆或维基共享资源页面。</p></section>
      <section id="contact"><h2>联系我们</h2><p>对这份隐私政策或数据问题有任何疑问，请到 <a href="https://github.com/tokensflow/tasteux/issues">GitHub Issues</a> 提单，本站由 <a href="/zh/about/">tokensflow</a> 维护。不方便公开的问题，可以发邮件到 <a href="mailto:hello@tasteux.com">hello@tasteux.com</a>。</p></section>
      <section><h2>政策更新</h2><p>如果这份政策将来有改动，我们会同步更新页面顶部的日期。</p></section>
    </div>
  </article>`;
}

// 改版实录：tasteux.com 自己用 Style Mix 改版的过程，也是定制服务的第一个案例。事实以 DESIGN.md 的迭代记录为准；不写私人信息、内部提交号和对话链接。
export const REDESIGN = "/zh/guides/tasteux-redesign/";
const shot = (src, alt, caption, w, h) => `<figure class="case-shot"><img src="/redesign/${src}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`;
const pair = (a, b) => `<div class="case-pair">${a}${b}</div>`;
export function redesignBody() {
  return `<article>
    <header class="article-head"><p class="article-kicker">改版实录 · 第一个案例</p><h1>tasteux.com 改版实录：用 Style Mix 改自己的官网</h1><p class="article-lede">这篇记下我们第一次拿自己的 skill 给官网换壳的全过程：四天时间，推翻最初温吞的“极简 × 水墨”，看完二十件馆藏原作后定下“构成主义 × 浮世绘”，再用自带的检查脚本和两轮外部盲评把毛病一个个抠掉。（后来我们又按同一套流程，把站点换成了现在你看到的“装饰艺术 × 超现实主义”。）</p><a class="btn" href="/zh/#mix=constructivism+ukiyo-e">在工作台打开构成主义 × 浮世绘</a></header>
    <div class="article-body">
      <section class="case-summary"><h2>这页是一套可以照着做的流程</h2><p>这不是设计公司的作品集，而是我们给自己的网站走了两遍的流程，每一步都能拿 Style Mix 在你的项目里重做一遍。两版的要点：</p><ul><li><b>第一版：构成主义 × 浮世绘。</b>为什么这么配：构成主义的斜带和倾斜大标题给首屏一个“大动作”，浮世绘的普鲁士蓝、朱红点缀和和纸底让用色省、底色暖，正好补上我们对着二十件原作看出的差距；三个方向稿里只有它一眼能记住。交付文件：用 <code>mix.mjs</code> 生成的 DESIGN.md（末尾加适用范围表和迭代记录）、按它改写的 style.css、每轮 1440 / 390 两个宽度的截图和 <code>check.mjs</code> 检查结果。</li><li><b>现在这版（v5）：装饰艺术 × 超现实主义。</b>为什么这么配：装饰艺术的中轴对称和双层金线框管秩序，超现实主义的午夜蓝、赤陶红、金色日轮和透视地平线管画面，一个立规矩、一个造惊喜，互不抢活；它是五版大胆预览里选出来的。交付文件：重新生成的 DESIGN.md、换上 Poiret One / Josefin Sans 的 style.css、首屏地平线和滚动镜头的 style.css / app.js，以及同样的双宽度截图和检查结果。</li></ul></section>
      <section><h2>起点：温吞的“极简 × 水墨”，第一轮就被毙了</h2><p>官网最初上线时没认真想过风格。等我们按 skill 的流程反推一份 DESIGN.md 出来，拿现有样式跟 24 个流派逐个对表，发现它活脱脱就是“极简主义 × 水墨”：米白底、宋体标题、点缀一点印章红。</p><p>看清之后只有一个念头：太稳妥，也太腻了。国内大把讲审美和文字的工具站都长这样，摆在一起根本认不出谁是谁。一个帮人定风格的网站，自己总不能穿一件最安全的衣服出门。</p>${pair(shot("before-1440", "改版前的首页：米白底、宋体大标题、AI 生成的读书人插图", "改版前，1440 宽。", 1200, 750), shot("before-390", "改版前的手机首页", "改版前，390 宽。", 600, 1298))}</section>
      <section><h2>动手前，先把二十件馆藏原作摆在桌上</h2><p>没急着调 CSS，我们先去芝加哥艺术博物馆的开放图库和维基共享资源拉了 20 件公有领域原作：北斋、广重、利西茨基、马列维奇、蒙德里安、修拉、慕夏，还有莫高窟第 428 窟。把它们并排铺满屏幕，跟我们之前的做法一比，马上看出四条差距：</p><ul><li><b>全篇只做一个大动作。</b>好作品绝不面面俱到：北斋就那一股扑面而来的巨浪，利西茨基就那一枚刺进白圆的红楔子，剩下所有元素都在给这一下让路。</li><li><b>用色极省。</b>利西茨基整张画只有奶白、黑、红三色；蒙德里安画布上的红黄蓝加起来还不到总面积的一成。</li><li><b>尺度敢拉大反差。</b>要么极大，要么极小，几乎不放半大不小、温吞折中的块面。</li><li><b>没有一张底色是死白。</b>旧和纸、暖灰、绢黄、土红泥壁，底子本身就有温度。</li></ul><p>顺手也照出了我们自己的毛病：当时网站上 24 张 AI 示意图全都画着“一个人在看书”，有几张简直就是把名画抠个洞塞进几本书。那叫描红名作，不叫理解流派。</p></section>
      <section><h2>试了三个方向，选了最狠的一个做减法</h2><p>我们在工作台里摇了三组搭配，各自画了一版首屏方向稿，评判标准只有一条：退后两步看，能不能一眼记住这张脸？</p>${shot("direction-a", "方向 A：构成主义 × 浮世绘，倾斜大标题、普鲁士蓝斜带和朱红细线", "A　构成主义 × 浮世绘：一条斜带把视线推向按钮。", 1200, 750)}${shot("direction-b", "方向 B：风格派 × 敦煌壁画，粗黑线分格加土红和石青色块", "B　风格派 × 敦煌：粗黑线分格，色块太多，主次不清。", 1200, 650)}${shot("direction-c", "方向 C：至上主义 × 青绿山水，几块几何形漂浮在米色底上", "C　至上主义 × 青绿山水：几何块各自倾斜，没有共同的方向。", 1200, 750)}<p>拿“只做一个大动作”去量，A 最立得住；B 格子切得太碎，C 的几何块各飞各的。定下 A 之后我们开始砍东西：首屏只留一条斜带、一行倾斜大标题、一张原作，彩色面积死死卡在一成以内。方向稿里那张“AI 海浪配书本”也被撤下，直接换上芝加哥艺术博物馆馆藏的北斋《神奈川冲浪里》原图（CC0）。</p></section>
      <section><h2>骨架和表皮各管哪一摊</h2><p>定下来的外壳严守“一事一主”，绝不各退半步：</p><ul><li><b>构成主义当骨架：</b>斜向网格，大标题统一逆时针斜 8°（手机端收成 4°）；标题用 Oswald 大写窄体，正文配 PT Sans；一律直角，零圆角、零阴影；区块间用 3–5 px 粗线硬切；主按钮做成实心色块，尾巴挂一个纯黑箭头块。</li><li><b>浮世绘当表皮：</b>普鲁士蓝撑起主色块和按钮，朱红只准当印章似的点缀和细线，赭黄铺次级面板；大底是温润的和纸色，叠一层极淡的木版纸纹；配图直接上馆藏原作并标清出处。</li></ul><p>中间的交互工作台按“反相区块”处理：深蓝底配米白字，绝不偷偷引入色板之外的灰。教程、关于和隐私政策则按“安静阅读页”排：沿用同一套字体和色板，但撤掉斜带、扶正标题、收成单栏，纸纹也减半，让人能安心把长文读完。</p>${pair(shot("after-zh-1440", "改版后的首页：倾斜的大标题、普鲁士蓝斜带和北斋原作", "改版后，1440 宽。", 1200, 750), shot("after-zh-390", "改版后的手机首页", "改版后，390 宽。", 600, 1298))}</section>
      <section><h2>官网和 skill 是怎么互相挑刺的</h2><p>仓库根目录那份 DESIGN.md 不是人手敲出来的，而是直接跑 <code>mix.mjs</code> 生成的标准输出，我们只在末尾追加了适用范围表和迭代日志。整个改版完全照着 skill 里“改造现有网站”的规矩走：</p><ul><li>一切听 DESIGN.md 的，每一轮只动一处（一个区块、一个模板或一条规则）。</li><li>凡是动视觉的轮次，绝不顺手改 SEO、统计和广告代码。</li><li>每改完一轮必跑自动检查，存下 1440 与 390 两个宽度的截图，再往迭代记录里记一笔。</li></ul><p>有意思的是，官网改版反过来逼着 skill 进化了好几轮：最初检查脚本把页面没用到的字重误判成“字体加载失败”，又把每次刷新都会变参数的广告 iframe 当成“内容篡改”，这两处误报都修回了 skill 里；也是因为看了莫高窟第 428 窟的分段横卷，我们才把敦煌从“仅做表皮”升级成也能当骨架；至上主义的主对角线角度、风格派不超一成的彩色面积、生图提示词严禁照抄名画构图，全是在看原作时补进数据里的。反过来，skill 每立一条新规矩（无缝噪点纹理、阅读页分型、按钮写法、手机点按目标不小于 32 px），官网就重新生成一次 DESIGN.md，逐轮改到全绿通过。如今网页工作台的导出直接调用 skill 的同一个纯函数模块，你在网页上点出来的和在终端里跑出来的，一字不差。</p></section>
      <section><h2>check.mjs 每一轮替我们盯什么</h2><p>skill 里自带了一个零依赖的浏览器检查脚本 <code>check.mjs</code>。每改完一轮，我们把中英文共 12 个页面模板一并丢给它，它会用无头浏览器在 1440px 和 390px 两个宽度逐页打开，对着 DESIGN.md 一条条过筛子：</p><ul><li>正文和按钮的实际对比度达不达标；</li><li>有没有偷用圆角、阴影或色板之外的野颜色；</li><li>声明的字体是不是真的渲染出来了；</li><li>手机上有没有横向溢出、按钮够不够 32 px 高；</li><li>全站导航和页脚是不是保持同一套。</li></ul><p>它还会给每页的 title、meta、JSON-LD、链接和脚本拍一份快照（baseline）。改样式时如果不小心碰坏了哪条 SEO 标签，检查当场报错；只有我们确认是有意调整文案或结构时，才更新基线。至于轮播、图鉴和工作台预览这些本来就要展示其他流派的区域，则在 DESIGN.md 的“适用范围”里光明正大地列为豁免。</p><p>当然，脚本只能管住能量化的硬指标。底纹糙不糙、留白舒不舒服、第一眼像不像美术馆画册，还得靠人眼盯着每轮截出来的长图看。</p></section>
      <section><h2>两轮不留情面的外部盲评</h2><p>脚本全绿，不代表真的人用着顺手。第一天改版收工时，我们请了两个完全没参与开发的评审，以陌生访客的身份在电脑和手机上把网站从头走到尾，只准挑刺、不准看代码。</p><p><b>第一轮盲评</b>先夸了一句：北斋巨浪压在构成主义斜带底下，“有美术馆展览图录那味儿，终于不像满大街的 AI 套壳站了”；紧接着甩出十条显得廉价的破绽。我们按轻重缓急一条条清掉：</p><ul><li>和纸底纹平铺时有一道道竖向接缝 → 重写 SVG 噪点滤镜，做到无缝平铺；</li><li>标题字体 Oswald 要滚到图鉴区才触发加载，导致首屏大字半路跳闪变形 → 改成首屏直接预加载；</li><li>内页导航跟首页长得不一样 → 全站统一顶栏，教程、关于、隐私全部收成安静的单栏阅读页；</li><li>原本的双层粗框按钮像老旧的后台系统 → 改成实心主色块配黑色箭头块；</li><li>隐私页里还写着广告“计划接入” → 改成如实说明已接入 AdSense 的现状；</li><li>工作台默认打开的组合跟首屏对不上 → 统一成构成主义 × 浮世绘；安装区砍掉多余入口，手机上所有点按目标一律撑到 32 px 以上。</li></ul><p><b>第二轮盲评</b>先不看第一轮的结论，独立走完一遍后再对表，结果真抓出了第一轮漏掉的硬伤：</p><ul><li>电脑上点“随机一组”时，预览框滚出了屏幕，点了半天看不见变化；到了手机上预览又霸占了半块屏幕 → 改成桌面端预览吸顶跟随、手机端紧凑折叠。</li><li>24 张表皮卡片全挤在一条没有左右箭头的横滑条里，电脑上根本不知道后面还有 → 桌面端改成按东方、古典、现代三组平铺的网格。</li><li>教程里还写着“敦煌只能做表皮”，英文页还写着“导出内容是中文”，两处过期文案全部修正。</li><li>流派详情页光讲理论，看不见这个流派做成网页长什么样 → 给每个流派页都塞进一张实时渲染的书店示例页。</li><li>超现实主义和波普艺术的代表作还在版权保护期内，原本放了张没头没脑的 AI 图顶替 → 老老实实加上图注，说明版权现状并标明是 AI 风格示意。</li></ul><p>两轮评审也有打架的时候：第一轮觉得工作台第 3 步的代码框太长、建议折叠，第二轮却坚决反对，说开发者就是冲着那段实打实的提示词才决定装 skill 的；另外第二轮指出，选骨架的缩略图绝不该上色，“黑白的是骨架、带色的是表皮”，这层直觉一秒钟都不能破。这两条我们全听了第二轮的：代码框保持敞开，11 副骨架缩略图全部重画成黑白几何线框。</p></section>
      <section><h2>后来：换上“装饰艺术 × 超现实主义”</h2><p>跑通这套办法之后，给官网换第二身衣服就快得多了。现在你逛到的全站外壳，已经是我们用同一套流程换上的第五个方向（v5）：<b>装饰艺术 × 超现实主义</b>。双层细金线框与中轴对称来自装饰艺术，深邃的午夜蓝、赤陶红、金色日轮与奇里科式的透视地平线来自超现实主义，首屏则挂上了乔治·巴比耶 1924 年的公有领域插画《科莫湖》。</p><p>你想改造手头的网站，也可以照抄这几步：先用 skill 给现有样式拍一张 X 光片（生成当前 DESIGN.md），找几件馆藏原作看清高低，定下一组“骨架 × 表皮”，然后一轮只改一件事，跑过 <code>check.mjs</code>、留好双端截图。</p><div class="related-links"><a href="/zh/guides/saas-landing-redesign/">示范：用 Style Mix 改一个开源 SaaS 落地页</a><a href="/zh/guides/art-movement-web-design/">使用教程：怎么把画派拆成网页规则</a><a href="/zh/custom/">请我们替你做</a><a href="/zh/schools/art-deco/">装饰艺术网页设计</a><a href="/zh/schools/ukiyo-e/">浮世绘网页设计</a></div></section>
      <section class="case-cta"><h2>想让我们替你走一遍？</h2><p>告诉我们你的产品和想要的气质，我们挑两个流派、写好 DESIGN.md 和提示词交给你。</p><a class="btn" href="/zh/custom/#inquire">发送需求</a></section>
    </div>
  </article>`;
}

// SaaS 落地页示范：拿开源模板（Tailwind Toolbox Landing Page，MIT）走一遍 Style Mix 流程，是示范项目、不是客户作品。事实与 enSaasBody() 一致。
export const SAAS = "/zh/guides/saas-landing-redesign/";
const SAAS_FILES = "/cases/tallyrow/";
const saasShot = (src, alt, caption, w, h) => shot(`saas-${src}`, alt, caption, w, h);
const fold = (summary, body) => `<details class="fold"><summary>${summary}</summary>${body}</details>`;
export function saasBody() {
  const f = (name, label = name) => `<a href="${SAAS_FILES}${name}"><code>${label}</code></a>`;
  return `<article>
    <header class="article-head"><p class="article-kicker">示范项目 · 不是客户作品</p><h1>示范：用 Style Mix 改一个开源 SaaS 落地页</h1><p class="article-lede">我们找了一个最常见的 SaaS 落地页模板（粉橙渐变、胶囊按钮、等距插画），按 $300 风格方案的同一套步骤走了一遍：选两个流派，生成 DESIGN.md 和提示词，再把页面改出来、在浏览器里验收。每一步交付的文件都在下面，可以直接打开。</p><a class="btn" href="${SAAS_FILES}">打开改造后的页面</a></header>
    <div class="article-body">
      <p class="case-notice"><b>这是示范项目，不是客户作品。</b>Tallyrow 是我们为这页虚构的产品，页面结构来自一个开源模板，没有人为它付费。</p>
      <section><h2>改前和改后</h2><p>区块、文案和链接都没变，只换了风格：包豪斯管版式和字体，点彩派管颜色、质感和首屏的画。</p>${pair(saasShot("before-1440", "改造前的模板：粉橙渐变底、白色胶囊按钮、等距风格插画", "改造前，1440 宽。", 1200, 750), saasShot("before-390", "改造前的手机页面", "改造前，390 宽。", 600, 1298))}${pair(saasShot("after-1440", "改造后：Jost 超大左对齐标题、点阵日轮和点线框里的修拉《大碗岛的星期天下午》", "改造后，1440 宽。", 1200, 750), saasShot("after-390", "改造后的手机页面", "改造后，390 宽。", 600, 1298))}<p>两个版本都能打开：<a href="${SAAS_FILES}before/">改造前的模板</a>、<a href="${SAAS_FILES}">改造后的页面</a>（示范页是英文的）。</p></section>
      <section><h2>页面从哪来</h2><p>起点是 Tailwind Toolbox 的 <a href="https://github.com/tailwindtoolbox/Landing-Page">Landing Page 模板</a>，MIT 许可（版权 2019 Tailwind Toolbox，${f("LICENSE-template.txt", "许可原文")}）。MIT 允许复制、修改和再发布，只要保留许可声明，所以改造后的页面在页脚注明了模板出处。</p><p>模板自带的是占位文字（“Main Hero Message to sell yourself!”、lorem ipsum、“Thing”）。动样式之前，我们先把它换成 Tallyrow 的文案：一个给自由设计师开发票的虚构应用，让页面读起来像真产品。之后这份文案就固定不动了。</p></section>
      <section><h2>为什么配包豪斯 × 点彩派</h2><p>包豪斯给页面 12 栏网格、一行超大的左对齐标题、直角按钮和区块之间的粗分隔条，正是定价页需要的秩序。点彩派带来温暖的米色底、细密的点状质感和三个小面积的纯色，不靠渐变也显得亲切。两边还共用一个“点”：包豪斯拿圆来搭结构，修拉拿点来画画。</p>${fold("为什么不选别的组合", `<p>我们也看过极简主义 × 印象派。skill 给这组只配一个强调色，质感强度上限 0.15，很安静；但三档价格、三个步骤之间除了灰色就没有东西能区分，整页会变成又一个干净的模板。包豪斯允许三个强调色，正好一步一色、一个基本形一色，同时把点彩派偏重的点彩质感压到 0.4，正文仍然好读。</p><p>点彩派在 skill 的数据里还有公有领域原作：芝加哥艺术博物馆藏的修拉《大碗岛的星期天下午》是 CC0，所以首屏放的是真画，不是 AI 图或图库插画。</p>`)}</section>
      <section><h2>每一步交付了什么</h2><ol class="case-steps"><li><b>基线。</b>动手之前，先记下页面有哪些地方违反新规则：${f("check-before.txt")}（10 项失败、13 条提醒：圆角卡片、柔和阴影、渐变上的文字对比度不够、1px 焦点框、手机上点按目标太小）。同一次运行还给标题、meta、各级标题和链接拍了基线，后面每轮都能证明别的东西没被碰到。</li><li><b>DESIGN.md。</b>${f("DESIGN.md")} 是 <code>mix.mjs bauhaus pointillism</code> 的原样输出，加上适用范围表和迭代记录。记录第一行列出模板原本违反规则的五处。${f("AGENTS.md")} 里那一行让编程 agent 每次先读它。</li><li><b>提示词。</b>${f("code-prompt.txt")} 是从 DESIGN.md 取出的代码提示词；${f("image-prompts.txt")} 是三条写了具体场景的生图提示词。它们作为交付物保留，但首屏按 DESIGN.md 的规定优先用了修拉原作。</li><li><b>改造后的页面。</b>${f("index.html")}、${f("style.css")} 和 skill 自带的 ${f("textures.css")}。所有颜色和字体都走 DESIGN.md 的变量，Tailwind CDN、jQuery 注释和图库插画都拿掉了。</li><li><b>验收和记录。</b>${f("check-after.txt")}：在 1440 和 390 两个宽度通过，0 项失败、0 条提醒。DESIGN.md 迭代记录第二行写明了每一处有意的非样式改动。</li></ol><p>$300 的风格方案包含第 1 到 3 步：DESIGN.md、代码提示词、三条生图提示词和一张预览图。第 4 步做出成品页面，属于 $1,200 的首页落地。</p></section>
      <section><h2>页面上改了什么</h2><p>标题从 48px 放大到 104px，是原来的两倍多、正文 18px 的近六倍。一个点阵日轮是首屏唯一偏在一侧的大形状，按钮下方一串小圆、小方块和小三角从另一侧把它顶住。</p>${fold("逐个区块的改动", `<ul><li><b>底色：</b>粉橙渐变换成米色底，铺 skill 的点彩质感，强度 0.4；质感只在内容下层，不压在画上。</li><li><b>字体：</b>Source Sans Pro 换成 Jost，标题 700、正文 400，只加载一次。</li><li><b>按钮：</b>带阴影的白色和渐变胶囊按钮，换成无边框、无阴影的群青色实心矩形；次级链接下面垫一条 4px 粗线。</li><li><b>首屏画面：</b>等距图库插画换成修拉原作，外面套一圈点线框；这个画框来自修拉在画布上自己加的点彩边框。图注写明画家、标题、年代、馆藏和许可，并链接出处。</li><li><b>区块：</b>波浪分隔换成 6px 粗线，区块间距一松一紧交替。</li><li><b>功能介绍：</b>两张图库插画换成包豪斯三个基本形里的方和圆，里面放一张迷你发票和 7、14、30 天三次提醒。</li><li><b>定价：</b>带阴影的白色圆角卡片换成平面色块，中间一档抬高、顶上加一条群青粗线，不靠投影突出。</li><li><b>收尾区：</b>渐变换成 skill 无障碍规则里的反相深色带，米色文字。</li><li><b>动效：</b>打开时播一次进场，之后每个区块进入视野时形状轻轻拉远归位；系统开了“减弱动态效果”时页面保持静止，并给一个“播放动效”按钮。</li></ul>`)}</section>
      <section><h2>检查脚本抓到了什么</h2><p>改完后的第一次检查报了三项失败，光看截图一项都看不出来。</p>${fold("三项失败和改法", `<ul><li><b>有东西压在原作上。</b>首屏画作往左挪了 40px，标题那一栏盖住了画和图注的一角。去掉了这个偏移。</li><li><b>点按目标只有 31px 宽。</b>页脚的“FAQ”链接在手机上比 32px 下限差 1px。页脚链接改成最小 36px 宽高。</li><li><b>非样式改动。</b>基线报出六个升级的标题、增删的链接和一个 noindex。这些都是有意的：卡片和价格档的标题改成真正的 H3；图库插画撤掉了，它们的署名链接也一起拿掉；画作、模板和示范说明加了链接；示范页放在 tasteux.com 上，所以不让搜索引擎收录。这些记进 DESIGN.md，再重存基线。</li></ul><p>第二次检查通过，没有提醒。脚本只管能量化的东西，两个宽度的截图我们还是逐张看了。初稿里点阵日轮滑到了顶栏底下，小三角盖住了“How it works”链接，都在跑检查之前挪开了。</p>`)}</section>
      <section><h2>继续看</h2><div class="related-links"><a href="${REDESIGN}">改版实录：tasteux.com 自己的改版</a><a href="/zh/custom/">定制服务和价格</a><a href="/zh/schools/bauhaus/">包豪斯网页设计</a><a href="/zh/schools/pointillism/">点彩派网页设计</a></div></section>
      <section class="case-cta"><h2>想给你的网站也来一遍？</h2><p>告诉我们你的产品、网址和想要的气质，我们挑两个流派，把 DESIGN.md 和提示词交给你；要连页面一起做，就是首页落地。</p><a class="btn" href="/zh/custom/#inquire">发送需求</a></section>
    </div>
  </article>`;
}

// 定制服务页。价格、折扣和联系方式按 viki 2026-11-30 的决定（变现调研第 7、8 节）；满 3 单后删掉 LAUNCH 那一行。
export const INQUIRY = "https://github.com/tokensflow/tasteux/issues/new?template=commission.yml";
export function customBody() {
  const form = `<form class="brief-form" id="inquire"><h2>发送需求</h2><p class="form-lead">也可以直接发邮件到 <a href="mailto:hello@tasteux.com">hello@tasteux.com</a>。</p><label>你的产品 / 网站网址<input type="text" name="product" maxlength="500" required></label><label>想要的氛围<input type="text" name="mood" maxlength="1000"></label><label>参考站<input type="text" name="reference" maxlength="500"></label><label>预算档<select name="budget"><option>风格方案 $300</option><option>首页落地 $1,200</option></select></label><label>联系邮箱<input type="email" name="email" maxlength="200" required></label><input class="hp" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true"><p><button class="btn" type="submit">发送需求</button></p><p class="form-status" role="status" aria-live="polite"></p><p class="form-alt">想公开需求？<a href="${INQUIRY}">去 GitHub 开 Issue</a>。</p></form><script>(function(){var f=document.getElementById("inquire");if(!f)return;var s=f.querySelector(".form-status");f.addEventListener("submit",function(e){e.preventDefault();if(!f.reportValidity())return;var b=f.querySelector("button[type=submit]");b.disabled=true;s.className="form-status";s.textContent="发送中…";fetch("/api/brief",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({product:f.product.value,mood:f.mood.value,reference:f.reference.value,budget:f.budget.value,email:f.email.value,company:f.company.value})}).then(function(r){return r.json().catch(function(){return{ok:r.ok};});}).then(function(j){if(j&&j.ok){s.className="form-status ok";s.textContent="已发送，我们会在两个工作日内回复。";f.reset();}else{throw 0;}}).catch(function(){s.className="form-status err";s.innerHTML='发送失败，请直接发邮件到 <a href="mailto:hello@tasteux.com">hello@tasteux.com</a>。';}).finally(function(){b.disabled=false;});});})();</script>`;
  const send = (label) => `<p><a class="btn" href="#inquire">${label}</a></p>`;
  return `<article>
    <header class="article-head"><p class="article-kicker" lang="en">COMMISSIONS</p><h1>定制风格方案：用两个艺术流派给你的网站做一套设计系统</h1><p class="article-lede">给用 Claude Code、Cursor、Codex 的团队。聊聊你的产品和想要的气质，我们从流派库里挑两个画派分担骨架与表皮，交给你一份能直接落地的 DESIGN.md 和全套提示词；要是想省事，首页代码我们也一并写好交付。</p><a class="btn" href="#inquire">发送需求</a></header>
    <div class="article-body">
      ${form}
      <section id="brief"><p class="article-kicker" lang="en">01 BRIEF</p><h2>风格方案　$300</h2><p>先出两组不同走向的流派搭配供你挑，选定后三个工作日交齐整套设计规则。</p><ul><li>DESIGN.md</li><li>代码提示词</li><li>3 条插图提示词</li><li>1 张效果示意图</li><li>换 1 次组合，2 轮修改</li></ul><p class="price-note">首批案例价 $240，限前 3 单，需同意把作品放到官网当案例。全款预付。</p>${send("发送需求")}</section>
      <section id="build"><p class="article-kicker" lang="en">02 BUILD</p><h2>首页落地　$1,200</h2><p>在风格方案之上，直接把响应式首页写出来，桌面和手机两个宽度都过自动检查。</p><ul><li>风格方案的全部</li><li>首页源码</li><li>1440 和 390 截图</li><li>检查报告</li><li>2 轮修改</li><li>10 个工作日</li></ul><p class="price-note">首批案例价 $960，限前 3 单，需同意把作品放到官网当案例。先付 50% 定金，验收后付尾款。</p>${send("预约首页落地")}</section>
      <p class="price-case-link"><a href="${SAAS}">看一份 $300 风格方案从头到尾怎么做</a></p>
      <section id="process"><p class="article-kicker" lang="en">03 PROCESS</p><h2>四步走完，没有隐藏环节</h2><p>发送需求讲讲产品 → 把范围和排期聊透 → 付款开工 → 按约定轮次修改并交付。</p>${send("发送需求")}</section>
      <section id="case"><p class="article-kicker" lang="en">04 CASE</p><h2>样本：tasteux.com 自己的两次改版</h2><p>这个网站就是活生生的例子：第一版改版用“构成主义 × 浮世绘”跑通了看原作、做减法、自动验收和外部盲评的全流程；现在你看到的站点外壳，则是按同一套规矩换上的“装饰艺术 × 超现实主义”。</p><p>想看同一套步骤用在别人的网站上，可以看我们拿开源 SaaS 落地页模板做的示范。它是示范项目，不是客户作品，每一步交付的文件都能打开。</p><p><a class="btn" href="${REDESIGN}">看改版实录</a> <a class="btn" href="${SAAS}">看 SaaS 落地页示范</a></p></section>
      <section id="terms"><p class="article-kicker" lang="en">05 TERMS</p><h2>先把规矩说在前面</h2><p>我们只提炼艺术流派的形式法则，不帮人像素级照搬某个品牌或某幅名作；页面配图只用公有领域馆藏原作或生成插图，并老老实实写明来源；交付后的设计和代码归你所有，可自由商用。当然，Style Mix 技能包一直免费，不买服务也完全可以自己动手。</p><p><a class="btn" href="/zh/#install">免费安装 skill</a></p></section>
      <section id="contact"><p class="article-kicker" lang="en">06 CONTACT</p><h2>每月只接两单</h2><p>用上面的表单把你的产品、现有链接和想要的感觉发给我们，我们会在两个工作日内回复。国内可开普通发票；海外支持 PayPal 付款。</p>${send("发送需求")}</section>
    </div>
  </article>`;
}

// 关于页。署名和联系方式由 viki 定：tokensflow；公开反馈走 GitHub Issues，私下联系用 hello@tasteux.com（viki 2026-12-12 同意上站），不放私人邮箱。
export const ISSUES = "https://github.com/tokensflow/tasteux/issues";
export const REPO = "https://github.com/tokensflow/tasteux";
export const ABOUT_UPDATED = "2026-12-12";
export function aboutBody(data) {
  const skeletons = data.schools.filter((s) => s.roles.includes("structure")).length;
  return `<article>
    <header class="article-head"><p class="article-kicker">关于 · 更新于 <time datetime="${ABOUT_UPDATED}">${ABOUT_UPDATED}</time></p><h1>关于 tasteux 和流派混合</h1><p class="article-lede">tasteux 做跟审美有关的设计小工具。流派混合（Style Mix）是我们的第一个作品：挑两个艺术流派，一个立骨架、一个铺表皮，按写死的规则混成一套网页设计系统。你可以在浏览器里直接用，也可以把它装进 Claude Code、Codex、Cursor 等读 SKILL.md 的 agent 当本地技能。</p><a class="btn" href="${ISSUES}">在 GitHub 上提问题</a></header>
    <div class="article-body">
      <section><h2>谁在做</h2><p>tasteux 由 Mia 独立制作与维护（GitHub 账号 <a href="https://github.com/tokensflow">tokensflow</a>），官网就是 tasteux.com。Agent Skill 的包名叫 <code>style-mix</code>，网站和技能的全部源码与流派数据都公开在 <a href="${REPO}">GitHub 仓库 tokensflow/tasteux</a>。</p></section>
      <section><h2>规则从哪里来</h2><p>${data.schools.length} 个艺术流派的色板、字体配对、版式规矩和禁忌，全都写在同一份数据文件 <a href="/skill/schools.json">schools.json</a> 里，其中 ${skeletons} 个流派带有独立的版面骨架。两层怎么各司其职、绝不取平均，写在 <a href="/skill/references/mixing.md">mixing.md</a> 里。</p><p>首页和图鉴里展出的馆藏原作均属公有领域，每张图注都标明了作者、年代、收藏机构和许可协议。我们拆解的是流派背后的形式语法，而不是描摹某幅名作的构图；因此生图提示词只写流派和媒介，绝不写具体艺术家的名字。</p><p>这个网站自己也严格按这套规矩做：上一版外壳是“构成主义 × 浮世绘”，现在你看到的是“装饰艺术 × 超现实主义”，每次改版都用 Skill 自带的浏览器检查脚本在 1440px 和 390px 两个宽度验收通过。</p></section>
      <section><h2>收费吗</h2><p>网页工作台和 Agent Skill 都免费开源，代码按 <a href="${REPO}/blob/main/LICENSE">MIT 许可证</a>发布。网站通过 Google AdSense 展示少量广告来维持运营，哪些数据会经过第三方，详见<a href="/zh/privacy/">隐私政策</a>；如果你想请我们直接替你的产品定一套风格，可以看<a href="/zh/custom/">定制服务</a>。</p></section><section><h2>导出的东西能商用吗</h2><p>导出的 DESIGN.md、提示词和示例页都可以自由使用，包括给客户做项目。原作和字体仍按各自的授权，商用前请看每个流派页上的出处和授权说明。</p></section>
      <section id="contact"><h2>联系我们</h2><p>无论是提建议、报 bug、纠正流派数据，还是核实某件原作的出处与许可，都请直接在 <a href="${ISSUES}">GitHub Issues</a> 里提单，所有反馈都在仓库里公开跟进。不方便公开的事，发邮件到 <a href="mailto:hello@tasteux.com">hello@tasteux.com</a>；全部联系方式见<a href="/zh/contact/">联系页</a>。</p></section>
    </div>
  </article>`;
}

// 流派页“字体”一节：每副骨架为什么选这两款 Google Fonts（事实以 schools.json 的 structure.type 为准）。
export const FONT_NOTES = {
  cubism: "Abril Fatface 是粗细对比强烈的现代体（Didone）标题字，像 19 世纪报纸和海报上的大标题，正好接上毕加索和布拉克贴进静物里的报纸铅字；Libre Franklin 取自 1902 年的 Franklin Gothic，和立体主义同一个年代。",
  futurism: "Saira Extra Condensed 的字身窄、转角方，全大写排出来像被速度拉长；正文用同家族的 Saira，标题和正文是一套比例。",
  suprematism: "Unbounded 又宽又方，大写时像一块块压在白底上的几何体；PT Sans 是为俄罗斯公共字体项目做的西里尔 / 拉丁字体，和至上主义同出一个语境。",
  constructivism: "Oswald 是窄长的粗体无衬线，大写时最像苏联海报上的木刻和模板字；正文的 PT Sans 同样兼顾西里尔字母。",
  dada: "Alfa Slab One 是厚重的粗衬线，像招贴上的木活字；Courier Prime 是打字机字体。达达的印刷品本来就是木活字和打字稿混排。",
  "de-stijl": "Archivo Black 全大写，笔画粗而均匀，排出来是一块块黑色方块，和格子里的黑线是同一种重量；正文用同家族的 Archivo。",
  bauhaus: "Jost 参照 1927 年保罗·伦纳的 Futura，字形由圆和直线构成，和包豪斯的几何课一脉相承；标题和正文都用它，只靠字重和字号拉开层级。",
  "art-deco": "Poiret One 是细线几何装饰字，只适合大号展示；正文用 Josefin Sans，几何、修长，带一点 1920 年代的味道。",
  minimalism: "Instrument Sans 是中性的现代无衬线，标题和正文共用一款，只用 500 和常规两种字重，不让字体本身抢戏。",
  memphis: "Bungee 照着城市竖排招牌画成，方头方脑、全大写最有劲；正文用转角略圆的 Rubik，和孟菲斯的圆点与胶囊形一个脾气。",
  dunhuang: "Cormorant Garamond 和 EB Garamond 都是古典衬线，字形安静，和宋体中文放在一起不打架，适合长段的展览说明。",
};

// 联系页和条款页（AdSense 预检 2026-12-12 补的信任页）。邮箱用 hello@tasteux.com，不放私人邮箱；公开反馈仍走 GitHub Issues。
export const EMAIL = "hello@tasteux.com";
export function contactBody() {
  return `<article>
    <header class="article-head"><h1>联系 tasteux</h1><p class="article-lede">tasteux 由 Mia 独立制作与维护（GitHub 账号 tokensflow）。下面是找到我们的全部方式：私下的事发邮件，公开的建议和 bug 在 GitHub 提单。</p><a class="btn" href="mailto:${EMAIL}">发邮件到 ${EMAIL}</a></header>
    <div class="article-body">
      <section><h2>邮件</h2><p><a href="mailto:${EMAIL}">${EMAIL}</a> 适合不方便公开的事：定制项目的商业资料、合作与授权、隐私问题，或者想先私下问一句再决定要不要提单。我们会在两个工作日内回复。</p></section>
      <section><h2>GitHub Issues</h2><p>报 bug、提功能建议、纠正流派数据、核实某件原作的出处与许可，请在 <a href="${ISSUES}">GitHub Issues</a> 提单。Issue 是公开的，别人遇到同样的问题也能搜到答案，修复进度也都在仓库里看得到。</p></section>
      <section><h2>定制询价</h2><p>想请我们替你的产品定一套流派风格或写好首页，先看<a href="/zh/custom/">定制服务</a>的两档价格和流程，再在那里<a href="/zh/custom/#inquire">发送需求</a>。每月只接两单。想公开提需求，也可以用 <a href="${INQUIRY}">GitHub 询价 Issue 模板</a>。</p></section>
      <section><h2>我们是谁、提供什么</h2><p>tasteux 做跟审美有关的设计小工具，第一个作品是流派混合（Style Mix）：网页工作台和 Agent Skill 都免费开源，网站靠少量 Google AdSense 广告维持运营，另外提供付费的定制服务。来历和规则见<a href="/zh/about/">关于</a>，数据怎么处理见<a href="/zh/privacy/">隐私政策</a>，使用和定制的规矩见<a href="/zh/terms/">使用条款</a>。</p></section>
    </div>
  </article>`;
}

export function termsBody() {
  return `<article>
    <header class="article-head"><h1>使用条款</h1><p class="article-lede">这页写清楚你可以怎样使用 tasteux.com、流派混合工作台和 Agent Skill，以及付费定制服务的交付、付款和修改规则。</p></header>
    <div class="article-body">
      <section><h2>谁在提供服务</h2><p>tasteux.com 和流派混合（Style Mix）由 Mia 独立制作与维护（GitHub 账号 <a href="https://github.com/tokensflow">tokensflow</a>）。联系方式见<a href="/zh/contact/">联系页</a>。</p></section>
      <section><h2>免费工具与源码</h2><p>网页工作台和 Agent Skill 免费使用，不需要注册。网站和技能的源码与流派数据公开在 <a href="${REPO}">GitHub</a>，按 <a href="${REPO}/blob/main/LICENSE">MIT 许可证</a>发布：可以复制、修改、商用，保留许可声明即可。</p></section>
      <section><h2>你导出的东西</h2><p>用工作台或技能生成的 DESIGN.md、代码提示词、生图提示词和示例页都归你使用，包括给客户做项目。生成结果是按固定规则拼出来的设计建议，上线前请自己检查效果、对比度和可访问性。</p></section>
      <section><h2>原作、字体和配图</h2><p>站内展示的馆藏原作在来源处标为公有领域或 CC0，每件作品的作者、来源和许可都列在<a href="/credits/">图片来源</a>页。各国版权期限不同，印刷或售卖前请到来源页再确认一次。字体来自 Google Fonts，按各自的开源许可使用。流派示意图是 AI 生成的，不是历史原作。</p></section>
      <section><h2>广告</h2><p>网站通过 Google AdSense 展示广告来维持运营。广告由 Google 投放，不代表我们推荐其中的产品；Google 怎样使用 Cookie、怎样关闭个性化广告，见<a href="/zh/privacy/">隐私政策</a>。</p></section>
      <section><h2>定制服务</h2><p>两档服务的内容和价格以<a href="/zh/custom/">定制页</a>为准，开工前会在询价 Issue 或邮件里确认范围和排期。</p><ul><li>风格方案：先出两组流派搭配供你挑，选定后三个工作日交付 DESIGN.md、代码提示词、3 条插图提示词和 1 张效果示意图；含换 1 次组合和 2 轮修改；全款预付。</li><li>首页落地：在风格方案之上交付首页源码、1440 和 390 截图和检查报告；10 个工作日，含 2 轮修改；先付 50% 定金，验收后付尾款。</li><li>超出约定轮次或范围的修改，先在沟通里说好再做。</li><li>还没开工时可以取消并全额退款；开工以后，按已经交付的部分商量退款。</li><li>交付后的设计和代码归你所有，可自由商用。首批案例价需要你同意我们把作品放到官网当案例。</li><li>我们只提炼艺术流派的形式法则，不帮人照搬某个品牌或某幅受版权保护的作品。</li></ul></section>
      <section><h2>免责声明</h2><p>工具、技能和导出文件按现状提供，我们尽力保证数据和规则准确，但不对因使用它们造成的损失负责。定制服务的责任以双方确认的范围和已付费用为限。</p></section>
      <section><h2>条款更新</h2><p>条款有变化时，我们会更新本页顶部的日期。继续使用网站即表示接受更新后的条款。</p></section>
    </div>
  </article>`;
}
