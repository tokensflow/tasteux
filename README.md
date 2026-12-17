# Style Mix by tasteux

Pair two art movements into a single web design system. One movement builds the structure (layout, type, motion); the other dresses the surface (color, texture, motifs). Neither gets watered down, and the same pair yields the exact same design system every time, complete with `DESIGN.md`, a coding prompt, and an image prompt for illustrations.

- Website: https://tasteux.com/ (中文：https://tasteux.com/zh/)
- 24 movements in the library: Bauhaus, Ukiyo-e, Constructivism, De Stijl, Dunhuang Murals, Blue-Green Landscape, Fauvism, Memphis, Art Deco, Surrealism, and more.

## Install

```sh
npx skills add tokensflow/tasteux
```

Works with Claude Code, Codex, Cursor (now Grok Build), GitHub Copilot, Antigravity, OpenCode, Devin (including former Windsurf), Pi, and other agents that read `SKILL.md`. App builders such as Lovable, v0 and Bolt can take the `.zip` or import from GitHub. Agents do not read `DESIGN.md` on their own (only Google Stitch does): add a line to `AGENTS.md` or `CLAUDE.md` such as "Read DESIGN.md before changing any UI." You can also install via `curl` or download a `.zip` on the website. To get notified of new releases, watch this repository on GitHub (Watch → Custom → Releases).

## Usage

```text
Use style-mix to style this landing page as Bauhaus × Fauvism
```

Your agent returns an exhibition-style label card, a `DESIGN.md`, a coding prompt, and an image-generation prompt, in whichever language you ask in.

For a step-by-step walkthrough, read the [guide to art movement web design](https://tasteux.com/guides/art-movement-web-design/). To see the whole process on a real page, read the [SaaS landing page demo](https://tasteux.com/guides/saas-landing-redesign/), which restyles an open-source template and links every file each step delivered.

## Repository layout

- `skill/`: the agent skill (`SKILL.md`, `schools.json`, `references/mixing.md`, `scripts/mix.mjs`, `scripts/check.mjs`)
- `site/`: the tasteux.com website source
- `scripts/`: static site build, test suite, and deployment scripts

## License

Code is released under the [MIT License](LICENSE). Museum artworks shown on the site keep their own public-domain or CC0 status, and fonts keep their own licenses.

---

## 中文说明

把两个艺术流派混成一套网页设计系统：一个流派做骨架，管版式、字体与动效；另一个做表皮，给色板、肌理与母题。两边各司其职，不折中、不拼凑，同一组搭配每次给出的都是同一套规矩，并附带网页插图用的生图提示词。

安装：`npx skills add tokensflow/tasteux`，支持 Claude Code、Codex、Cursor（现名 Grok Build）、GitHub Copilot、Antigravity、OpenCode、Devin（含原 Windsurf）、Pi 等读 SKILL.md 的 agent；Lovable、v0、Bolt 这类建站工具可以上传 `.zip` 或从 GitHub 导入。除了 Google Stitch，agent 不会自己读 `DESIGN.md`：要在 `AGENTS.md` 或 `CLAUDE.md` 里加一行「改界面前先读 DESIGN.md」。官网安装区也提供 `curl` 脚本和 `.zip` 离线包。想在流派或规则更新时收到提醒，可以在 GitHub 上关注本仓库的版本发布（Watch → Custom → Releases）。

装好以后直接对 Agent 说：

```text
用 style-mix 把首页做成构成主义 × 浮世绘
```

Agent 会按你的提问语言输出展签、完整的 `DESIGN.md`、写代码用的提示词，以及生图提示词。

代码按 [MIT 许可证](LICENSE) 发布；网站上展示的馆藏原作按各自的公有领域或 CC0 状态，字体按各自的授权。
