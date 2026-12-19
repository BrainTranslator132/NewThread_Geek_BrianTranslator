# HTML 学习笔记

## 1. HTML 是什么
- HTML = HyperText Markup Language，超文本标记语言。
- 负责网页的“骨骼/结构”，用标签把内容包起来并说明它是什么。
- 不是编程语言，而是标记语言；由浏览器解析并构建 DOM。

## 2. 基本骨架
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>页面标题</title>
  <link rel="stylesheet" href="./style.css">
</head>
<body>
  <!-- 页面可见内容 -->
  <script src="./script.js"></script>
</body>
</html>
```

### 各部分含义
- `<!DOCTYPE html>`：声明使用 HTML5，永远写在第一行。
- `<html>`：根标签，包住整个页面；`lang="zh-CN"` 表示中文页面。
- `<head>`：页面头部，放给浏览器/搜索引擎看的元信息，不直接显示。
- `<body>`：页面主体，用户能看到的内容都放这里。
- 在 VS Code 里新建 `.html` 后输入 `!` 再按 Tab，可以生成基础骨架。

## 3. 标签配对与嵌套
### 配对规则
- 普通标签成对出现：`<p>内容</p>`，结束标签多一个 `/`。
- 口诀：**后开先关**，不能交叉嵌套。
- 错误示例：`<p>我是<strong>加粗</p>文字</strong>`。
- 正确示例：`<p>我是<strong>加粗</strong>文字</p>`。

### 空标签（不配对）
- `meta`、`link`、`img`、`br`、`input`
- `script` 虽然引入外部文件，但必须写结束标签：`<script src="./script.js"></script>`。

### 浏览器容错
- 浏览器会自动修正不规范结构，比如把 `<p><div>...</div></p>` 中的 `div` 挪到 `p` 外面。
- 不能依赖这种容错，否则 DOM 结构和样式选择会乱；要用 F12 → Elements 看真实 DOM。

## 4. 容器概念：div 与 span
- HTML 用“容器”描述嵌套结构，像大箱套小盒。
- `div` = division，块级容器：
  - 独占一行；
  - 默认撑满父容器；
  - 可以设置宽高；
  - 用于布局大区块。
- `span` = 范围/跨度，行内容器：
  - 不独占一行，跟着文字走；
  - 宽高默认由内容撑开；
  - 用于给一小段文字单独加样式；
  - 行内元素直接设宽高通常无效，需改成 `display: inline-block` 或 `block`。

## 5. 常用标签（含英文含义）
| 标签 | 英文/含义 | 作用 |
|---|---|---|
| `h1~h6` | heading 1~6 | 1~6 级标题 |
| `p` | paragraph | 段落 |
| `div` | division | 块级容器 |
| `span` | span | 行内容器 |
| `ul` | unordered list | 无序列表，小圆点 |
| `ol` | ordered list | 有序列表，1. 2. 3. |
| `li` | list item | 列表项，必须放在 `ul`/`ol` 里 |
| `a` | anchor | 超链接 |
| `img` | image | 图片 |
| `button` | button | 按钮 |
| `main` | main | 页面主体区域 |
| `header` / `footer` / `nav` / `section` / `article` | 语义标签 | 表达内容角色 |

- `ul` 与 `ol` 是并列选择，不是必须前后出现。
- 语义标签功能上和 `div` 类似，但名字表达内容含义，利于阅读、无障碍和 SEO。

## 6. 属性与内容
### 区别
- 写在开始标签尖括号里的叫**属性**，如 `class="bio" id="intro"`。
- 写在开始/结束标签之间的叫**内容**，用户可见。
- 属性是给浏览器、CSS、JS 用的配置。

### 属性写法
- 格式：`属性名="属性值"`
- 多个属性用空格分隔，等号两边通常不加空格。
- 属性顺序一般无所谓。
- 属性值一般用双引号；里面需要双引号时，外面用单引号或 `&quot;`。
- 同一个标签不要重复写同名属性。
- 布尔属性（如 `disabled`、`required`、`checked`）：写上名字即生效；写 `disabled="false"` 仍然会禁用，因为看的是属性是否存在。

### 全局属性与专属属性
- 全局：`id`、`class`、`style`、`title`
- 专属：`href`（`a`/`link`）、`src`（`img`/`script`）、`alt`（`img`）等。

### id 与 class
- `id`：页面唯一，主要给 JS 用 `getElementById` 找元素，CSS 用 `#id`。
- `class`：可复用，一个元素可写多个类，用空格分隔，如 `class="card dark"`；CSS 用 `.card`。
- 两者都能选中元素，但规范上样式优先用 class，id 留给唯一标识/JS。

## 7. head 里的常见标签
- `<meta charset="UTF-8">`：字符编码，防止中文乱码。
- `<meta name="viewport" content="width=device-width, initial-scale=1.0">`：移动端视口适配，让页面宽度等于设备宽度、初始缩放为 1，避免手机把页面缩得很小。
- `<title>`：浏览器标签页标题。
- `<link rel="stylesheet" href="./style.css">`：引入外部 CSS。
  - `rel` = relationship，说明关系是样式表；
  - `href` = Hypertext Reference，目标地址。
- `<meta name="description" content="...">`：搜索引擎摘要，给搜索引擎看，不直接显示。
- `<meta name="keywords">`、`http-equiv="refresh"`、`link rel="icon"` 等现阶段先了解，后续需要再补。

## 8. href 与 src 的区别
- `href`：超文本引用/地址，建立关联或跳转；页面不会自动把目标内容嵌入。
  - 如 `<a href="...">`、`<link href="...">`
- `src`：source 源文件，加载并嵌入/执行到当前位置。
  - 如 `<img src="...">`、`<script src="...">`

## 9. DOM 是什么
- DOM = Document Object Model，文档对象模型。
- 浏览器把 HTML 解析成一棵节点树，每个标签/文字都是节点对象。
- 可以理解为：HTML 是图纸，DOM 是浏览器搭好的积木，JS 操作的是积木。
- F12 → Elements 看到的就是 DOM 树。

## 10. 本项目 HTML 结构回顾
```html
<main class="card">
  <div class="avatar">😎</div>
  <h1>你的名字</h1>
  <p class="bio">...</p>
  <ul class="tags">
    <li>写代码</li>
    <li>听音乐</li>
    <li>打游戏</li>
  </ul>
  <button id="quote-btn">换一句座右铭</button>
  <p id="quote">点上面的按钮试试～</p>
</main>
```
- 用 `main.card` 当大容器；
- `ul.tags > li` 做标签列表；
- `button#quote-btn` 和 `p#quote` 给 JS 定位用。

## 11. 拓展待补清单
- [ ] `box-sizing` 细节
- [ ] `position` 定位（relative/absolute/fixed/sticky）
- [ ] `inline-block`、`float`
- [ ] 语义化标签更多使用场景
- [ ] `meta keywords`、定时跳转、favicon
- [ ] `a rel="noopener"` 安全属性
- [ ] 响应式与移动端适配更多细节