# JavaScript 学习笔记

## 1. JavaScript 是什么
- JavaScript（简称 JS）是网页的“行为/变化层”。
- 三者分工：
  - HTML：搭骨骼/结构，贴 class/id 身份；
  - CSS：给元素穿衣服、排版、做过渡动效；
  - JS：找到元素、监听操作、修改内容或状态，让页面响应交互。
- JS 操作的对象是浏览器构建出的 DOM（Document Object Model，文档对象模型）。
- 引用方式：
  ```html
  <script src="./script.js"></script>
  ```
  通常放在 `<body>` 结束前，保证 HTML 元素已经存在，JS 能按 id 找到它们。

## 2. 变量、常量与数组
### 声明
- `const`：constant，常量，绑定后不再重新赋值；本项目元素引用和座右铭列表都用它。
- `let`：可重新赋值的变量（后续需要改值再用，目前项目里暂未用到）。
- 变量命名习惯用小驼峰：`quoteText`、`randomIndex`。

### 数组
```js
const quotes = [
  "慢慢来，比较快。",
  "代码写不出来的时候，先去喝口水。"
];
```
- 用方括号 `[]` 装一串数据，按顺序排列；
- 下标从 `0` 开始：第一项是 `quotes[0]`；
- `quotes.length` 得到数组长度（有几项）；
- 合法下标范围是 `0 ~ quotes.length - 1`。

### 字符串与布尔
- 字符串用英文双引号或单引号包住；注意不要混用中文引号 `“”`。
- 布尔只有 `true / false`，用于条件或状态开关。

## 3. 找到 DOM 元素
```js
const btn = document.getElementById("quote-btn");
const quoteText = document.getElementById("quote");
```
### 英文拆词
- `document`：文档，即当前网页的 DOM；
- `getElementById` = get（获取）+ Element（元素）+ By（通过）+ Id（唯一标识）；
- 返回匹配该 `id` 的元素对象，之后可以改它。

### 为什么用 id 找
- `id` 在页面唯一，最稳定；
- HTML 里写了 `id="quote-btn"`，CSS 用 `#quote-btn`，JS 用 `getElementById("quote-btn")`，三者靠同一个身份证联动。

## 4. 函数与随机数
```js
function changeQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
}
```
### 英文拆词与作用
| 代码 | 含义 |
|---|---|
| `function` | 函数，打包一段可重复执行的代码 |
| `changeQuote` | change（更换）+ Quote（句子） |
| `Math` | 数学工具对象 |
| `Math.random()` | 生成 `0 <= x < 1` 的随机小数 |
| `Math.floor()` | floor 地板，向下取整，如 `2.7 → 2` |
| `quotes.length` | 数组长度，如 5 |
| `randomIndex` | random（随机）+ index（下标/索引） |
| `quotes[randomIndex]` | 用下标取出对应句子 |
| `textContent` | 元素的文本内容，用来替换显示文字 |

### 为什么是 `Math.floor(Math.random() * quotes.length)`
- `Math.random()` 得到 0~0.999...
- 乘以 `length` 得到 0 ~ length-1 之间的小数；
- `Math.floor` 向下取整，得到合法整数下标 `0 ~ length-1`。

### 函数调用注意
- 定义函数：`function changeQuote() { ... }`
- 调用函数：`changeQuote()`，加括号表示立即执行；
- 作为事件回调时写 `changeQuote`，不加括号，表示“等事件发生时再调用”。

## 5. 事件监听
```js
btn.addEventListener("click", changeQuote);
```
- `addEventListener` = add（添加）+ Event（事件）+ Listener（监听器）；
- `"click"`：鼠标点击事件；
- 第二个参数传函数，点击时执行；
- 若写成 `changeQuote()` 会页面一加载立刻执行，而不是等点击。

## 6. 操作类名：主题切换
（本项目写了暗色逻辑，但因图标不好看暂未启用，代码保留作学习记录）
```js
const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
```
- `document.body`：页面的 `<body>` 元素；
- `classList`：元素身上的类名列表；
- `toggle("dark")`：切换——有 `dark` 就删掉，没有就加上；
- CSS 里配合：
  ```css
  body.dark {
    --bg: #121212;
    --card-bg: #1e1e1e;
    --text: #f0f0f0;
  }
  ```
- 这样 JS 只负责加/删一个类，配色交给 CSS 变量，职责分离。

## 7. 调试与常见坑
### F12 Console（控制台）
- 有红色报错先看报错行号和文字；
- 常用调试方法：`console.log(变量)` 打印中间值。

### 常见坑
- `id` 大小写要一致；
- JS 字符串必须用英文引号，不能用中文引号；
- 数组每项之间用英文逗号；
- `script.js` 路径写错（部署到 GitHub Pages 子路径时用相对路径 `./script.js`）；
- 事件回调多写括号导致页面一加载就执行一次；
- 修改了 JS 忘记保存或没刷新。

## 8. 本项目最终逻辑回顾
1. 准备 `quotes` 数组；
2. `getElementById` 拿到按钮和显示文字的 `<p>`；
3. 定义 `changeQuote`：随机下标取句子，写入 `textContent`；
4. `addEventListener("click", changeQuote)` 绑定点击；
5. 暗色主题逻辑保留但暂未启用。

## 9. 英文术语对照
| 英文 | 含义 |
|---|---|
| document | 文档（DOM） |
| getElementById | 通过 id 获取元素 |
| function | 函数 |
| const / let | 常量 / 变量 |
| array | 数组 |
| index | 索引/下标 |
| length | 长度 |
| random | 随机 |
| floor | 向下取整 |
| textContent | 文本内容 |
| addEventListener | 添加事件监听 |
| click | 点击 |
| classList | 类名列表 |
| toggle | 切换 |
| body | 页面主体 |

## 10. 拓展待补清单
- [ ] `let` 与 `const` 作用域、块级作用域
- [ ] 对象 `{}` 与数组区别
- [ ] 模板字符串 `` `${变量}` ``
- [ ] 条件判断 `if / else`、比较运算符
- [ ] 循环 `for / forEach`
- [ ] 箭头函数 `() => {}`
- [ ] 事件对象 `event`
- [ ] 表单输入读取 `input.value`
- [ ] `localStorage` 保存用户偏好
- [ ] DOM 创建/删除节点