# 成员卡片

## 需求
Wiki 成员展示卡片，鼠标悬浮时格言滑出，不占默认空间。

## 实现思路
用 `max-height` + `opacity` 过渡，hover 或键盘聚焦（`:focus-within`）时改变 `max-height` 从 0 到固定值，配合 `margin-top` 过渡让展开更自然。移动端用 `@media (hover: none)` 降级为始终显示。

## 优点
纯 CSS，无 JS 依赖，性能好；鼠标、键盘、触屏三类输入方式都能看到格言。
