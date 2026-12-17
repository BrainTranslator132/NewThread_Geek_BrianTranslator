# CSS 学习笔记

## 1. CSS 是什么
- CSS = Cascading Style Sheets，层叠样式表，负责给 HTML 骨架“穿衣服、排版、做动效”。
- 语法：`选择器 { 属性: 值; }`
- 注释：`/* 注释内容 */`。CSS 不是 C 语言写的，只是借用了 C 系注释风格，避免 `//` 与 URL 冲突。
- CSS 标准由 W3C / CSS Working Group 制定；日常查属性首选 MDN。

## 2. 如何与 HTML 联动
### 三种引入方式
1. 外链（推荐）：
```html
<link rel="stylesheet" href="./style.css">
```
2. 内嵌：
```html
<head>
  <style>
    p { color: red; }
  </style>
</head>
```
3. 行内（应急/少用）：
```html
<p style="color: red;">文字</p>
```

### 联动流程
1. HTML 用标签、`class`、`id` 给元素贴身份。
2. CSS 用选择器找到元素并应用规则。
3. 浏览器把 HTML 解析为 DOM，再结合 CSS 规则渲染页面；JS 后续操作 DOM。
4. `<link>` 放在 `<head>` 会阻塞渲染直到 CSS 加载解析完成，避免页面先裸奔闪烁（FOUC）。

### 外链 vs 内嵌
- 功能一样都能生效；
- 外链可多页面复用、可缓存、结构与样式分离、便于维护，正式推荐外链。

## 3. 选择器
### 基础
- 标签：`p { }`
- 类：`.card { }`，对应 `class="card"`
- ID：`#quote-btn { }`，对应 `id="quote-btn"`，页面唯一
- 通配：`* { }`，所有元素
- 伪类：`:hover`、`:root`（根元素 `<html>`）、`:first-child`、`:nth-child(2)`、`:last-child`

### 层级与组合
- 后代（空格）：`.tags li` 选 `.tags` 里面所有 `li`，可以多层 `.page .card .tags li`
- 直接子元素：`.card > .tags`
- 相邻兄弟：`h1 + p`
- 后续兄弟：`h1 ~ p`
- 同一元素同时多个类（连写）：`.card.dark`
- 逗号并集：`.a, .b`
- 注意：选择器语法里空格表示“里面/后代”；HTML 的 `class` 属性里空格是分隔多个类。

### class 与 id 怎么选
- 样式优先用 class，可复用、可组合、优先级适中；
- id 留给 JS `getElementById` 或页面唯一标识，样式用 id 容易导致优先级过高难覆盖。

## 4. 层叠、继承、优先级
### 继承
- 主要继承文字类属性：`color`、`font-family/size/weight/style`、`line-height`、`text-align`、`letter-spacing`、`word-spacing`、`white-space`、`cursor`、`visibility`、`list-style`、CSS 自定义变量。
- 不继承盒子/布局类：`width/height`、`margin/padding/border`、`background`、`display`、`position`、`box-shadow` 等。
- 不需要死背，记住“管文字的多继承，管盒子占位的不继承”，忘了查 MDN。

### 优先级
- 从低到高：标签 → 类/伪类/属性 → ID → 行内 style → `!important`（不推荐滥用）。
- 同级：后写的覆盖先写的。
- 父给子的 `align-items` 和子自己的 `align-self` 不是优先级打架，是父统一指令与子单独开小灶。

### 覆盖与默认样式
- 浏览器有默认样式表：`body` 默认约 8px margin；`h1` 大字号加粗；`ul` 有 padding 和圆点；`a` 蓝紫色下划线；块级元素竖排。
- 我们写 `margin: 0`、`list-style: none` 就是在覆盖默认值。
- 子元素覆盖只影响同一属性，不会清空其他属性变“裸设置”；没写的可继承属性仍继承父级。

## 5. 盒模型
### 四层
- `content` 内容
- `padding` 内边距
- `border` 边框
- `margin` 外边距

### box-sizing
- 默认 `content-box`：`width` 只算内容，padding/border 额外加胖盒子。
- `border-box`：`width` 包含 content + padding + border，尺寸更好控。
- 项目开头常用：
```css
* { box-sizing: border-box; }
```

### margin / padding 简写
- 1 值：四边
- 2 值：上下、左右
- 3 值：上、左右、下
- 4 值：上、右、下、左（顺时针）
- `0` 不写单位；非零必须写单位。
- `margin: 0 auto;`：上下 0，左右自动平分，块级元素有明确宽度时水平居中。
- 垂直相邻元素 margin 会折叠，取较大值，不是相加。
- 单边属性：`margin-top`、`margin-bottom`、`padding-left` 等；横杠后是方向子类。

### 尺寸限制
- `width: 380px; max-width: 92%;`：大屏定宽，窄屏不超过父容器/视口 92%，防止溢出。
- 375px 是常见手机逻辑宽度；92% 是留左右各约 4% 边距的经验值，不是算出来的唯一答案。
- 子元素超过父容器默认会溢出 `visible`；可用 `max-width: 100%`、Flex 收缩或父级 `overflow: hidden/auto/scroll` 处理。

### 边框、圆角、阴影
- `border: none;` 去掉边框。
- `border-radius: 20px;` 圆角；`border-radius: 999px;` 足够大时成胶囊形。
- `box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);`
  - 第 1 个：水平偏移
  - 第 2 个：垂直偏移
  - 第 3 个：模糊半径
  - 第 4 个：颜色与透明度

## 6. 颜色、单位、文字
### 颜色
- 十六进制：`#5b8def`、`#fff`、`#000`
- `rgb(91, 141, 239)`
- `rgba(0, 0, 0, 0.08)`：红绿蓝 + alpha 透明度（0 全透明，1 不透明）
- CSS 变量必须以 `--` 开头：`--accent: #5b8def;`，使用 `var(--accent)`；通常在 `:root` 定义。

### 单位
- `px` 像素
- `%` 相对父容器对应尺寸
- `em` 相对当前元素字号；如字号 14px，`1.5em ≈ 21px`
- `rem` 相对根元素 `html` 字号，默认 16px
- `vh / vw` 相对浏览器视口高/宽

### 字体与行高
- `font-family: system-ui, -apple-system, "Microsoft YaHei", sans-serif;`
  - 从左到右找可用字体；缺中文字形也会回退后面的字体；
  - `-apple-system` 是系统字体关键字，不是具体字体文件。
- `font-size` 字号；`line-height` 行高，写无单位数字（如 `1.5`）表示字号的倍数，随字号缩放。
- `text-align: left/center/right/justify`；`justify` 是两端对齐。
- `letter-spacing` 字间距；`word-spacing` 英文单词间距；`white-space: nowrap` 文本强制不折行。

### 防止动态内容塌陷
- `min-height: 1.5em;` 给座右铭区留最低高度，换长短句时布局不跳动；
- 是“最小高度”，内容换行后会自然变高，不会裁切；和 `line-height` 不冲突。

## 7. 布局
### 普通文档流
- 块级元素从上到下竖排；
- 行内元素随文字横排，宽高由内容决定。
- 老方案：`display: inline-block`（可横排且能设宽高）、`float: left/right`（文字环绕），了解即可。

### Flexbox（弹性布局）
- 写在父容器：`display: flex;`，只影响直接子元素，不继承。
- `flex-direction` 决定主轴方向：
  - `row` 默认：主轴水平，交叉轴垂直
  - `column`：主轴垂直，交叉轴水平
  - `row-reverse / column-reverse` 反向
- 核心对齐（默认 row 时）：
  - `justify-content`：沿**主轴**排列整体内容（水平居中/分散等）
  - `align-items`：沿**交叉轴**对齐**每一行内每个子项**；默认 `stretch` 拉伸，容器没有额外高度时居中/靠边看不出效果
  - `align-content`：多行换行后，管**多行整体**在交叉轴分布，单行无效
  - 子项 `align-self`：单独覆盖自己的交叉轴对齐
- 换行与间距：
  - `flex-wrap: wrap;` 放不下换行；`wrap-reverse` 反向换行；`nowrap` 不换行
  - `gap: 8px;` 子项之间间距，不是四周都加；可 `gap: 行 列`、`row-gap`、`column-gap`
  - `flex-wrap` 与 `white-space: nowrap` 不冲突：前者管子项排列，后者管文本折行
- 子项伸缩与顺序：
  - `flex-grow` 剩余空间放大比例
  - `flex-shrink` 空间不足收缩比例
  - `flex-basis` 初始主轴尺寸
  - `flex` 三者简写
  - `order` 改显示顺序，默认 0，按 HTML 顺序
- 改 `flex-direction` 后主轴/交叉轴互换，`justify-content` 和 `align-items` 的作用方向跟着换，但属性名不变。

### Grid（网格，了解）
```css
display: grid;
grid-template-columns: 1fr 1fr;
grid-template-rows: 1fr 1fr;
gap: 12px;
```
- `fr` 是剩余空间比例单位，`1fr 1fr` 两等分；
- 适合严格二维行列布局。

## 8. 交互、过渡、显隐
- `cursor: pointer;` 鼠标变小手。
- `:hover` 鼠标悬停状态，HTML 里不用写。
```css
#quote-btn {
  transition: transform 0.2s, filter 0.2s;
}
#quote-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
}
```
- `transform` 变换（平移/旋转/缩放），`translateY(-2px)` 上移 2px；
- `filter` 滤镜，`brightness(1.08)` 提亮 8%；
- `transition` 定义属性变化时的平滑过渡；逗号分隔多个属性是**同时开始**各自插值，不是顺序执行；要延迟可加 `transition-delay`。
- `visibility: hidden`：隐身但占位；`display: none`：彻底不占位。

## 9. 响应式与媒体查询
```css
@media (max-width: 768px) {
  .card { width: 92%; }
}
```
- 类似 CSS 的 `if` 条件分支；
- 窗口尺寸变化时浏览器实时重新判断；
- 通常写在普通规则后面，后写覆盖先写；
- 配合 `<meta name="viewport">` 实现移动端正常显示。

## 10. 调试与检查
- F12 → Elements 看 DOM 结构；Styles 看命中的 CSS 和来源；
- 在 F12 里改样式只改浏览器内存副本，刷新恢复，不会破坏源文件；
- 实验对齐效果可临时给容器加 `height` 和虚线 `border` 观察；
- VS Code 装 Live Server 实时刷新；Prettier 自动格式化。

## 11. 本项目 CSS 回顾
- `:root` 定义配色变量；
- `* { box-sizing: border-box; }`；
- `body` 去 margin、`min-height: 100vh`、Flex 双向居中、背景字体；
- `.card` 宽度、最大宽度、padding、圆角、阴影、文字居中；
- `.avatar / h1 / .bio` 字号颜色间距；
- `.tags` 去圆点、Flex 横排、`flex-wrap: wrap`、`gap`；`.tags li` 胶囊标签；
- `#quote-btn` 按钮 + `transition` + `:hover`；
- `#quote` 座右铭文字 + `min-height: 1.5em` 防跳；
- 暗色主题方案：`body.dark` 修改变量 + `classList.toggle("dark")`，因图标不好看暂未启用。

## 12. 拓展待补清单
- [ ] `position` 定位（relative / absolute / fixed / sticky）——已记入待学
- [ ] `float`、`inline-block` 老布局细节
- [ ] Grid 完整属性
- [ ] Flex 完整属性与 `align-content` 多行实验
- [ ] CSS 优先级完整计算与层叠上下文
- [ ] 伪元素 `::before / ::after`
- [ ] 动画 `@keyframes` 与 `animation`
- [ ] 变量作用域与主题切换细节
- [ ] `rem / em / vw / vh` 综合响应式方案