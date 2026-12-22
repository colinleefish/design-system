# Colin UI

基于 shadcn/ui 的 React 19 设计系统，面向数据密集型桌面和 Web 应用。提供 Graphite 明暗主题、紧凑控件、虚拟滚动表格和趋势图。

[设计规范](DESIGN.md) · [主题变量](styles/theme.css) · [React 示例](preview/react.tsx)

## 本地预览

使用 Node.js 24 和 npm。

```sh
npm ci
npm run dev
```

在终端显示的本地地址下访问 `/gallery.html` 查看组件，或访问 `/react.html` 体验万行表格。

## React 接入

需要 React 19 和 React DOM 19。组件包尚未发布到 npm。在本仓库运行 `npm pack`，然后在应用项目中安装生成的 `.tgz` 文件。

```sh
npm install ../design-system/colinleefish-design-system-0.3.0.tgz
```

在应用入口引入样式，按需导入组件。

```jsx
import '@colinleefish/design-system/styles'
import { Button, Input, DataTable, Trend } from '@colinleefish/design-system'
```

Tailwind CSS 4 项目可改用 `@import "@colinleefish/design-system/tailwind";`，放在全局 CSS 的 `@import "tailwindcss";` 之后。

给 HTML 根元素添加 `class="ds"` 和 `data-color-mode="auto"`。将 `auto` 改为 `light` 或 `dark` 可固定主题。
