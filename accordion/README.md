# 手风琴折叠面板

## 需求
FAQ 类内容折叠展示，节省页面空间，同时只展开一项避免页面过长。

## 实现思路
点击 header 切换父级 item 的 `open` 类，CSS 用 `max-height` 过渡控制展开收起。JS 先关闭所有面板，再打开当前，保证单开；同时同步 `aria-expanded` 与 `aria-hidden`，方便键盘和读屏用户使用。

## 优点
纯 CSS 过渡流畅；JS 逻辑简单易维护；单开逻辑符合 Wiki FAQ 阅读场景。
