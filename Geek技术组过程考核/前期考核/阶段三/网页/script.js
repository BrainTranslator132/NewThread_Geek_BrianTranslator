// 1. 准备一个座右铭列表（数组：用方括号装一串文字）
const quotes = [
  "慢慢来，比较快。",
  "代码写不出来的时候，先去喝口水。",
  "每天进步一点点，就是胜利。",
  "关关难过关关过。",
  "变者恒也，恒者变也。",
  "emmmmmm，先写个 Hello World 吧。",
  ":) 先别急着写代码，先想想要做什么。",
  "array.forEach(不会 => { 查文档(); })",
  "bug 是程序员的朋友，遇到 bug 先别慌，慢慢调试就会了。",
  "const 代码 = '不会就查文档，查完就会了。';",
  "document.querySelector('p').textContent = '不会就查文档，查完就会了。';",
  "error: '不会就查文档，查完就会了。'",
  "function 学习() { if (不会) { 查文档(); } else { 写代码(); } }",
  "git commit -m",
  "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript",
  "if (不会) { 查文档(); } else { 写代码(); }",
  "javascript 是一门很有趣的语言，慢慢学就会了。",
  "keep calm and read the docs.",
  "learn by doing, and don't be afraid to ask for help.",
  "mistakes are proof that you are trying.",
  "never stop learning, because life never stops teaching.",
  "once you stop learning, you start dying.",
  "practice makes perfect, but nobody's perfect, so why practice?",
  "quickly learn, slowly master.",
  "remember that failure is not the opposite of success, it's part of success.",
  "success is not final, failure is not fatal: it is the courage to continue that counts.",
  "the only way to do great work is to love what you do.",
  "understand the problem before you try to solve it.",
  "value your time, because it's the one thing you can't get back.",
  "when in doubt, read the documentation.",
  "xcode is like humor. when you have to explain it, it’s bad.",
  "you don't have to be great to start, but you have to start to be great.",
  "zen of programming: simplicity, clarity, and elegance.",
  "[] => {}",
  "#include <iostream>",
  "int main() { std::cout << '不会就查文档，查完就会了。' << std::endl; return 0; }",
  "console.log('不会就查文档，查完就会了。');",
  "def learn(): if not know: read_docs() else: write_code()",
  "$ git commit -m '不会就查文档，查完就会了。'",
  "%E9%98%B6%E6%AE%B5%E4%B8%89/script.js",
  "&#x1F4D6;",
  "=%E4%BC%9A%E5%B0%B1%E6%9F%A5%E6%96%87%E6%A1%A3%EF%BC%8C%E6%9F%A5%E5%AE%8C%E5%B0%B1%E4%BC%9A%E4%BA%86%E3%80%82",
  "--",
  "(∂ω∂)",
  "ಠ‿ಠ",
  "ʕ•́ᴥ•̀ʔっ♡",
  "=͟͟͞͞( •̀д•́)",
  "(ﾟ∀。)",
  "(╯°□°）╯︵ ┻━┻",
  "(ง •̀_•́)ง",
  "(｡♥‿♥｡)",
  "ᕦ(ò_óˇ)ᕤ",
  "(｡•ㅅ•｡)♡",
  "(っ●ω●)っ",
  "( ×ω× )",
  "( 3ω3)",
  "(≧∀≦)ゞ",
  "(●´ω｀●)ゞ",
  "(｡•ㅅ•｡)♡",
  "(　˙灬˙　)",
  "(๑•́ ₃ •̀๑)",
  "(๑•̀ㅂ•́)و✧",
  "ʅ（´◔౪◔）ʃ",
  "< (￣︶￣)>",
  "(・ω・)",
  "(^u^)",
  "[̲̅$̲̅(̲̅ ͡° ͜ʖ ͡°̲̅)̲̅$̲̅]",
  "(●⁰౪⁰●)",
  "(¦3[▓▓]",
  "ᕕ ( ᐛ ) ᕗ",
  "(｡>﹏<)哈啾",
  "不会就查文档，查完就会了。",
  "天道酬勤，勤能补拙。",
  "ありがとうございます",
  "¡Hola!",
  "卑鄙我去吧瞬间爱上雷神~",
  "原来，你也玩原神",
  "飞起来!",
  "hhhhhhhhhhhhhhhhhhhh",
  "勤以至惰，惰而致勤",
  "向死而生",
  "向阳而生",
  "塔塔开！塔塔开！塔塔开！",
  "心臓を捧げよ",
  "欲买桂花同载酒，终不似，少年游",
  "愿此行终抵群星",
  "Ciallo～(∠・ω< )⌒★",
  "听凭风引",
  "风带来故事的种子，时间使其发芽",
  "紫罗兰永恒长存!",
  "给文明以岁月而不是给岁月以文明",
  "木叶飞舞之处 火亦生生不息",
  "哦鲸鲸~",
  "多年以后当面对行刑队奥雷里亚诺·布恩迪亚上校将会想起父亲带他看冰块的那个午后",
  "没事的，慢慢来",
  "去码头整点薯条",
  "Luckin Coffee",
  "TECH OTAKUS SAVE THE WORLD",
  "技术宅拯救世界",
  "不要忘记你儿时的梦想",
];

// 2. 按 id 找到页面上的按钮和显示文字的 p 标签
const btn = document.getElementById("quote-btn");
const quoteText = document.getElementById("quote");
// 3. 定义一个函数：随机挑一条座右铭，写到页面上
function changeQuote() {
  // Math.random() 生成 0 到 1 之间的小数
  // 乘以 quotes.length（列表长度）再向下取整，得到合法下标
  const randomIndex = Math.floor(Math.random() * quotes.length);

  // 把选中的那条文字，替换进 p 标签内部
  quoteText.textContent = quotes[randomIndex];
}
// 4. 给按钮绑上点击事件，点击时就执行 changeQuote
btn.addEventListener("click", changeQuote);
// 5. 找到主题按钮
//const themeBtn = document.getElementById("theme-btn");

// 6. 点击时给 body 切换 dark 类
//themeBtn.addEventListener("click", function () {
//  document.body.classList.toggle("dark");
//});
