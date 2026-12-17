# 成员卡片

## 需求
Wiki 成员展示卡片，鼠标悬浮时格言滑出，不占默认空间。

## 实现思路
用 `max-height` + `opacity` 过渡，hover 时改变 `max-height` 从 0 到固定值，配合 `margin-top` 过渡让展开更自然。移动端用 `@media (hover: none)` 降级为始终显示。

## 优点
纯 CSS，无 JS 依赖，性能好；移动端自动降级，不会出现“悬浮不可用”的问题。