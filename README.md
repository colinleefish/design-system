# Colin UI

Colin UI 是一套基于 shadcn/ui 的 React 组件，适合需要在有限空间内展示大量数据的桌面和 Web 应用。提供紧凑的按钮和输入框、虚拟滚动表格、趋势图，以及 Graphite 明暗主题。

## 安装

需要 React 19 和 React DOM 19。

```sh
npm install @colinleefish/design-system
```

## 快速开始

在应用根元素上添加 `ds` 类。主题设为 `auto` 跟随系统，也可以指定 `light` 或 `dark`。

```jsx
import '@colinleefish/design-system/styles'
import { useState } from 'react'
import { Button, Input } from '@colinleefish/design-system'

export default function App() {
  const [query, setQuery] = useState('')

  return (
    <main className="ds" data-color-mode="auto">
      <Input
        aria-label="搜索服务"
        placeholder="搜索服务"
        value={query}
        onChange={event => setQuery(event.target.value)}
      />
      <Button onClick={() => setQuery('')}>清空</Button>
    </main>
  )
}
```

使用 Tailwind CSS 4 时，可在全局样式的 `@import "tailwindcss";` 之后加入 `@import "@colinleefish/design-system/tailwind";`，替代上面的 `styles` 导入。

[表格与趋势图示例](https://github.com/colinleefish/design-system/blob/main/preview/react.tsx) · [主题变量](https://github.com/colinleefish/design-system/blob/main/styles/theme.css)
