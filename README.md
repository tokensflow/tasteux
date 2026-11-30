# Style Mix by tasteux

Mix two art movements into one web design system. One movement sets the structure (layout, type, motion), the other sets the surface (color, texture, motifs). Fixed rules, no averaging: the same pair gives the same result every time, plus an image-generation prompt for illustrations.

- Website: https://tasteux.com/en/ (中文：https://tasteux.com)
- 24 movements: Bauhaus, Ukiyo-e, Constructivism, De Stijl, Dunhuang Murals, Blue-Green Landscape, Fauvism, Memphis, Art Deco…

## Install

```sh
npx skills add tokensflow/tasteux
```

Works with Claude Code, Codex, Pi and other agents that read `SKILL.md`. The website also offers curl and zip installs. To hear about new versions, watch this repository for releases (Watch → Custom → Releases).

## Usage

```text
Use style-mix to style this landing page as Bauhaus × Fauvism
```

You get a short label card, a DESIGN.md, a prompt for your coding agent, and an image-generation prompt.

## Layout

- `skill/`: the agent skill (`SKILL.md`, `schools.json`, `references/mixing.md`)
- `site/`: the tasteux.com website source
- `scripts/`: site build, tests and deploy

---

## 中文

把两个艺术流派混成一套网页风格：一个流派当骨架，管排版、字体和动效；另一个当表皮，管配色、质感和母题。规则是固定的，不取平均，同一组合每次结果一样。每一组还附带网页插图用的生图提示词。

安装：`npx skills add tokensflow/tasteux`，支持 Claude Code、Codex、Pi 等 agent；官网安装区也提供 curl 命令和 zip 下载。想知道新版本，在 GitHub 上关注本仓库的版本发布（Watch → Custom → Releases）。

装好以后对 agent 说：

```text
用 style-mix 把首页做成构成主义 × 浮世绘
```

输出包括展签、DESIGN.md、给代码 agent 的提示词，以及生图提示词。
