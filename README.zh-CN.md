# My Kit Style Manual（MyKSM）

[English](README.md) · **简体中文** · [在线示例](https://syskuku.github.io/MyKSM/)

一个开源的**设计系统文档网页 starter**：用 HTML、CSS 和原生 JavaScript 做成，无构建步骤、无第三方依赖。页面包含组件目录、hash 路由、搜索、明暗主题切换、中/英文界面切换、代码预览，以及三种设计语气的变体示例。

> **重要边界：这是公开 starter，不是完整私有文档。**
> 本仓库保留了全部 57 个组件槽位，但只有 **6 个完整示例页面**；其余 51 个故意显示为 **Empty slot**。完整的 MyKSM 私有设计系统、全量设计内容与品牌不在开源范围内。只开源文档程序源码（MIT）与有授权的示例，详见 [NOTICE.md](NOTICE.md) 和下方「开源边界」。

## 本地运行

无需安装依赖或构建。

```bash
python -m http.server 8080
# 打开 http://localhost:8080/#/overview
```

也可以使用任意静态文件服务。在线示例：[https://syskuku.github.io/MyKSM/](https://syskuku.github.io/MyKSM/)

## 已包含

| 项目 | 内容 |
| --- | --- |
| 文档外壳 | 组件目录、hash 路由、搜索（Ctrl/⌘ K）、响应式布局 |
| 主题 | 卡其浅色主题 + 深色主题（右上角 `#themeToggle`） |
| 语言 | 中文 / English 界面切换（右上角 `#langToggle`） |
| 示例组件 | Button、Checkbox、Switch、Badge、Tabs、Toast |
| 变体示例 | `/variants` — 同一设计系统的 Standard、Compact、Editorial 三种语气 |
| 空槽位 | 其余 51 个组件仍保留在目录中，进入后显示明确的 Empty slot 页面 |

具体 demo 集合由 `data.js` 的 `"demo": true` 决定；`previews.js` 只实现这六个交互示例。搜索仍然覆盖 57 个组件名称。

## 目录

```text
index.html         文档外壳：顶栏、侧栏、搜索框、toast 区域
styles.css         基础文档外壳样式（公开子集）
styles-v11.css     卡其主题、深色模式、右上角控制项、变体页
demo.css           六个 demo 与 Empty slot 页面的样式
data.js            57 个组件槽位 + 六个 demo 的完整元数据
data-en.js         六个 demo 的英文元数据
previews.js        六个交互预览
app.js             路由、侧栏、搜索、中英与明暗主题状态、TOC
ui-en.js           英文界面文案字典
favicon.svg
README.md / README.zh-CN.md
LICENSE            MIT（代码）
NOTICE.md          内容、品牌与私有设计的边界
```

## 增加你自己的组件

1. 在 `data.js` 中挑一个空槽位，填入真实来源的 `desc`、`usage`、`variants`、`states`、`a11y`、`props`、`related`、`code`、`api` 字段，把 `demo: true` 并去掉 `placeholder`。
2. 在 `previews.js` 中添加对应的 `P.<slug> = { html, bind(root) { ... } }`。
3. 在 `demo.css` 中写预览样式（实时预览舞台始终重置为浅色卡其变量）。
4. 如需英文元数据，补充 `data-en.js`；如需英文界面标签，补充 `ui-en.js`。
5. 重新检查页面路由、深色主题与 390px 视口。

## 设计令牌

- 默认主色：**卡其** `#827149`
- 纸色背景：`#F7F1E4`
- 深色模式：`html[data-theme="dark"]` 覆盖 CSS 变量；文档壳层变暗，组件实时预览舞台保持浅色标本。
- 语言：`data-lang="en"` 配合界面字典与组件英文数据；英文内容为机器辅助初稿，正式使用前请校对。

## 变体示例

`#/variants` 展示三种语气：**Standard / 标准**（默认大圆角与留白）、**Compact / 紧凑**（高密度工作台）、**Editorial / 杂志**（大字号、少装饰）。三者共享语义色、圆角尺度与无障碍要求。

## 开源边界（请先读）

本仓库公开的是**文档程序代码**与少量示例内容，采用 MIT（见 [LICENSE](LICENSE)）。

**不在开源范围内：**
- MyKSM 名称、标志与品牌身份；
- 完整的私有 MyKSM 字段指南及其全部 57 个精心设计的组件页面；
- 本仓库中不存在的私有图片、设计内容、字体与内部来源材料。

**公开 starter 中：**
- 57 个槽位全部保留，便于目录结构完整；
- 仅 Button、Checkbox、Switch、Badge、Tabs、Toast 六个槽位有完整示例；
- 其余 51 个槽位显示 **Empty slot**，请用自己的文案、组件和示例填充；
- 不包含第三方 UI 源码、私有字体或私有图片素材。

若你基于 MyKSM 改编自己的设计系统，请替换名称、示例文案与 demo 内容。更细节的品牌/内容边界见 [NOTICE.md](NOTICE.md)。

## 配套 Skill

设计系统网页构建 skill 已单独放在仓库：**[syskuku/myksm-design-system-builder](https://github.com/syskuku/myksm-design-system-builder)**。

它帮助 AI 从设计文档、界面截图与代码文件出发，完成取证 → token / 组件清单 → 页面搭建 → 主题/语言切换 → 验证 → 边界交付；其中包含 `SKILL.md`、质量检查表与源码扫描脚本。中文 README 在 [该仓库的 README.zh-CN.md](https://github.com/syskuku/myksm-design-system-builder/blob/main/README.zh-CN.md)。

## 许可

代码部分为 MIT。详细授权和内容边界以 [LICENSE](LICENSE) 与 [NOTICE.md](NOTICE.md) 为准。
