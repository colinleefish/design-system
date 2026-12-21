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

## Vue / React 接入

在本仓库运行 `npm pack`，然后在使用方安装生成的本地包。仓库公开，包未发布到 npm。

```sh
npm install ../design-system/colinleefish-design-system-0.1.0.tgz
```

在 Vite 的入口文件引入一次。

```js
import '@colinleefish/design-system/styles'
```

在 index.html 的根元素上配置主题。保留原有的 lang 和其他属性。

```html
<html class="ds" data-color-mode="auto" data-light-theme="light" data-dark-theme="dark">
```

```html
<!-- Vue -->
<button class="ds-button" data-primary>保存</button>
```

```jsx
// React
<button className="ds-button" data-primary="">保存</button>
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
