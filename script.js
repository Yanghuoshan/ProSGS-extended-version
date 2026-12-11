const btn = document.getElementById("btn");
const message = document.getElementById("message");
let count = 0;

btn.addEventListener("click", () => {
  count++;
  message.textContent = `你点击了 ${count} 次。`;
});

console.log("页面加载完成");
