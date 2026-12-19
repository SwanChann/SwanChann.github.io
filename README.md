# Personal Web

这是一个可长期维护的 **Personal Web + Digital Garden + Research / Engineering Notebook**。内容以 Markdown / MDX 为主库，Astro 在构建时自动生成页面、标签、关联内容、RSS、Sitemap 和 Pagefind 全文索引；不需要数据库、后台或手工登记文章。

公开内容包括学习笔记、研究分析、项目记录和实践经验。原有六篇公开占位页已改写为项目索引、研究记录和建站经验；未确认的邮箱与 CSDN 链接不再公开。教学假设与研究设想仍保留明确标注，草稿示例只用于本地验证。

## 文章分类与专题索引

首页与导航以“文章分类”为入口，按研究主题自动汇集内容。16 篇专题文章覆盖生成模型与推理、机器人控制、VLM 评测、科研与 AI 协作；入口：[AI 与具身研究专题索引](https://swanchann.github.io/writing/research-discussions-reading-guide/)。公开文章直接介绍主题，保留论文引用、假设标注和实验边界；维护所需的来源记录留在 docs 中。

## 技术栈

- Astro `5.15.9`，静态输出
- TypeScript `5.9.3`
- Markdown / MDX 与 Astro Content Layer API
- Pagefind `1.5.2` 静态全文搜索
- Astro RSS `4.0.13`
- Astro Sitemap `3.6.1`
- GitHub Pages 与 GitHub Actions
- 原生 Astro 组件、CSS Variables、少量必要浏览器 JavaScript

Astro 版本不是 registry 当前最高主版本：本项目创建时本机为 Node `20.15.1`，Astro 7 要求 Node `>=22.12.0`。当前组合已按实际 Node engine 约束选择并验证；GitHub Actions 使用 Node 22。

## 本地开发

要求 Node `>=20.3.0` 和 npm `>=9.6.5`。

```bash
npm install
npm run dev
```

Astro 开发服务器会显示 `draft: true` 的内容，并标记为 local-only。Pagefind 只在生产构建后生成，因此开发服务器中的搜索页会提示先构建。

## 检查与构建

```bash
npm run check
npm run build
npm run preview
```

`npm run build` 依次执行：

```text
Astro 类型与内容检查
→ Astro 静态构建
→ Pagefind 为 dist/ 建立全文索引
```

用 `npm run preview` 打开构建产物后，可以验证真实搜索。`dist/` 和 `node_modules/` 已加入 `.gitignore`。

## 内容模型

| Collection | 目录 | 用途 | 特有字段 |
| --- | --- | --- | --- |
| Writing | `src/content/writing/` | 形成完整观点的长文 | `date` |
| Notes | `src/content/notes/` | TIL、命令、概念、调试、论文小记 | `date`, `type` |
| Projects | `src/content/projects/` | 问题、架构、实现、结果与教训 | `startDate`, `endDate`, `github`, `demo`, `paper` |
| Research | `src/content/research/` | 方向、问题、论文、实验、想法 | `date`, `topic` |
| Experience | `src/content/experience/` | 真实遇到并解决的问题 | `date`, `category` |
| VLM | `src/content/vlm/` | VLM 知识专题与资料索引 | `area`, `level`, `order`, `related` |
| Daily | `src/content/daily/` | AI 日报，按发布日期归档 | `date` |

所有 collection 共享：

- `title`, `description`
- `tags`: 跨 Writing / Notes / Projects / Research / Experience 连接内容
- `status`: `seed`, `growing`, `mature`, `evergreen`
- `draft`: 生产环境是否隐藏
- `featured`: 首页或列表的精选信号
- `updated`, `aliases`（可选）

完整 schema 在 `src/content.config.ts`。模板在 `docs/content-templates/`，不会被 Astro 当作正式内容发布。

## 阅读与视觉设计

网站采用以阅读为中心的纯色布局：参考 [Eugene Yan](https://eugeneyan.com/) 的主题导读与栏目分工，以及 [Lil’Log](https://lilianweng.github.io/) 的简洁文章列表、正文宽度与标题层次。浅色以白底为主，深色以炭灰为主；保留系统字体、搜索和主题切换。

首页按“个人介绍 → 主题导读 → 最近文章 → 论文研读 → AI 日报 → 此刻”组织。`/start-here/` 提供视觉语言模型、生成模型与推理、具身智能与导航、AI 与科研工作流四个入口；主题定义在 `src/data/topics.ts`，文章通过 collection 的公开条目及 tags 自动匹配，精选内容优先，不维护硬编码文章清单。笔记、研究、经验和标签可从导读及首页下方进入。

文章页采用独立正文栏和桌面侧栏目录；窄屏目录默认折叠。VLM 首页先展示阅读路线与按领域分组的专题索引，再提供术语范围、模型信息流和研究方向。旧星海背景图片保留在仓库中，但不再加载或预加载。内容 schema 和已有 URL 保持不变。

## VLM Knowledge Hub

`/vlm/` 是总导航页：系统链、领域卡片和三条学习路径从 `vlm` collection 及少量导航数据生成。20 个独立 Markdown 专题/资料页在 `src/content/vlm/`，其中视觉能力另有 4 个二级专题；页面共用站点配色、排版、目录、前后页与相关专题导航。`/vlm/my-research/` 把个人观察、假设和实验结果分开记录，当前没有可复算的个人实验结果。

新增专题从 `docs/content-templates/vlm.md` 复制。`area` 决定首页分组，`order` 决定学习顺序，`level` 表示学习优先级，`related` 填其他专题文件名（不带扩展名）；`draft: true` 在生产构建中不生成路由。新增概念同步更新 Glossary，新增论文同步更新 Sources 与 [覆盖矩阵](docs/VLM_KNOWLEDGE_COVERAGE.md)。VLM 专题进入 Pagefind 和 sitemap；主 RSS 仍只收录 Writing，AI 日报有独立 RSS。

总导航以“阅读地图”组织模型基础、视觉能力、研究方法三条主线。全部20个内容页以范围和概念框架建立上下文，在对应概念内部使用图片、箭头、表格、视频或交互例子，逐步解释输入、处理、输出与研究判断。术语库的40个原有条目提供实例与展开链接，资料索引提供按问题组织的阅读路线。示例数字标明教学设定，不能用术语链代替讲解，也不能将“概念已出现”等同于“概念已讲清”。

4张 AI 教学插图保存在 `public/images/vlm/`，用于9处概念讲解；图注明确区分示意图、模型真实激活、严格变换对和真实视频数据。生成模式与完整提示词记录在 [vlm-image-prompts.json](docs/vlm-image-prompts.json)。插图使用 WebP、描述性 alt、固定宽高和延迟加载。

构建后运行 `python scripts/check-vlm-links.py --base /` 检查专题路由、内部链接和锚点，并运行 `python scripts/check-vlm-rendering.py --base /` 检查正文是否残留加粗标记、图片是否存在及 alt/宽高是否完整。模拟 GitHub Pages 项目子路径时，设置 `BASE_PATH=/personal-site` 构建，再将两项检查的 `--base` 改为 `/personal-site/`。

## Digital Garden 状态

- `seed`：刚记录的想法，允许很短。
- `growing`：仍在持续补充和修正。
- `mature`：结构和证据已经比较完整。
- `evergreen`：需要长期维护的核心知识页。

状态只表达内容成熟度，不代表事实可信度或研究质量。研究结论仍需单独给出数据、方法和证据。

## 论文研读

[论文研读](https://swanchann.github.io/papers/) 按研究进展不定期更新。每篇聚焦一项工作，默认按最近更新排序。页面可按主题筛选，首页展示最近三篇，独立订阅源为 `/papers/rss.xml`。

```bash
npm run new:paper -- "论文简称与核心问题"
```

命令在 `src/content/notes/` 生成 `type: paper` 的草稿，正文来自 [研读模板](docs/content-templates/paper.md)。建议使用简短的英文文件名作为稳定链接，标题可在文件内单独修改。补充摘要、标签、论文及代码链接，核对主图与主实验的来源、数据和使用许可，再设为 `draft: false`。配图可放在 `public/images/papers/<slug>/`，直接放在 `notes/` 下的文章用 `../../images/papers/<slug>/` 引用。

所有论文笔记保留唯一的 `/notes/<slug>/` 地址，自动收录到研读栏目、笔记、标签和搜索。修改时保留原始 `date`，调整 `updated`。日报和主文章 RSS 的范围不变。

## AI 日报与讨论整理

AI 日报入口是 `/daily/`，首页和主导航均可进入；独立订阅源为 `/daily/rss.xml`。使用：

```bash
npm run new:daily -- "AI 日报｜当日重点"
```

命令按上海时区生成 `src/content/daily/YYYY-MM-DD.md`，默认草稿且拒绝覆盖同日文件。每条新闻记录事件日期、一手链接、事实、个人解读和局限；审核后改为 `draft: false` 并正常构建发布。归档按 `date` 排序，旧期修订仅更新 `updated`。首期试刊（2026-11-08）现已加入内容集合；没有定时自动发布任务。完整维护约定见 [本轮内容记录](docs/content-refresh-2026-11-08.md)。

本轮新增的五篇论文笔记与一篇研究总览来自可访问的本地讨论材料，未声称读取全部网页端 ChatGPT 历史。方法依据链接到原论文，个人想法明确标为待验证。

## 添加 Writing

可以复制 `docs/content-templates/writing.md`，也可以运行：

```bash
npm run new:writing -- "Why Research Needs an OS"
```

生成的文件默认 `draft: true`：

```yaml
---
title: "Why Research Needs an OS"
description: "Thoughts on building a personal AI-assisted research workflow."
date: 2026-08-13
updated: 2026-08-13
tags:
  - Research OS
  - AI Agent
status: growing
draft: false
featured: true
---
```

保存到 `src/content/writing/your-slug.md` 后，会自动进入 Writing、Tags、搜索、RSS、首页 Latest Writing 和相关内容计算，不需要修改页面代码。

## 添加 Note

```bash
npm run new:note -- "Agent Harness"
```

```yaml
---
title: "Agent Harness"
description: "A short concept note."
date: 2026-08-13
updated: 2026-08-13
type: concept
tags:
  - AI Agent
status: seed
draft: false
featured: false
---
```

`type` 可选值：`til`, `debug`, `paper`, `tool`, `concept`, `learning`, `setup`。

## 添加 Project

```bash
npm run new:project -- "Project Name"
```

Project 的 `github`, `demo`, `paper`, `startDate`, `endDate` 都是可选字段。首页 Selected Projects 自动读取 `featured: true` 且非 draft 的项目。

```yaml
---
title: "Project Name"
description: "The problem and scope in one sentence."
updated: 2026-08-13
status: growing
featured: true
tags:
  - Robotics
draft: false
startDate: 2026-01-01
# github: https://github.com/YOUR_GITHUB_USERNAME/REPOSITORY
---
```

## 添加 Research

```bash
npm run new:research -- "Embodied Navigation"
```

Research 必须填写 `topic`，正文适合组织研究问题、证据、阅读路径、实验和想法。不要把计划或工程 smoke test 写成已完成的科研成果。

## 添加 Experience

```bash
npm run new:experience -- "How I Fixed the Problem"
```

`category` 可选值：`debugging`, `deployment`, `environment`, `workflow`, `tooling`, `infrastructure`。Experience 应记录真实问题、诊断证据、解决过程和验证；短小的新发现更适合 Notes。

## Markdown 与 MDX

普通内容优先 `.md`。只有需要内容组件时才使用 `.mdx`：

```mdx
import ExperimentResult from '../../components/ExperimentResult.astro';

<ExperimentResult
  label="Evaluation"
  successRate={0.87}
  fps={12.4}
  sample={false}
/>
```

构建管线支持 MDX，但普通内容继续优先使用 Markdown。真实指标必须同时说明数据集、分母、评估协议和证据边界。

## Draft、排序与关联内容

- 本地开发显示 draft；生产构建不生成 draft 路由，也不会将其放入列表、Tag、Related Content、RSS、Sitemap 或 Pagefind。
- Writing 按 `date` 降序；Notes / Research / Experience 按 `updated` 优先、否则按 `date`；Projects 先展示 featured，再按 `startDate`。
- Related Content 使用最简单的 shared-tags 分数；同标签越多越靠前，相同分数按最近更新时间排序。

## 首次配置

先修改三个位置：

1. `src/config/site.ts`：姓名、标题、简介、GitHub、CSDN、Email 和可选身份入口。
2. `src/data/now.ts`：当前 Working on / Learning / Building。
3. `src/content/`：删除或改写所有带 `Sample / Placeholder` 的样例。

`src/config/site.ts` 是页面身份信息的唯一来源。`astro.config.mjs` 中的生产 origin / base path 由部署环境变量控制，因为 Astro 配置在构建发生前执行。

本地模拟某个公开地址时，可复制 `.env.example` 为 `.env`：

```dotenv
SITE_URL=https://YOUR_GITHUB_USERNAME.github.io
BASE_PATH=/personal-site
```

不要把 secret 写入 `.env`；本项目不需要部署 secret。

## 首页数据来源

- Now：`src/data/now.ts`
- Selected Projects：Projects 中 `featured: true`
- Latest Writing：最新公开 Writing
- 论文研读：最近更新的三篇公开论文笔记
- 身份链接：`src/config/site.ts`

因此添加内容不需要修改 `src/pages/index.astro`。

## 站点背景

- 背景资产：`public/images/star-sea-background.webp`
- 路径与预加载：`src/layouts/BaseLayout.astro`
- 浅色 / 深色遮罩：`src/styles/global.css` 中的 `--backdrop-tint-*` tokens

替换背景时可以保留同一文件名；推荐使用经过压缩的 WebP，并在浅色、深色和窄屏视口下重新检查文字可读性。背景是装饰层，不承载需要辅助技术读取的信息。

## Search

Pagefind 在 `npm run build` 的最后一步扫描 `dist/`。搜索页为 `/search/`，索引范围包括公开的 Writing、Notes、Projects、Research 和 Experience。页面通过构建后的 `pagefind/pagefind-component-ui.js` 加载真实静态索引，并可按内容类型过滤；没有假的前端过滤器。

GitHub Pages 的项目仓库 base path 由 `astro.config.mjs` 和 `src/utils/paths.ts` 统一处理，Pagefind bundle 也从同一个 base path 加载。

## Giscus

Giscus 只预留给 Writing。默认配置为空，不加载脚本、不显示评论，也不会报错。

启用步骤：

1. 在目标公开 GitHub 仓库启用 Discussions。
2. 安装并授权 [Giscus App](https://github.com/apps/giscus)。
3. 在 [giscus.app](https://giscus.app/) 选择仓库和 Discussion category。
4. 将生成配置中的 `repo`, `repoId`, `category`, `categoryId` 填入 `src/config/giscus.ts`。
5. 保持 `mapping: 'pathname'`，然后运行 `npm run build`。

不要填写假的 ID。四个必填值中任何一个为空时，评论保持禁用。

## RSS 与 Sitemap

- Writing RSS：`/rss.xml`
- AI 日报 RSS：`/daily/rss.xml`
- Sitemap index：构建输出中的 `/sitemap-index.xml`

两者只包含生产环境实际发布的内容。Sitemap 由 `@astrojs/sitemap` 根据最终 `site` 和 `base` 生成。

## GitHub Pages 部署

`.github/workflows/deploy.yml` 在 `main` push 或手动触发时执行 `npm ci → npm run build → upload → deploy`。

1. 在 GitHub 创建空仓库并把本地仓库连接、推送；本项目没有代替你执行远程操作。
2. 仓库进入 **Settings → Pages → Build and deployment**。
3. 将 Source 设为 **GitHub Actions**。
4. 确认默认分支为 `main`。
5. push 后在 Actions 中查看 `Deploy to GitHub Pages`。

两种 GitHub Pages 仓库会自动识别：

- `YOUR_GITHUB_USERNAME.github.io`：`https://YOUR_GITHUB_USERNAME.github.io/`，base 为 `/`。
- 普通仓库 `personal-site`：`https://YOUR_GITHUB_USERNAME.github.io/personal-site/`，base 为 `/personal-site`。

workflow 当前使用 GitHub 官方 Actions 主版本：`actions/checkout@v7`, `actions/setup-node@v7`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`。

## Custom Domain

有域名以后再执行：

1. 在仓库 **Settings → Pages → Custom domain** 填入域名。
2. 按 GitHub 提示设置 DNS：apex 域名通常使用 GitHub Pages 的 A/AAAA 记录；子域名通常以 CNAME 指向 `YOUR_GITHUB_USERNAME.github.io`。以 GitHub 当时显示的官方值为准。
3. 在仓库 **Settings → Secrets and variables → Actions → Variables** 新建：
   - `SITE_URL=https://example.com`
   - `BASE_PATH=/`
4. 可将仅包含域名的 `public/CNAME` 提交到仓库；当前没有创建，因为真实域名未知。
5. DNS 生效后在 Pages 设置启用 **Enforce HTTPS**。
6. 重新构建并检查 canonical、RSS 和 Sitemap 是否指向新域名。

## 隐私与分析

V1 没有广告、Google Analytics、Cookie、登录或用户追踪。以后确有需要时可以单独评估 Cloudflare Web Analytics、Plausible 或 Umami；当前架构不依赖它们。

## 主要目录

```text
src/
├── components/          # Astro UI、SEO、TOC、Giscus、内容卡片
├── config/              # 站点身份与可选 Giscus
├── content/             # Markdown / MDX 内容主库
├── data/                # Now 等小型结构化数据
├── layouts/             # 全站与内容详情布局
├── pages/               # 路由入口
├── styles/              # Design Tokens 与全局排版
└── utils/               # 路径、排序、标签、关联内容、日期
docs/
├── ARCHITECTURE.md
└── content-templates/
scripts/
└── new-content.mjs
```

架构细节见 `docs/ARCHITECTURE.md`；未来 Agent 约束见 `AGENTS.md`；当前项目里程碑见 `PROJECT_STATE.md`。

## 样例内容

以下内容都明确标记为 `Sample / Placeholder`，没有虚构个人经历或科研成果：

- Writing：Why I Am Building a Personal Research OS（MDX）
- Notes：TIL: A Personal Website Can Be a Knowledge Base；Draft Content Example
- Projects：Personal Research OS；Quadruped Visual Navigation；Power Grid VLM
- Research：Embodied Navigation
- Experience：Building a Markdown-First Personal Website

发布个人网站前，可以直接删除这些文件，再用模板或 `npm run new:*` 创建真实内容。
