# Design System

独立的设计系统起步模板。基于 [GitHub Primer](https://primer.style/product/) 的设计变量，提供框架无关的 CSS、设计规范和可编辑的 SVG 宣传封面。

[设计规范](DESIGN.md) · [主题变量](styles/theme.css) · [控件](styles/controls.css) · [封面源文件](templates/cover.svg)

![抽象曲线封面示例](templates/cover.svg)

## 本地预览

使用 Node.js 24 和 npm。

```sh
npm ci
npm run dev
```

打开终端输出的地址，可切换浅色、深色和跟随系统。输入封面标题，用 `|` 分隔两行，点击「更新封面」后可导出 1600 × 900 PNG。其他文案和图形直接编辑 SVG。

- `npm run build` 构建静态预览到 dist。
- `npm test` 构建后使用本机 Google Chrome 检查主题、窄屏、标题、重置和 PNG 导出。

## React 接入

UI 组件仅支持 React。要求 React 19 和 React DOM 19。打开 `/react.html` 查看 10,000 行虚拟表格与图表。

在本仓库运行 `npm pack`，然后在使用方安装生成的本地包。仓库公开，包未发布到 npm。

```sh
npm install ../design-system/colinleefish-design-system-0.2.0.tgz
```

在 Vite 的入口文件引入一次。

```js
import '@colinleefish/design-system/styles'
```

在 index.html 的根元素上配置主题。保留原有的 lang 和其他属性。

```html
<html class="ds" data-color-mode="auto" data-light-theme="light" data-dark-theme="dark">
```

```jsx
import { Button, Input } from "@colinleefish/design-system"

export function Editor() {
  return <><Input aria-label="名称" /><Button variant="primary">保存</Button></>
}
```

将 data-color-mode 设为 light 或 dark 可强制主题。把以下覆盖放在公共样式之后。自选字体需由应用提供。

```css
.ds {
  --ds-font: Inter, system-ui, sans-serif;
  --ds-display: Georgia, serif;
  --ds-radius: 8px;
}
```

公共样式使用 ds 前缀，Primer 的基础变量会加载到根节点。项目未引入 Primer React 组件，也未绑定特定桌面框架。

## 设计实验

运行 `npm run dev` 后访问 `/demo.html` 体验服务数据表，访问 `/tempo.html` 对照节拍器和海报。两组实验都独立于公共样式。所有数据均为合成样例。

[六版并排预览](data/compare.png) · [样式变量](data/themes.css)

数据表用同一份 HTML 和交互逻辑模拟 11 种视觉方向。主题名称指参考来源，未安装各家的官方表格组件。点击服务名称查看详情，点击表头排序。趋势图按行缩放，只比较走势，跨行比较请使用 P95 数值列。

- [Primer DataTable](https://primer.style/product/components/data-table/guidelines/) 用于参考筛选、排序和分页。
- [Carbon Data Table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/specifications) 用于参考行高与工具栏。
- [Fluent 2](https://fluent2.microsoft.design/components/web/react/core/list/usage/) 用于参考列表和表格的使用场景。
- [OpenAI Apps SDK UI](https://github.com/openai/apps-sdk-ui) 面向 ChatGPT 应用。此处借鉴中性色与控件轮廓。
- [Anthropic 品牌指南](https://github.com/anthropics/skills/blob/main/skills/brand-guidelines/SKILL.md) 用于色彩和字体参考。表格布局为本项目自行设计。

## React 组件与 shadcn Registry

[React 示例](preview/react.tsx) 使用 Tailwind CSS 4 布局。组件包本身使用公共 CSS，导入 styles 后按前文配置主题即可。Button 支持 asChild，Input 透传原生属性。DataTable 使用 TanStack Table 8 与 Virtual 3，支持单层表头、固定行高、全局过滤和列排序。Trend 使用 ECharts SVG 渲染。

如需自行修改组件源码，可在本地构建 Registry。先运行 `npm run build`，再运行 `npm run preview -- --port 4291 --strictPort`。在已经初始化 shadcn 的 React 项目执行以下命令。

```sh
npx shadcn add http://localhost:4291/r/controls.json http://localhost:4291/r/data-table.json http://localhost:4291/r/trend.json
```

Registry 分发本项目定制的组件代码。仍需引入上面的公共样式，也可以复制 styles 目录并安装 @primer/primitives。生成文件位于 public/r，未部署公共 Registry 服务。
